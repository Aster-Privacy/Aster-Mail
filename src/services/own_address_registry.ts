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
const learned_by_account = new Map<string, Set<string>>();

export function learned_own_forms_for(account_id: string | null): Set<string> {
  if (!account_id) return new Set();

  return new Set(learned_by_account.get(account_id) ?? []);
}

export function store_learned_own_forms(
  account_id: string,
  forms: string[],
): number {
  const existing = learned_by_account.get(account_id) ?? new Set<string>();
  let added = 0;

  for (const form of forms) {
    if (form && !existing.has(form)) {
      existing.add(form);
      added += 1;
    }
  }

  learned_by_account.set(account_id, existing);

  return added;
}

export function forget_own_addresses(account_id?: string): void {
  if (account_id === undefined) {
    learned_by_account.clear();

    return;
  }

  learned_by_account.delete(account_id);
}

export function read_self_addresses(
  details: Record<string, unknown> | undefined,
): string[] {
  const raw = details?.self_addresses;

  if (!Array.isArray(raw)) return [];

  return raw
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .filter((value) => /^[^@\s]+@[^@\s]+$/.test(value))
    .slice(0, 64);
}
