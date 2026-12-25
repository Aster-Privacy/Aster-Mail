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
export const LOCKDOWN_CHANGED_EVENT = "astermail:lockdown-changed";
export const LOCKDOWN_NOTE_TTL_MS = 120_000;

interface LockdownNote {
  user_id: string;
  enabled: boolean;
  at: number;
}

let note: LockdownNote | null = null;
let held_account_id: string | null = null;
let signed_in_account_id: string | null = null;
let change_epoch = 0;

export const lockdown_values = new Map<string, boolean>();
const change_counts = new Map<string, number>();
const listeners = new Set<() => void>();

function notify_listeners(): void {
  for (const listener of [...listeners]) listener();
}

export function note_account_info(
  info: { user_id?: string; lockdown_mode_enabled?: boolean } | undefined,
): void {
  if (!info?.user_id || typeof info.lockdown_mode_enabled !== "boolean") return;

  note = {
    user_id: info.user_id,
    enabled: info.lockdown_mode_enabled,
    at: Date.now(),
  };
}

export function read_noted_lockdown(account_id: string): boolean | null {
  if (!note || note.user_id !== account_id) return null;
  if (Date.now() - note.at > LOCKDOWN_NOTE_TTL_MS) return null;

  return note.enabled;
}

export function lockdown_change_count(account_id: string): number {
  return change_epoch + (change_counts.get(account_id) ?? 0);
}

export function total_lockdown_changes(): number {
  let total = change_epoch;

  for (const count of change_counts.values()) total += count;

  return total;
}

export function is_lockdown_held(): boolean {
  return held_account_id !== null;
}

export function subscribe_lockdown_hold(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function release_lockdown_hold(account_id?: string): void {
  if (held_account_id === null) return;
  if (account_id !== undefined && held_account_id !== account_id) return;

  held_account_id = null;
  notify_listeners();
}

export function start_lockdown_hold(account_id: string): void {
  const was_held = held_account_id !== null;

  held_account_id = account_id;
  if (!was_held) notify_listeners();
}

export function wait_for_lockdown_release(max_wait_ms?: number): Promise<void> {
  if (!is_lockdown_held()) return Promise.resolve();

  return new Promise((resolve) => {
    const finish = () => {
      unsubscribe();
      clearTimeout(timer);
      resolve();
    };
    const unsubscribe = subscribe_lockdown_hold(() => {
      if (!is_lockdown_held()) finish();
    });
    const timer =
      max_wait_ms === undefined ? undefined : setTimeout(finish, max_wait_ms);
  });
}

export function note_signed_in_account(account_id: string | null): void {
  signed_in_account_id = account_id;
}

export function cancel_lockdown_check(): void {
  change_epoch += 1;
  release_lockdown_hold();
}

export function forget_lockdown_values(account_id?: string): void {
  if (account_id === undefined) {
    lockdown_values.clear();
    note = null;
    cancel_lockdown_check();
  } else {
    lockdown_values.delete(account_id);
    count_lockdown_change(account_id);
    if (account_id === signed_in_account_id) {
      if (held_account_id === null) start_lockdown_hold(account_id);
    } else {
      release_lockdown_hold(account_id);
    }
  }
}

function count_lockdown_change(account_id: string): void {
  change_counts.set(account_id, (change_counts.get(account_id) ?? 0) + 1);
  if (note?.user_id === account_id) note = null;
}

export function note_lockdown_applied(account_id: string): void {
  count_lockdown_change(account_id);
  release_lockdown_hold(account_id);
}
