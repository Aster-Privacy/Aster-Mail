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
import type { ContactSlot } from "./contact_entries";

import { stored_contact_history_owners } from "./account_contact_history";
import { canonical_address_form } from "./address_identity_entry";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { read_earlier_ids } from "./earlier_account_ids";
import {
  get_vault_from_memory,
  get_vault_owner_id,
  on_vault_cleared,
} from "./memory_key_store";
import { armored_key_fingerprint } from "./pgp_key_fingerprint";
import { KeyPinUnavailableError } from "./ratchet_types";
import {
  has_return_address,
  matches_return_address,
} from "./return_address_note";
import { contact_key_state } from "./storage_key_names";
import { unlinked_earlier_ids } from "./vault_generation";

const settled_accounts = new Set<string>();

let hook_armed = false;

function arm_hook(): void {
  if (hook_armed) return;
  hook_armed = true;
  on_vault_cleared(() => settled_accounts.clear());
}

export function return_address_form(email: string): string {
  const address = email.trim().toLowerCase();

  return canonical_address_form(address) || address;
}

async function signed_in_email(uid: string): Promise<string> {
  const { peek_current_user } = await import("@/services/current_identity");
  const user = peek_current_user();

  return user?.id === uid ? user.email : "";
}

export async function return_address_of(uid: string): Promise<string | null> {
  const { get_all_accounts } = await import("@/services/account_manager");
  const account = (await get_all_accounts()).find((entry) => entry.id === uid);
  const email = account?.user?.email || (await signed_in_email(uid));

  return return_address_form(email) || null;
}

async function has_closed_records(
  uid: string,
  others: string[],
): Promise<boolean> {
  const vault = get_vault_from_memory();

  if (!vault) return false;

  const linked = read_earlier_ids(uid);
  const same_keys = unlinked_earlier_ids(uid, vault);
  const address = await return_address_of(uid);

  if (
    address === null &&
    others.some((id) => !linked.includes(id) && has_return_address(id))
  ) {
    throw new KeyPinUnavailableError(uid);
  }

  for (const id of others) {
    const is_earlier =
      same_keys.includes(id) ||
      (address !== null && matches_return_address(id, address));

    if (!linked.includes(id) && !is_earlier) continue;

    const state = await contact_key_state(id);

    if (state === "unreadable") return true;
    if (state === "readable" && !linked.includes(id)) return true;
  }

  return false;
}

async function is_own_key(fingerprint: string): Promise<boolean> {
  const vault = get_vault_from_memory();

  if (!vault) return false;

  const account_keys = [vault.identity_key, ...(vault.previous_keys ?? [])];

  if (
    account_keys.some(
      (key) =>
        key && armored_key_fingerprint(key)?.toLowerCase() === fingerprint,
    )
  ) {
    return true;
  }

  for (const set of [vault, ...(vault.ratchet_previous_keys ?? [])]) {
    const key = set.ratchet_identity_public;

    if (key && (await compute_hash(base64_to_array(key))) === fingerprint) {
      return true;
    }
  }

  return false;
}

export async function needs_return_review(
  { uid }: ContactSlot,
  fingerprint: string,
): Promise<boolean> {
  if (!uid) return false;

  const others = stored_contact_history_owners().filter((id) => id !== uid);

  if (others.length === 0 || get_vault_owner_id() !== uid) return false;
  arm_hook();
  if (settled_accounts.has(uid)) return false;

  if (!(await has_closed_records(uid, others))) {
    if (get_vault_owner_id() === uid) settled_accounts.add(uid);

    return false;
  }

  return !(await is_own_key(fingerprint));
}
