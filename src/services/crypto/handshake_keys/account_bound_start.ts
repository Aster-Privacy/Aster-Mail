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
import { vault_history_writable } from "../vault_generation";

export const ACCOUNT_BOUND_START_KEY_PREFIX = "astermail_account_bound_start_";
export const ACCOUNT_BOUND_START_PERIOD_MS = 7 * 24 * 60 * 60 * 1000;

const started = new Map<string, number>();

function stored_start(user_id: string): number | null {
  try {
    const stored = localStorage.getItem(
      ACCOUNT_BOUND_START_KEY_PREFIX + user_id,
    );

    return stored === null ? null : Number(stored) || 0;
  } catch {
    return null;
  }
}

function keep_start(user_id: string, time: number): number {
  started.set(user_id, time);
  if (!vault_history_writable(user_id)) return time;

  try {
    localStorage.setItem(
      ACCOUNT_BOUND_START_KEY_PREFIX + user_id,
      String(time),
    );
  } catch {
    return time;
  }

  return time;
}

export function note_account_bound_start(user_id: string): number {
  if (!user_id.trim()) return 0;

  return keep_start(
    user_id,
    Math.min(
      started.get(user_id) ?? Date.now(),
      stored_start(user_id) ?? Date.now(),
    ),
  );
}

export function join_account_bound_start(
  user_id: string,
  earlier_id: string,
): void {
  const earlier = stored_start(earlier_id);

  if (earlier === null) return;
  keep_start(user_id, Math.min(stored_start(user_id) ?? earlier, earlier));
}

export function is_account_bound_starting(user_id: string): boolean {
  const elapsed = Date.now() - note_account_bound_start(user_id);

  if (Math.abs(elapsed) < ACCOUNT_BOUND_START_PERIOD_MS) return true;

  keep_start(user_id, 0);

  return false;
}

export function forget_account_bound_start(user_id: string): void {
  started.delete(user_id);
  try {
    localStorage.removeItem(`${ACCOUNT_BOUND_START_KEY_PREFIX}${user_id}`);
  } catch {
    return;
  }
}
