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
import { ignore_error } from "@/lib/ignore_error";

export const BLOCKED_RETRY_MS = 24 * 60 * 60 * 1000;
export const BLOCKED_WAIT_MS = 7 * BLOCKED_RETRY_MS;

export interface BlockedSweep {
  keys: string;
  marker: string;
  since: number;
  wait_from?: number;
  last_try: number;
  retry_soon: boolean;
}

function blocked_key(user_id: string): string {
  return `astermail_legacy_key_sweep_blocked_${user_id}`;
}

export function read_blocked_sweep(
  user_id: string,
  keys: string,
): BlockedSweep | null {
  try {
    const raw = localStorage.getItem(blocked_key(user_id));
    const saved = raw ? (JSON.parse(raw) as BlockedSweep) : null;
    const now = Date.now();

    if (saved?.keys !== keys) return null;
    if (!Number.isFinite(saved.since) || !Number.isFinite(saved.last_try)) {
      return null;
    }

    return {
      ...saved,
      since: Math.min(saved.since, now),
      wait_from: Number.isFinite(saved.wait_from)
        ? Math.min(saved.wait_from!, now)
        : undefined,
      last_try: Math.min(saved.last_try, now),
    };
  } catch (caught) {
    ignore_error("services/crypto/storage_rotation:blocked_read", caught);

    return null;
  }
}

export function save_blocked_sweep(user_id: string, value: BlockedSweep): void {
  try {
    localStorage.setItem(blocked_key(user_id), JSON.stringify(value));
  } catch (caught) {
    ignore_error("services/crypto/storage_rotation:blocked_save", caught);
  }
}

export function clear_blocked_sweep(user_id: string): void {
  try {
    localStorage.removeItem(blocked_key(user_id));
  } catch (caught) {
    ignore_error("services/crypto/storage_rotation:blocked_clear", caught);
  }
}

export function blocked_wait_over(value: BlockedSweep): boolean {
  return Date.now() - (value.wait_from ?? value.since) >= BLOCKED_WAIT_MS;
}

export function blocked_retry_later(
  value: BlockedSweep,
  marker: string,
): boolean {
  return (
    !value.retry_soon &&
    value.marker === marker &&
    Date.now() - value.last_try < BLOCKED_RETRY_MS
  );
}
