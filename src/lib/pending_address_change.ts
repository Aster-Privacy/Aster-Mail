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

const STORAGE_KEY = "aster_pending_address_change";

export interface PendingAddressChange {
  current_address: string;
  local_part: string;
  domain: string;
  expires_at: string;
}

function is_pending_address_change(
  value: unknown,
): value is PendingAddressChange {
  if (typeof value !== "object" || value === null) return false;

  const record = value as Record<string, unknown>;

  return ["current_address", "local_part", "domain", "expires_at"].every(
    (field) => typeof record[field] === "string",
  );
}

export function save_pending_address_change(
  change: PendingAddressChange,
): void {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        current_address: change.current_address,
        local_part: change.local_part,
        domain: change.domain,
        expires_at: change.expires_at,
      }),
    );
  } catch {
    return;
  }
}

export function clear_pending_address_change(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}

export function read_pending_address_change(
  current_address: string,
): PendingAddressChange | null {
  let parsed: unknown;

  try {
    parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }

  if (!is_pending_address_change(parsed)) return null;

  if (!(Date.parse(parsed.expires_at) > Date.now())) {
    clear_pending_address_change();

    return null;
  }

  return parsed.current_address.toLowerCase() === current_address.toLowerCase()
    ? parsed
    : null;
}

export function extend_pending_address_change(
  current_address: string,
  expires_at: string,
): void {
  const pending = read_pending_address_change(current_address);

  if (pending) save_pending_address_change({ ...pending, expires_at });
}

export function is_address_change_resumable(
  current_address: string | undefined,
  is_dialog_open: boolean,
): boolean {
  if (is_dialog_open || !current_address) return false;

  return read_pending_address_change(current_address) !== null;
}
