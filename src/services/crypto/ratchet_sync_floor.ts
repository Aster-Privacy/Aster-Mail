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
  get_last_vault_owner_id,
  get_vault_from_memory,
  get_vault_owner_id,
  on_vault_cleared,
} from "./memory_key_store";
import {
  account_write_epoch,
  account_write_refused,
  begin_account_write_block,
  end_account_write_block,
  release_lingering_account_blocks,
} from "./account_write_gate";
import {
  raise_sync_counter,
  read_known_sync_counter,
  read_sync_counter,
} from "./ratchet_sync_counter";
import { RATCHET_SYNC_FLOOR_PREFIX } from "./storage_key_names";

import { ignore_error } from "@/lib/ignore_error";

const VAULT_FLUSH_DELAY_MS = 2000;
type HeldFloors = Map<string, Map<string, number>>;

interface SyncFloorOrigin {
  user_id: string;
}

const pending_by_owner: HeldFloors = new Map();
const unwritten_by_owner: HeldFloors = new Map();
const origin_marks = new WeakMap<SyncFloorOrigin, number>();
const forgotten_at = new Map<string, number>();
let watching_vault_clears = false;
let forget_count = 0;
let all_forgotten_at = 0;
let flush_timer: ReturnType<typeof setTimeout> | null = null;

function floor_owner(): string {
  try {
    return get_vault_owner_id() ?? get_last_vault_owner_id() ?? "";
  } catch {
    return "";
  }
}

function held_for(floors: HeldFloors, owner: string): Map<string, number> {
  let held = floors.get(owner);

  if (!held) {
    held = new Map();
    floors.set(owner, held);
  }

  return held;
}

function schedule_flush(): void {
  if (flush_timer) return;

  flush_timer = setTimeout(() => {
    void flush_vault_sync_floors();
  }, VAULT_FLUSH_DELAY_MS);
}

export function read_vault_sync_floor(conversation_id: string): number {
  const value = get_vault_from_memory()?.ratchet_sync_floors?.[conversation_id];

  return typeof value === "number" && Number.isSafeInteger(value) && value > 0
    ? value
    : 0;
}

export async function flush_vault_sync_floors(): Promise<void> {
  flush_timer = null;

  const owner = floor_owner();
  const pending_vault_floors = held_for(pending_by_owner, owner);
  const unwritten_vault_floors = held_for(unwritten_by_owner, owner);
  const vault = get_vault_from_memory();

  if (!vault || account_write_refused(owner)) return;
  if (pending_vault_floors.size === 0 && unwritten_vault_floors.size === 0) {
    return;
  }

  for (const [conversation_id, value] of unwritten_vault_floors) {
    if (value > (pending_vault_floors.get(conversation_id) ?? 0)) {
      pending_vault_floors.set(conversation_id, value);
    }
  }

  const floors = { ...(vault.ratchet_sync_floors ?? {}) };
  let changed = false;

  for (const [conversation_id, value] of pending_vault_floors) {
    if (value > (floors[conversation_id] ?? 0)) {
      floors[conversation_id] = value;
      changed = true;
    }
  }

  const queued = new Map(pending_vault_floors);

  pending_vault_floors.clear();

  if (!changed) {
    unwritten_vault_floors.clear();

    return;
  }

  try {
    const { write_vault_merged } = await import("./vault_cas_write");

    await write_vault_merged({
      next: { ...vault, ratchet_sync_floors: floors },
      base: vault,
    });
  } catch (caught) {
    ignore_error("services/crypto/ratchet_sync_floor:vault", caught);
  }

  if (unwritten_by_owner.get(owner) !== unwritten_vault_floors) return;

  const same_vault = floor_owner() === owner && get_vault_from_memory();

  for (const [conversation_id, value] of queued) {
    if (!same_vault || value > read_vault_sync_floor(conversation_id)) {
      unwritten_vault_floors.set(
        conversation_id,
        Math.max(unwritten_vault_floors.get(conversation_id) ?? 0, value),
      );
    } else {
      unwritten_vault_floors.delete(conversation_id);
    }
  }
}

