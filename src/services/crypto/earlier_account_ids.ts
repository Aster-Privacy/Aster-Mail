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
export const EARLIER_IDS_PREFIX = "astermail_vault_earlier_ids_";

function earlier_ids_key(user_id: string): string {
  return `${EARLIER_IDS_PREFIX}${user_id}`;
}

export function read_earlier_ids(user_id: string): string[] {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(earlier_ids_key(user_id)) ?? "[]",
    );

    return Array.isArray(parsed)
      ? parsed.filter(
          (id): id is string => typeof id === "string" && id !== user_id,
        )
      : [];
  } catch {
    return [];
  }
}

export function is_linked_earlier_id(earlier_id: string): boolean {
  try {
    return Object.keys(localStorage).some(
      (key) =>
        key.startsWith(EARLIER_IDS_PREFIX) &&
        read_earlier_ids(key.slice(EARLIER_IDS_PREFIX.length)).includes(
          earlier_id,
        ),
    );
  } catch {
    return false;
  }
}

function write_earlier_ids(user_id: string, ids: string[]): void {
  if (ids.length > 0) {
    localStorage.setItem(earlier_ids_key(user_id), JSON.stringify(ids));
  } else {
    localStorage.removeItem(earlier_ids_key(user_id));
  }
}

export function link_earlier_id(user_id: string, earlier_id: string): void {
  write_earlier_ids(
    earlier_id,
    read_earlier_ids(earlier_id).filter((id) => id !== user_id),
  );
  write_earlier_ids(user_id, [
    ...new Set([...read_earlier_ids(user_id), earlier_id]),
  ]);
}
