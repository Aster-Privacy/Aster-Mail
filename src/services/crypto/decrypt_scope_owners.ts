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
  bootstrap_seen_scope_keys,
  decrypt_scope_write_refused,
} from "./bootstrap_seen_local";
import { encrypted_delete } from "./encrypted_storage";
import { get_vault_owner_id } from "./memory_key_store";

const OWNER_PREFIX = "astermail_decrypt_scopes_";
const MAX_SCOPES_PER_ACCOUNT = 8;
const SCOPE_PATTERN = /^[0-9a-f]{16}$/;
const noted = new Set<string>();

function owner_key(account_id: string): string {
  return `${OWNER_PREFIX}${account_id}`;
}

function remove_local(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    return;
  }
}

function read_scopes(account_id: string): string[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(owner_key(account_id)) ?? "[]",
    );

    return Array.isArray(stored)
      ? stored.filter(
          (scope): scope is string =>
            typeof scope === "string" && SCOPE_PATTERN.test(scope),
        )
      : [];
  } catch {
    return [];
  }
}

function vault_owner(): string | null {
  try {
    return get_vault_owner_id();
  } catch {
    return null;
  }
}

export function note_decrypt_scope_owner(scope: string | null): void {
  const owner = vault_owner();

  if (!owner || !scope || noted.has(`${owner}:${scope}`)) return;
  if (decrypt_scope_write_refused()) return;

  const scopes = read_scopes(owner).filter((known) => known !== scope);

  scopes.push(scope);

  try {
    localStorage.setItem(
      owner_key(owner),
      JSON.stringify(scopes.slice(-MAX_SCOPES_PER_ACCOUNT)),
    );
    noted.add(`${owner}:${scope}`);
  } catch {
    return;
  }
}

export async function forget_account_decrypt_scopes(
  account_id: string,
  remaining_account_ids: readonly string[],
): Promise<void> {
  const kept = new Set(
    remaining_account_ids
      .filter((other) => other !== account_id)
      .flatMap(read_scopes),
  );
  const scopes = read_scopes(account_id);

  for (const entry of [...noted]) {
    if (entry.startsWith(`${account_id}:`)) noted.delete(entry);
  }

  remove_local(owner_key(account_id));

  for (const scope of scopes) {
    if (kept.has(scope)) continue;

    const keys = bootstrap_seen_scope_keys(scope);

    remove_local(keys.undecided);
    remove_local(keys.stash);

    try {
      await encrypted_delete(keys.secret);
    } catch {
      continue;
    }
  }
}
