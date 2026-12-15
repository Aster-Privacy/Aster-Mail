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
import { own_address_form } from "./own_address_form";

export const OWN_ADDRESS_VAULT_FIELD = "proven_own_addresses";
export const CONFIRMED_OWN_ADDRESS_FIELD = "confirmed_own_addresses";
export const MAX_VAULT_ENTRIES = 2000;

export function valid_forms(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is string =>
      typeof item === "string" && own_address_form(item) === item,
  );
}

export function held_vault_forms(
  vault: {
    proven_own_addresses?: unknown;
    confirmed_own_addresses?: unknown;
  } | null,
): string[] {
  if (!vault) return [];

  return valid_forms(
    Array.isArray(vault[CONFIRMED_OWN_ADDRESS_FIELD])
      ? vault[CONFIRMED_OWN_ADDRESS_FIELD]
      : vault[OWN_ADDRESS_VAULT_FIELD],
  );
}

export interface OwnAddressChanges {
  added?: readonly string[];
  removed?: readonly string[];
}

export function merge_own_address_record(
  server: unknown,
  base: unknown,
  next: unknown,
  changes: OwnAddressChanges = {},
): string[] | undefined {
  const before = new Set(valid_forms(base));
  const after = new Set(valid_forms(next));
  const added = new Set(valid_forms(changes.added));
  const removed = new Set(valid_forms(changes.removed));
  const merged = new Set(valid_forms(server));

  for (const form of after) {
    if (!before.has(form) && !removed.has(form)) merged.add(form);
  }
  for (const form of added) if (!removed.has(form)) merged.add(form);
  for (const form of removed) merged.delete(form);

  if (merged.size === 0) return undefined;

  return [...merged].slice(0, MAX_VAULT_ENTRIES);
}

export function merge_confirmed_own_address_record(
  server: unknown,
  base: unknown,
  next: unknown,
  changes: OwnAddressChanges = {},
): string[] | undefined {
  if (!Array.isArray(server) && !Array.isArray(next)) return undefined;

  return merge_own_address_record(server, base, next, changes) ?? [];
}
