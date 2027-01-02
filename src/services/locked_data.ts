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
import { list_inactive_key_sets } from "./api/recovery";
import { recover_sent_mail_with_password } from "./account_data_conversion";
import {
  import_identity_key_file,
  type KeyFileImportResult,
  RECOVERY_CODE_RATE_LIMITED,
  restore_inactive_key_sets,
  restore_inactive_key_sets_with_code,
  vault_keys_need_previous_password,
} from "./crypto/restore_inactive_keys";
import {
  get_passphrase_bytes,
  get_passphrase_from_memory,
  get_vault_from_memory,
  matches_passphrase_in_memory,
  re_trigger_keys_ready,
} from "./crypto/memory_key_store";
import { zero_uint8_array } from "./crypto/secure_memory";
import { recover_storage_keys_from_history } from "./crypto/vault_key_recovery";
import { imported_attachments_locked } from "./imported_attachment_meta";
import {
  imported_probes,
  known_imported_locks,
  type ImportedProbe,
} from "./imported_probe_memory";
import {
  clear_locked_attachments,
  read_locked_attachments,
} from "./locked_attachment_store";
import {
  LOCKED_DATA_CHANGED_EVENT,
  read_locked_sent_mail,
  write_locked_sent_mail,
} from "./locked_sent_mail_store";
import {
  locked_after_reseal,
  reencrypt_all_sent_mail,
} from "./sent_mail_reseal";

import { ignore_error } from "@/lib/ignore_error";
import { emit_refresh_requested } from "@/hooks/mail_events";

export interface LockedDataStatus {
  inactive_key_sets: number;
  locked_sent_mail: number;
  locked_vault_keys: boolean;
  locked_imported_attachments: boolean;
  locked_attachments: number;
  signature: string;
  latest_retired_at: number | null;
}

export interface LockedDataRecovery {
  restored_key_sets: number;
  recovered_sent_mail: number;
  failed: boolean;
  incomplete: boolean;
  rate_limited: boolean;
  wrong_password: boolean;
  current_password?: boolean;
  no_room?: boolean;
}

export function has_locked_data(status: LockedDataStatus | null): boolean {
  return (
    !!status &&
    (status.inactive_key_sets > 0 ||
      status.locked_sent_mail > 0 ||
      status.locked_vault_keys ||
      status.locked_imported_attachments ||
      status.locked_attachments > 0)
  );
}

export { forget_imported_attachment_probe } from "./imported_probe_memory";

export const IMPORTED_PROBE_TTL_MS = 10 * 60 * 1000;

function expire_imported_probe(account_id: string, all_opened = false): void {
  imported_probes.delete(account_id);
  if (all_opened) known_imported_locks.delete(account_id);
}

async function run_imported_probe(
  account_id: string,
  probe: ImportedProbe,
): Promise<boolean> {
  const passphrase_bytes = get_passphrase_bytes();

  try {
    const locked = await imported_attachments_locked(passphrase_bytes);

    if (imported_probes.get(account_id) === probe) {
      if (locked === null) imported_probes.delete(account_id);
      if (locked === true) known_imported_locks.add(account_id);
      if (locked === false) known_imported_locks.delete(account_id);
    }

    if (typeof locked === "boolean") return locked;

    return known_imported_locks.has(account_id);
  } catch {
    if (imported_probes.get(account_id) === probe) {
      imported_probes.delete(account_id);
    }

    return known_imported_locks.has(account_id);
  } finally {
    if (passphrase_bytes) zero_uint8_array(passphrase_bytes);
  }
}

function probe_imported_attachments(account_id: string): Promise<boolean> {
  const cached = imported_probes.get(account_id);

  if (cached && Date.now() - cached.checked_at < IMPORTED_PROBE_TTL_MS) {
    return cached.result;
  }

  const probe: ImportedProbe = {
    result: Promise.resolve(false),
    checked_at: Date.now(),
  };

  imported_probes.set(account_id, probe);
  probe.result = run_imported_probe(account_id, probe);

  return probe.result;
}

export function imported_attachments_need_recovery(
  account_id: string,
): Promise<boolean> {
  if (!account_id) return Promise.resolve(false);

  return probe_imported_attachments(account_id);
}

export function announce_locked_data_changed(keys_restored: boolean): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent(LOCKED_DATA_CHANGED_EVENT));
  if (!keys_restored) return;

  re_trigger_keys_ready();
  emit_refresh_requested();
}

export async function get_locked_data_status(
  account_id: string,
): Promise<LockedDataStatus | null> {
  if (!account_id) return null;

  const listed = await list_inactive_key_sets().catch(() => null);

  if (!listed?.data) return null;

  const key_sets = listed.data.inactive_key_sets.filter(
    (key_set) => typeof key_set.id === "string" && key_set.id.length > 0,
  );
  const ids = key_sets.map((key_set) => key_set.id).sort();
  const retired_times = key_sets
    .map((key_set) => Date.parse(key_set.retired_at))
    .filter((time) => Number.isFinite(time));
  const locked_sent_mail = read_locked_sent_mail(account_id);
  const locked_vault_keys = await vault_keys_need_previous_password().catch(
    () => false,
  );
  const locked_imported_attachments =
    await probe_imported_attachments(account_id);
  const locked_attachments = read_locked_attachments(account_id);
  const signature = [
    `${ids.join(",")}|${locked_sent_mail > 0 ? "sent" : ""}`,
    locked_vault_keys ? "keys" : "",
    locked_imported_attachments ? "imported" : "",
    locked_attachments > 0 ? "attachments" : "",
  ]
    .filter((part, index) => index === 0 || part.length > 0)
    .join("|");

  return {
    inactive_key_sets: ids.length,
    locked_sent_mail,
    locked_vault_keys,
    locked_imported_attachments,
    locked_attachments,
    signature,
    latest_retired_at:
      retired_times.length > 0 ? Math.max(...retired_times) : null,
  };
}

