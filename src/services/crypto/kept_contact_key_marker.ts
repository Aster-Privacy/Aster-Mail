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
export const KEPT_CONTACT_KEYS_PREFIX = "astermail_kept_contact_keys_";

const NO_ADDRESS = "1";
const UNPROVEN_MARK = "?";

export interface KeptContactKeysNote {
  address?: string | null;
  unproven?: boolean;
}

function marker_key(user_id: string): string {
  return `${KEPT_CONTACT_KEYS_PREFIX}${user_id}`;
}

function read_marker(user_id: string): string | null {
  return localStorage.getItem(marker_key(user_id));
}

export function has_kept_contact_keys(user_id: string): boolean {
  try {
    return read_marker(user_id) !== null;
  } catch {
    return true;
  }
}

export function kept_contact_keys_proven(user_id: string): boolean {
  try {
    const stored = read_marker(user_id);

    return stored !== null && !stored.startsWith(UNPROVEN_MARK);
  } catch {
    return false;
  }
}

export function kept_contact_keys_address(user_id: string): string | null {
  try {
    const stored = read_marker(user_id);
    const address = stored?.startsWith(UNPROVEN_MARK)
      ? stored.slice(UNPROVEN_MARK.length)
      : stored;

    return address && address !== NO_ADDRESS ? address : null;
  } catch {
    return null;
  }
}

export function note_kept_contact_keys(
  user_id: string,
  note: KeptContactKeysNote = {},
): void {
  try {
    const stored = read_marker(user_id);
    const unproven =
      note.unproven ?? stored?.startsWith(UNPROVEN_MARK) === true;
    const address =
      note.address?.trim() || kept_contact_keys_address(user_id) || NO_ADDRESS;

    localStorage.setItem(
      marker_key(user_id),
      `${unproven ? UNPROVEN_MARK : ""}${address}`,
    );
  } catch {
    return;
  }
}

export function forget_kept_contact_keys(user_id: string): void {
  try {
    localStorage.removeItem(marker_key(user_id));
  } catch {
    return;
  }
}
