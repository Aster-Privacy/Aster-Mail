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
import {
  dedupe_ratchet_keys,
  fits_ratchet_history,
  list_ratchet_key_sets,
  ratchet_key_set_id,
  stored_ratchet_key_set,
  working_copies_first,
  type EncryptedVault,
  type RatchetKeySet,
} from "./key_manager_core";
import { pq_copy_check } from "./pq_secret_copies";
import { private_key_ids, with_derived_publics } from "./private_key_copies";
import { carry_displaced_ratchet_keys } from "./ratchet_key_continuity";
import { VAULT_MAX_BYTES } from "./vault_cas_write";

function archived_key_sets(source: EncryptedVault): RatchetKeySet[] {
  return [
    {
      ratchet_identity_key: source.ratchet_identity_key ?? "",
      ratchet_identity_public: source.ratchet_identity_public ?? "",
      ratchet_signed_prekey: source.ratchet_signed_prekey ?? "",
      ratchet_signed_prekey_public: source.ratchet_signed_prekey_public ?? "",
      ratchet_pq_identity_key: source.ratchet_pq_identity_key,
      ratchet_pq_identity_public: source.ratchet_pq_identity_public,
      ratchet_pq_identity_seed: source.ratchet_pq_identity_seed,
    },
    ...(source.ratchet_previous_keys ?? []),
  ].map(with_derived_publics);
}

export function restorable_key_sets(source: EncryptedVault): RatchetKeySet[] {
  const [current] = archived_key_sets(source);
  const is_listed =
    stored_ratchet_key_set(source) !== null ||
    private_key_ids(current).length === 0;
  const listed = list_ratchet_key_sets(source);

  return (is_listed ? listed : [current, ...listed]).map(with_derived_publics);
}

export function key_sets_not_held(
  vault: EncryptedVault,
  sources: readonly EncryptedVault[],
): RatchetKeySet[] {
  const holders: Partial<RatchetKeySet>[] = [
    vault,
    ...(vault.ratchet_previous_keys ?? []),
  ];
  const held_ids = new Set(holders.flatMap(private_key_ids));
  const is_held = pq_copy_check();
  const missing: RatchetKeySet[] = [];

  for (const source of sources) {
    for (const key_set of archived_key_sets(source)) {
      const ids = private_key_ids(key_set);

      if (ids.every((id) => held_ids.has(id)) && is_held(key_set, holders)) {
        continue;
      }

      ids.forEach((id) => held_ids.add(id));
      holders.push(key_set);
      missing.push(key_set);
    }
  }

  return missing;
}

function loses_keys(kept: RatchetKeySet[], sources: RatchetKeySet[]): boolean {
  const as_vault = (sets: RatchetKeySet[]) =>
    ({ ratchet_previous_keys: sets }) as EncryptedVault;

  return key_sets_not_held(as_vault(kept), [as_vault(sources)]).length > 0;
}

function with_recovered_key_set(
  kept: RatchetKeySet[],
  recovered: RatchetKeySet,
): RatchetKeySet[] {
  const id = ratchet_key_set_id(recovered);

  for (const [index, held] of kept.entries()) {
    if (id === null || ratchet_key_set_id(held) !== id) continue;

    const filled = dedupe_ratchet_keys([held], [recovered]);

    if (filled.length === 1 && !loses_keys(filled, [held, recovered])) {
      return kept.map((set, at) => (at === index ? filled[0] : set));
    }
  }

  return [...kept, recovered];
}

export function add_while_it_fits(
  held: RatchetKeySet[],
  recovered: RatchetKeySet[],
): RatchetKeySet[] {
  let kept = held;

  for (const key_set of recovered) {
    const next = with_recovered_key_set(kept, key_set);

    if (fits_ratchet_history(next)) kept = next;
  }

  return working_copies_first(kept);
}

function newest_sets_first(groups: RatchetKeySet[][]): RatchetKeySet[] {
  const depth = groups.reduce((most, group) => Math.max(most, group.length), 0);

  return Array.from({ length: depth }).flatMap((_, index) =>
    groups.flatMap((group) => group.slice(index, index + 1)),
  );
}

export interface RestoredHistory {
  kept: RatchetKeySet[];
  missing: RatchetKeySet[];
}

export function restore_key_history(
  vault: EncryptedVault,
  restored: RatchetKeySet[][],
): RestoredHistory {
  const groups = restored.map((group) => group.map(with_derived_publics));
  const held = (vault.ratchet_previous_keys ?? []).map(with_derived_publics);
  const combined = dedupe_ratchet_keys(held, ...groups);

  if (
    fits_ratchet_history(combined) &&
    !loses_keys(combined, [...held, ...groups.flat()])
  ) {
    return { kept: combined, missing: [] };
  }

  const kept = add_while_it_fits(
    held,
    restored_sets_not_held(vault, [newest_sets_first(groups)]),
  );

  return {
    kept,
    missing: restored_sets_not_held(
      { ...vault, ratchet_previous_keys: kept },
      groups,
    ),
  };
}

export function restored_sets_not_held(
  vault: EncryptedVault,
  groups: RatchetKeySet[][],
): RatchetKeySet[] {
  return key_sets_not_held(
    vault,
    groups.map((group) => ({ ratchet_previous_keys: group }) as EncryptedVault),
  );
}

export function carry_fitting_ratchet_keys(
  target: EncryptedVault,
  displaced: EncryptedVault | null | undefined,
): EncryptedVault {
  const fits = (vault: EncryptedVault) =>
    new TextEncoder().encode(JSON.stringify(vault)).length <= VAULT_MAX_BYTES;
  const carried = carry_displaced_ratchet_keys(target, displaced);

  if (!displaced || carried === target || fits(carried)) return carried;

  let kept = target;

  for (const key_set of list_ratchet_key_sets(displaced)) {
    const next = carry_displaced_ratchet_keys(kept, {
      identity_key: displaced.identity_key,
      previous_keys: displaced.previous_keys,
      legacy_identity_keys: displaced.legacy_identity_keys,
      ratchet_previous_keys: [key_set],
    } as EncryptedVault);

    if (fits(next)) kept = next;
  }

  return kept;
}
