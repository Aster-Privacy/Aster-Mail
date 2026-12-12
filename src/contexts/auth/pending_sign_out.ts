//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { purge_all_local_data } from "./purge_local_data";
import { with_timeout } from "./auth_helpers";
import { clear_signed_out_account_caches } from "./signed_out_account_caches";
import {
  clear_stored_encrypted_vault,
  clear_session_passphrase,
} from "./session_passphrase";

import { api_client } from "@/services/api/client";
import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import {
  proven_vault_owners,
  vault_owner_proven,
} from "@/services/crypto/vault_generation";
import { note_pending_contact_cleanup } from "@/services/crypto/pending_contact_cleanup";
import { delete_user_device_snapshots } from "@/services/crypto/device_recovery_store";
import { delete_category_index_for_account } from "@/services/category_index";
import {
  clear_app_lock_config,
  clear_session_unlock,
} from "@/services/app_lock_store";
import {
  stop_session_timeout,
  clear_session_timeout_data,
} from "@/services/session_timeout_service";
import {
  remove_account as storage_remove_account,
  switch_account as storage_switch_account,
} from "@/services/account_manager";
import {
  safe_local_get,
  safe_local_remove,
  safe_local_set,
} from "@/lib/safe_storage";

export const PENDING_SIGN_OUT_KEY = "aster_pending_sign_out";
export const PENDING_SIGN_OUT_ATTEMPTS = 3;

export type PendingSignOut = { attempts?: number } & (
  | { kind: "all"; erase_ids?: string[] }
  | {
      kind: "account";
      account_id: string;
      survivor_id: string | null;
      erase_contact_keys?: boolean;
    }
);

function with_erase_choice(pending: PendingSignOut): PendingSignOut {
  if (pending.kind === "account") {
    return {
      ...pending,
      erase_contact_keys:
        pending.erase_contact_keys ?? vault_owner_proven(pending.account_id),
    };
  }

  return { ...pending, erase_ids: pending.erase_ids ?? proven_vault_owners() };
}

export function mark_sign_out_pending(pending: PendingSignOut): void {
  safe_local_set(
    PENDING_SIGN_OUT_KEY,
    JSON.stringify(with_erase_choice(pending)),
  );
}

export function clear_pending_sign_out(): void {
  safe_local_remove(PENDING_SIGN_OUT_KEY);
}

function is_id(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export function read_pending_sign_out(): PendingSignOut | null {
  const raw = safe_local_get(PENDING_SIGN_OUT_KEY);

  if (raw === null) return null;

  try {
    const parsed: unknown = JSON.parse(raw);

    if (typeof parsed !== "object" || parsed === null) {
      return { kind: "all", erase_ids: [] };
    }
    const record = parsed as Record<string, unknown>;
    const attempts =
      typeof record.attempts === "number" && record.attempts > 0
        ? Math.floor(record.attempts)
        : undefined;

    if (
      record.kind === "account" &&
      is_id(record.account_id) &&
      (record.survivor_id === null || is_id(record.survivor_id))
    ) {
      return {
        kind: "account",
        account_id: record.account_id,
        survivor_id: record.survivor_id,
        erase_contact_keys: record.erase_contact_keys === true,
        ...(attempts ? { attempts } : {}),
      };
    }

    return {
      kind: "all",
      erase_ids: Array.isArray(record.erase_ids)
        ? record.erase_ids.filter(is_id)
        : [],
      ...(attempts ? { attempts } : {}),
    };
  } catch {
    return { kind: "all", erase_ids: [] };
  }
}

export async function wipe_signed_out_account(
  account_id: string,
  survivor_id: string | null,
  erase_contact_keys: boolean = vault_owner_proven(account_id),
): Promise<boolean> {
  stop_session_timeout();
  clear_vault_from_memory();
  const cleared = await with_timeout(
    clear_signed_out_account_caches(account_id, { erase_contact_keys }),
    3000,
  );
  await with_timeout(delete_user_device_snapshots(account_id), 2000);
  await with_timeout(delete_category_index_for_account(account_id), 2000);
  clear_stored_encrypted_vault(account_id);
  await with_timeout(clear_session_passphrase(account_id), 2000);
  clear_session_timeout_data(account_id);
  clear_app_lock_config(account_id);
  clear_session_unlock(account_id);
  api_client.clear_dev_token();

  await with_timeout(api_client.clear_session_cookies(), 2000);

  await with_timeout(
    storage_remove_account(account_id, {
      erase_contact_keys,
      keep_vault_open_floor: true,
    }),
    2000,
  );
  if (survivor_id) {
    await with_timeout(storage_switch_account(survivor_id), 2000);
  }
  api_client.clear_in_memory_token();

  return cleared === true;
}

function erase_targets(pending: PendingSignOut): string[] {
  if (pending.kind === "all") return pending.erase_ids ?? [];

  return pending.erase_contact_keys ? [pending.account_id] : [];
}

export async function run_pending_sign_out(
  pending: PendingSignOut,
): Promise<boolean> {
  const chosen = with_erase_choice(pending);
  const done =
    chosen.kind === "account"
      ? await wipe_signed_out_account(
          chosen.account_id,
          chosen.survivor_id,
          chosen.erase_contact_keys,
        )
      : await purge_all_local_data({
          erase_contact_keys: true,
          erase_account_ids: chosen.erase_ids,
        });

  if (done) {
    clear_pending_sign_out();

    return true;
  }

  const attempts = (chosen.attempts ?? 0) + 1;

  if (attempts < PENDING_SIGN_OUT_ATTEMPTS) {
    safe_local_set(
      PENDING_SIGN_OUT_KEY,
      JSON.stringify({ ...chosen, attempts }),
    );

    return false;
  }

  clear_pending_sign_out();
  for (const user_id of erase_targets(chosen)) {
    note_pending_contact_cleanup(user_id, true);
  }

  return false;
}

export async function finish_pending_sign_out(): Promise<boolean> {
  const pending = read_pending_sign_out();

  if (!pending) return false;
  await run_pending_sign_out(pending);

  return true;
}