interface SentMailRecovery {
  recovered: number;
  failed: boolean;
  current?: boolean;
  all_opened?: boolean;
}

async function recover_sent_mail(
  account_id: string,
  password: string,
): Promise<SentMailRecovery> {
  const current = get_passphrase_from_memory();

  if (!current) return { recovered: 0, failed: true };
  if (await matches_passphrase_in_memory(password)) {
    return { recovered: 0, failed: false, current: true };
  }

  const converted = await recover_sent_mail_with_password(account_id, password);

  if (converted) {
    return {
      recovered: converted.converted,
      failed: converted.failed > 0,
      all_opened:
        converted.complete === true &&
        converted.failed === 0 &&
        converted.unreadable === 0,
    };
  }

  const identity_key = get_vault_from_memory()?.identity_key;
  const summary = await reencrypt_all_sent_mail(password, current);

  const still_locked = locked_after_reseal(summary);

  const keys_unchanged = get_vault_from_memory()?.identity_key === identity_key;

  if (keys_unchanged) write_locked_sent_mail(account_id, still_locked);

  return {
    recovered: summary.rewritten,
    failed: summary.failed > 0,
    all_opened: keys_unchanged && summary.failed === 0 && still_locked === 0,
  };
}

export async function recover_locked_data(
  account_id: string,
  password: string,
): Promise<LockedDataRecovery> {
  const result: LockedDataRecovery = {
    restored_key_sets: 0,
    recovered_sent_mail: 0,
    failed: false,
    incomplete: false,
    rate_limited: false,
    wrong_password: false,
  };

  if (!account_id || !password) return result;

  try {
    const restored = await restore_inactive_key_sets(password);

    result.restored_key_sets = restored.restored;
    result.incomplete = restored.incomplete > 0;
    result.wrong_password = restored.wrong_password;
    if (restored.no_room) result.no_room = true;
  } catch (caught) {
    result.failed = true;
    ignore_error("services/locked_data:restore_key_sets", caught);
  }

  try {
    const storage = await recover_storage_keys_from_history(password);

    result.restored_key_sets += storage.recovered;
  } catch (caught) {
    ignore_error("services/locked_data:recover_storage_keys", caught);
  }

  let all_opened = false;

  try {
    const sent = await recover_sent_mail(account_id, password);

    all_opened = sent.all_opened === true;

    result.recovered_sent_mail = sent.recovered;
    result.failed = result.failed || sent.failed;
    if (sent.current) result.current_password = true;
  } catch (caught) {
    result.failed = true;
    ignore_error("services/locked_data:recover_sent_mail", caught);
  }

  expire_imported_probe(account_id, all_opened);

  const recovered =
    result.restored_key_sets > 0 || result.recovered_sent_mail > 0;

  if (recovered) clear_locked_attachments(account_id);
  announce_locked_data_changed(recovered);

  return result;
}

export async function recover_locked_data_with_code(
  account_id: string,
  code: string,
): Promise<LockedDataRecovery> {
  const result: LockedDataRecovery = {
    restored_key_sets: 0,
    recovered_sent_mail: 0,
    failed: false,
    incomplete: false,
    rate_limited: false,
    wrong_password: false,
  };

  if (!account_id || !code) return result;

  try {
    const restored = await restore_inactive_key_sets_with_code(code);

    result.restored_key_sets = restored.restored;
    result.incomplete =
      restored.incomplete > 0 || read_locked_sent_mail(account_id) > 0;
    result.failed = restored.restored === 0 && restored.incomplete > 0;
    if (restored.no_room) result.no_room = true;
  } catch (caught) {
    result.failed = true;
    result.rate_limited =
      caught instanceof Error && caught.message === RECOVERY_CODE_RATE_LIMITED;
    ignore_error("services/locked_data:restore_key_sets_with_code", caught);
  }

  if (result.restored_key_sets > 0) {
    expire_imported_probe(account_id);
    clear_locked_attachments(account_id);
  }
  announce_locked_data_changed(result.restored_key_sets > 0);

  return result;
}

export async function recover_locked_data_with_key_file(
  key_file_text: string,
  key_password: string,
): Promise<KeyFileImportResult> {
  let result: KeyFileImportResult;

  try {
    result = await import_identity_key_file(key_file_text, key_password);
  } catch (caught) {
    ignore_error("services/locked_data:import_key_file", caught);
    result = { status: "failed", unlocked: false };
  }

  if (result.status === "imported") announce_locked_data_changed(true);

  return result;
}
