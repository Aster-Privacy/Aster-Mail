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
import { decrypt_write_ticket } from "./bootstrap_seen_local";
import {
  replace_unopenable_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import { encrypted_is_unopenable } from "./encrypted_storage";
import {
  are_storage_keys_settled,
  get_vault_from_memory,
} from "./memory_key_store";
import {
  SESSION_OPENED_PREFIX,
  canonical_storage_name,
} from "./storage_key_names";
import {
  read_vault_generation_pin,
  vault_generation,
  vault_history_writable,
  vault_ownership,
} from "./vault_generation";
import { vault_belongs_to_another } from "./vault_owner_note";

type LoadedVault = ReturnType<typeof get_vault_from_memory>;

function loaded_vault_is_current(uid: string, vault: LoadedVault): boolean {
  return (
    vault !== null &&
    vault === get_vault_from_memory() &&
    are_storage_keys_settled() &&
    decrypt_write_ticket().owner === uid &&
    !vault_belongs_to_another(uid) &&
    vault_history_writable(uid) &&
    vault_ownership(uid, vault) === "lineage" &&
    vault_generation(vault) >= read_vault_generation_pin(uid)
  );
}

export function unopenable_entry_replacer(
  slot: ContactSlot,
): (prefix: string, value: unknown) => Promise<boolean> {
  const { uid } = slot;
  const vault = get_vault_from_memory();
  const still_allowed = (): boolean =>
    uid !== null && loaded_vault_is_current(uid, vault);
  const allowed_before_read = still_allowed();

  return async (prefix, value) =>
    allowed_before_read &&
    still_allowed() &&
    replace_unopenable_contact_entry(prefix, slot, value, still_allowed);
}

export async function is_opening_record_unopenable(
  slot: ContactSlot,
  owner: string | null,
): Promise<boolean> {
  const { uid } = slot;

  if (uid === null || uid !== owner) return false;

  const vault = get_vault_from_memory();

  if (!loaded_vault_is_current(uid, vault)) return false;

  const name = await canonical_storage_name(
    SESSION_OPENED_PREFIX,
    uid,
    slot.contact.id,
  );

  return (
    (await encrypted_is_unopenable(name)) && loaded_vault_is_current(uid, vault)
  );
}