export function forget_held_sync_floors(owner?: string): void {
  forget_count += 1;

  if (owner === undefined) {
    all_forgotten_at = forget_count;
    pending_by_owner.clear();
    unwritten_by_owner.clear();

    return;
  }

  forgotten_at.set(owner, forget_count);
  pending_by_owner.delete(owner);
  unwritten_by_owner.delete(owner);
}

function watch_vault_clears(): void {
  if (watching_vault_clears) return;

  watching_vault_clears = true;
  on_vault_cleared(() => release_lingering_account_blocks());
}

function vault_held_by(owner: string): boolean {
  try {
    return get_vault_owner_id() === owner && get_vault_from_memory() !== null;
  } catch {
    return false;
  }
}

export function begin_sync_floor_removal(owner: string): void {
  begin_account_write_block(owner);
  forget_held_sync_floors(owner);
}

export function end_sync_floor_removal(owner: string): void {
  forget_held_sync_floors(owner);

  const keep_blocked = vault_held_by(owner);

  if (keep_blocked) watch_vault_clears();
  end_account_write_block(owner, { keep_blocked });
}

export function note_sync_floor_origin<T extends SyncFloorOrigin>(
  origin: T,
): T {
  origin_marks.set(origin, forget_count);

  return origin;
}

function forgotten_since(origin: SyncFloorOrigin): boolean {
  const mark = origin_marks.get(origin) ?? forget_count;

  return (
    all_forgotten_at > mark || (forgotten_at.get(origin.user_id) ?? 0) > mark
  );
}

function active_vault_owner(): string | null {
  try {
    return get_vault_owner_id();
  } catch {
    return null;
  }
}

function held_floor(conversation_id: string): number {
  const owner = floor_owner();

  return Math.max(
    read_vault_sync_floor(conversation_id),
    pending_by_owner.get(owner)?.get(conversation_id) ?? 0,
    unwritten_by_owner.get(owner)?.get(conversation_id) ?? 0,
  );
}

function queue_vault_floor(
  conversation_id: string,
  sync_version: number,
  owner: string,
) {
  if (!Number.isSafeInteger(sync_version) || sync_version <= 0) return;
  if (
    owner === floor_owner() &&
    sync_version <= read_vault_sync_floor(conversation_id)
  ) {
    return;
  }

  const pending_vault_floors = held_for(pending_by_owner, owner);

  if (sync_version <= (pending_vault_floors.get(conversation_id) ?? 0)) return;

  pending_vault_floors.set(conversation_id, sync_version);
  schedule_flush();
}

export async function read_sync_floor(
  conversation_id: string,
): Promise<number> {
  return Math.max(
    await read_sync_counter(RATCHET_SYNC_FLOOR_PREFIX, conversation_id),
    held_floor(conversation_id),
  );
}

export async function read_known_sync_floor(
  conversation_id: string,
): Promise<number> {
  const owner = floor_owner();

  if (
    unwritten_by_owner.get(owner)?.size ||
    pending_by_owner.get(owner)?.size
  ) {
    schedule_flush();
  }

  return Math.max(
    await read_known_sync_counter(RATCHET_SYNC_FLOOR_PREFIX, conversation_id),
    held_floor(conversation_id),
  );
}

export async function raise_sync_floor(
  conversation_id: string,
  sync_version: number,
  origin?: SyncFloorOrigin,
): Promise<void> {
  const since = account_write_epoch();

  if (origin && forgotten_since(origin)) return;

  const active_owner = active_vault_owner();
  const owner_known = active_owner !== null || !get_vault_from_memory();
  const owner = origin && owner_known ? origin.user_id : floor_owner();

  if (
    account_write_refused(owner, since) ||
    (origin && account_write_refused(origin.user_id, since))
  ) {
    return;
  }

  queue_vault_floor(conversation_id, sync_version, owner);

  if (owner_known && origin && origin.user_id !== active_owner) return;

  await raise_sync_counter(
    RATCHET_SYNC_FLOOR_PREFIX,
    conversation_id,
    sync_version,
    since,
  ).catch((caught) =>
    ignore_error("services/crypto/ratchet_sync_floor:local", caught),
  );
}
