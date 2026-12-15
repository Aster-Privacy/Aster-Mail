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
import type { EncryptedVault } from "./key_manager_core";

import {
  get_vault_from_memory,
  has_vault_in_memory_for,
  is_vault_owned_by,
} from "./memory_key_store";
import { own_address_form } from "./own_address_form";
import {
  CONFIRMED_OWN_ADDRESS_FIELD,
  MAX_VAULT_ENTRIES,
  OWN_ADDRESS_VAULT_FIELD,
  held_vault_forms,
  valid_forms,
  type OwnAddressChanges,
} from "./own_address_vault_merge";

export function vault_own_addresses(account_id: string): Set<string> {
  if (!is_vault_owned_by(account_id)) return new Set();

  return new Set(held_vault_forms(get_vault_from_memory()));
}

async function change_vault_record(
  account_id: string,
  changes: OwnAddressChanges,
  keep: (form: string) => boolean = () => true,
  drop: (form: string) => boolean = () => true,
): Promise<boolean> {
  const modules = await Promise.all([
    import("./vault_cas_write"),
    import("./vault_write_lock"),
    import("./storage_rotation/vault_step"),
  ]).catch(() => null);

  if (!modules) return false;

  const [{ write_vault_merged }, { with_vault_write_lock_bounded }, step] =
    modules;

  return with_vault_write_lock_bounded(async () => {
    const vault = get_vault_from_memory();

    if (!vault || !has_vault_in_memory_for(account_id)) return false;

    const removed = (changes.removed ?? []).filter((form) => drop(form));
    const added = (changes.added ?? []).filter((form) => keep(form));

    const seeding = !Array.isArray(vault[CONFIRMED_OWN_ADDRESS_FIELD]);

    if (added.length === 0 && removed.length === 0 && !seeding) return true;

    const current = new Set(held_vault_forms(vault));

    for (const form of removed) current.delete(form);
    for (const form of added) {
      if (current.size >= MAX_VAULT_ENTRIES) break;
      current.add(form);
    }

    const earlier = valid_forms(vault[OWN_ADDRESS_VAULT_FIELD]).filter(
      (form) => !removed.includes(form),
    );
    const next: EncryptedVault = {
      ...vault,
      [CONFIRMED_OWN_ADDRESS_FIELD]: [...current],
    };

    if (earlier.length > 0) next[OWN_ADDRESS_VAULT_FIELD] = earlier;
    else delete next[OWN_ADDRESS_VAULT_FIELD];

    const result = await write_vault_merged({
      next,
      user_id: account_id,
      own_address_changes: { added, removed },
    });

    return result.status === "written";
  }, step.VAULT_LOCK_WAIT_MS).catch(() => false);
}

export function record_own_addresses_in_vault(
  account_id: string,
  forms: Iterable<string>,
  keep: (form: string) => boolean = () => true,
  confirmed = false,
): Promise<boolean> {
  const wanted = [...forms].filter(
    (form) => form && own_address_form(form) === form && keep(form),
  );

  if (wanted.length === 0) return Promise.resolve(true);

  const held = vault_own_addresses(account_id);
  const added = confirmed ? wanted : wanted.filter((form) => !held.has(form));

  if (added.length === 0) return Promise.resolve(true);

  return change_vault_record(account_id, { added }, keep);
}

export function drop_own_addresses_from_vault(
  account_id: string,
  forms: Iterable<string>,
  drop: (form: string) => boolean = () => true,
): Promise<boolean> {
  const removed = valid_forms([...forms]);

  if (removed.length === 0) return Promise.resolve(true);

  return change_vault_record(account_id, { removed }, undefined, drop);
}

export function seed_confirmed_own_addresses(
  account_id: string,
  local_forms: Iterable<string> = [],
  keep: (form: string) => boolean = () => true,
): Promise<boolean> {
  const vault = get_vault_from_memory();

  if (
    !vault ||
    !is_vault_owned_by(account_id) ||
    Array.isArray(vault[CONFIRMED_OWN_ADDRESS_FIELD])
  ) {
    return Promise.resolve(true);
  }

  return change_vault_record(
    account_id,
    { added: valid_forms([...held_vault_forms(vault), ...local_forms]) },
    keep,
  );
}
