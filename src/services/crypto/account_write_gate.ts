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
export const ACCOUNT_REMOVAL_CHANNEL = "aster-account-removal";

export interface AccountRemovalNotice {
  user_id: string;
  erase_contact_keys: boolean;
  removed_at: number;
}

const removal_marks = new Map<string, number>();
const removing = new Map<string, number>();
const lingering = new Set<string>();
let generation = 0;
let channel: BroadcastChannel | null = null;
let removal_handler: ((notice: AccountRemovalNotice) => void) | null = null;
let readd_handler: ((notice: AccountReaddNotice) => void) | null = null;

export interface AccountReaddNotice {
  user_id: string;
  readded_at: number;
}

function mark(user_id: string): void {
  generation += 1;
  removal_marks.set(user_id, generation);
}

export function account_write_epoch(): number {
  return generation;
}

export function account_write_refused(
  user_id: string | null | undefined,
  since: number = generation,
): boolean {
  if (!user_id) return false;

  return (
    removing.has(user_id) ||
    lingering.has(user_id) ||
    (removal_marks.get(user_id) ?? 0) > since
  );
}

export function storage_write_refused(
  key: string,
  since: number = generation,
): boolean {
  for (const user_id of removal_marks.keys()) {
    if (key.includes(user_id) && account_write_refused(user_id, since)) {
      return true;
    }
  }

  return false;
}

export function begin_account_write_block(user_id: string): void {
  if (!user_id) return;

  removing.set(user_id, (removing.get(user_id) ?? 0) + 1);
  lingering.delete(user_id);
  mark(user_id);
}

export function end_account_write_block(
  user_id: string,
  options: { keep_blocked?: boolean } = {},
): void {
  if (!user_id) return;

  const count = (removing.get(user_id) ?? 1) - 1;

  if (count > 0) {
    removing.set(user_id, count);
  } else {
    removing.delete(user_id);
  }

  if (options.keep_blocked) lingering.add(user_id);
  mark(user_id);
}

export function release_account_write_block(user_id: string): void {
  if (!lingering.delete(user_id)) return;

  mark(user_id);
}

export function lingering_account_ids(): string[] {
  return [...lingering];
}

function open_channel(): BroadcastChannel | null {
  if (channel) return channel;
  if (typeof BroadcastChannel === "undefined") return null;

  try {
    channel = new BroadcastChannel(ACCOUNT_REMOVAL_CHANNEL);
  } catch {
    return null;
  }

  (channel as { unref?: () => void }).unref?.();
  channel.onmessage = (event: MessageEvent) => {
    const readd = read_readd_notice(event.data);

    if (readd) {
      readd_handler?.(readd);

      return;
    }

    const notice = read_notice(event.data);

    if (notice) removal_handler?.(notice);
  };

  return channel;
}

function read_notice(data: unknown): AccountRemovalNotice | null {
  if (typeof data !== "object" || data === null) return null;

  const record = data as Record<string, unknown>;

  if (typeof record.user_id !== "string" || !record.user_id) return null;
  if (
    typeof record.removed_at !== "number" ||
    !Number.isFinite(record.removed_at)
  ) {
    return null;
  }

  return {
    user_id: record.user_id,
    erase_contact_keys: record.erase_contact_keys === true,
    removed_at: record.removed_at,
  };
}

function read_readd_notice(data: unknown): AccountReaddNotice | null {
  if (typeof data !== "object" || data === null) return null;

  const record = data as Record<string, unknown>;

  if (record.kind !== "readded") return null;
  if (typeof record.user_id !== "string" || !record.user_id) return null;
  if (
    typeof record.readded_at !== "number" ||
    !Number.isFinite(record.readded_at)
  ) {
    return null;
  }

  return { user_id: record.user_id, readded_at: record.readded_at };
}

function post_notice(message: object): void {
  const open = open_channel();

  if (!open) return;

  try {
    open.postMessage(message);
  } catch {
    return;
  }
}

export function announce_account_removal(notice: AccountRemovalNotice): void {
  post_notice(notice);
}

export function announce_account_readded(notice: AccountReaddNotice): void {
  post_notice({ kind: "readded", ...notice });
}

export function watch_account_readds(
  handler: (notice: AccountReaddNotice) => void,
): void {
  readd_handler = handler;
  open_channel();
}

export function watch_account_removals(
  handler: (notice: AccountRemovalNotice) => void,
): void {
  removal_handler = handler;
  open_channel();
}

export function reset_account_write_gate(): void {
  removal_marks.clear();
  removing.clear();
  lingering.clear();
}
