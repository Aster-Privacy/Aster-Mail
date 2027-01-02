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
  ACCOUNT_BOUND_START_KEY_PREFIX,
  forget_account_bound_start,
} from "./handshake_keys/account_bound_start";
import { read_earlier_ids } from "./earlier_account_ids";
import {
  forget_recovery_backup_floor,
  RECOVERY_BACKUP_FLOOR_KEY_PREFIX,
} from "./recovery_backup_floor";
import { clear_vault_open_floor, OPEN_FLOOR_KEY_PREFIX } from "./vault_binding";
import {
  forget_vault_history,
  VAULT_HISTORY_KEY_PREFIXES,
} from "./vault_generation";

const CONTACT_HISTORY_PREFIXES: readonly string[] = [
  ...VAULT_HISTORY_KEY_PREFIXES,
  OPEN_FLOOR_KEY_PREFIX,
  ACCOUNT_BOUND_START_KEY_PREFIX,
  RECOVERY_BACKUP_FLOOR_KEY_PREFIX,
];

export function is_contact_history_key(key: string): boolean {
  return CONTACT_HISTORY_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export function is_account_contact_history_key(
  key: string,
  user_id: string,
): boolean {
  return CONTACT_HISTORY_PREFIXES.some(
    (prefix) => key === `${prefix}${user_id}`,
  );
}

const ACCOUNT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function stored_contact_history_owners(): string[] {
  const owners = new Set<string>();

  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      const prefix = key
        ? CONTACT_HISTORY_PREFIXES.find((entry) => key.startsWith(entry))
        : undefined;
      const owner = key && prefix ? key.slice(prefix.length) : "";

      if (ACCOUNT_ID.test(owner)) owners.add(owner);
    }
  } catch {
    return [...owners];
  }

  return [...owners];
}

export function earlier_accounts_to_erase(
  user_id: string,
  signed_in: readonly string[],
): string[] {
  return read_earlier_ids(user_id).filter((id) => !signed_in.includes(id));
}

export function erase_account_contact_history(
  user_id: string,
  options: { keep_open_floor?: boolean } = {},
): void {
  forget_vault_history(user_id);
  forget_account_bound_start(user_id);
  forget_recovery_backup_floor(user_id);
  if (!options.keep_open_floor) clear_vault_open_floor(user_id);
}
