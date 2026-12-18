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
export const PENDING_CONTACT_CLEANUP_KEY = "aster_pending_contact_cleanup";

export type PendingContactCleanup = Record<string, boolean>;

export function read_pending_contact_cleanup(): PendingContactCleanup {
  try {
    const stored = localStorage.getItem(PENDING_CONTACT_CLEANUP_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : {};

    if (typeof parsed !== "object" || parsed === null) return {};

    return Object.fromEntries(
      Object.entries(parsed).filter(
        (entry): entry is [string, boolean] =>
          entry[0].length > 0 && typeof entry[1] === "boolean",
      ),
    );
  } catch {
    return {};
  }
}

function write_pending_contact_cleanup(pending: PendingContactCleanup): void {
  try {
    if (Object.keys(pending).length === 0) {
      localStorage.removeItem(PENDING_CONTACT_CLEANUP_KEY);
    } else {
      localStorage.setItem(
        PENDING_CONTACT_CLEANUP_KEY,
        JSON.stringify(pending),
      );
    }
  } catch {
    return;
  }
}

export function note_pending_contact_cleanup(
  user_id: string,
  erase_contact_keys: boolean,
): void {
  const pending = read_pending_contact_cleanup();

  pending[user_id] = pending[user_id] === true || erase_contact_keys;
  write_pending_contact_cleanup(pending);
}

export function settle_pending_contact_cleanup(
  user_id: string,
  erase_contact_keys: boolean,
): void {
  const pending = read_pending_contact_cleanup();

  if (!(user_id in pending)) return;
  if (pending[user_id] && !erase_contact_keys) return;
  delete pending[user_id];
  write_pending_contact_cleanup(pending);
}

export async function retry_pending_contact_cleanup(): Promise<number> {
  const pending = read_pending_contact_cleanup();
  const { delete_account_storage } = await import("./storage_key_names");
  let left = 0;

  for (const [user_id, erase_contact_keys] of Object.entries(pending)) {
    try {
      await delete_account_storage(user_id, { erase_contact_keys });
    } catch {
      left += 1;
    }
  }

  return left;
}
