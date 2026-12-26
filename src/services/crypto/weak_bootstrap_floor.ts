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

import type { ContactSlot } from "./contact_entries";
import type { DoubleRatchet } from "./double_ratchet";

import {
  delete_contact_entry,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
} from "./contact_entries";
import {
  note_account_bound_opening,
  open_pin_contact,
  settle_account_bound_opening,
} from "./ratchet_identity_pin";
import { WEAK_BOOTSTRAP_FLOOR_PREFIX } from "./storage_key_names";

type PendingFloor = { identity_key: string; at: number; tries?: number };

type PendingFloors = Record<string, PendingFloor>;

const MAX_PENDING_FLOORS = 8;

const MAX_SETTLE_TRIES = 5;

function pending_floors(value: unknown): PendingFloors {
  const floors: PendingFloors = {};

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return floors;
  }

  for (const [floor_key, entry] of Object.entries(value)) {
    const { identity_key, at, tries } = (entry ?? {}) as Partial<PendingFloor>;

    if (typeof identity_key === "string" && typeof at === "number") {
      floors[floor_key] =
        typeof tries === "number" && tries > 0
          ? { identity_key, at, tries }
          : { identity_key, at };
    }
  }

  return floors;
}

function merge_floors(left: unknown, right: unknown): PendingFloors {
  return { ...pending_floors(right), ...pending_floors(left) };
}

export async function defer_floor_until_answered(
  pin_id: string,
  floor_key: string,
  identity_key: string,
  at: number,
): Promise<boolean> {
  try {
    const slot = await open_pin_contact(pin_id);

    if (!slot || !floor_key || !identity_key) return false;

    return await with_contact_lock(slot, async () => {
      const read = await read_contact_entry<unknown>(
        WEAK_BOOTSTRAP_FLOOR_PREFIX,
        slot,
        () => true,
        merge_floors,
      );

      if (read.state === "unreadable") return false;

      const floors = read.state === "found" ? pending_floors(read.value) : {};

      delete floors[floor_key];
      floors[floor_key] = { identity_key, at };

      await write_contact_entry(
        WEAK_BOOTSTRAP_FLOOR_PREFIX,
        slot,
        Object.fromEntries(Object.entries(floors).slice(-MAX_PENDING_FLOORS)),
      );

      return true;
    });
  } catch {
    return false;
  }
}

export async function record_bound_opening(
  weak_bootstrap: boolean,
  pin_id: string,
  floor_key: string,
  identity_key: string,
  at: number,
): Promise<boolean> {
  return (
    weak_bootstrap ? defer_floor_until_answered : note_account_bound_opening
  )(pin_id, floor_key, identity_key, at);
}

const MAX_SETTLED_SESSIONS = 512;

const settled_sessions = new Set<string>();

function session_marker(ratchet: DoubleRatchet): string {
  return `${ratchet.get_conversation_id()}:${ratchet.get_created_at()}`;
}

async function answered_after_weak_start(
  ratchet: DoubleRatchet,
): Promise<boolean> {
  const { state } = await ratchet.serialize();

  return state.weak_bootstrap === true && state.peer_answered === true;
}

function remember_settled(marker: string): void {
  if (settled_sessions.size >= MAX_SETTLED_SESSIONS) settled_sessions.clear();
  settled_sessions.add(marker);
}

async function read_due_floors(
  slot: ContactSlot,
  identity_key: string,
): Promise<Array<[string, PendingFloor]> | null> {
  const read = await read_contact_entry<unknown>(
    WEAK_BOOTSTRAP_FLOOR_PREFIX,
    slot,
    () => true,
    merge_floors,
  );

  if (read.state === "unreadable") return null;
  if (read.state !== "found") return [];

  return Object.entries(pending_floors(read.value)).filter(
    ([, pending]) => pending.identity_key === identity_key,
  );
}

async function update_due_floors(
  slot: ContactSlot,
  results: Array<[string, PendingFloor, boolean]>,
): Promise<boolean> {
  return with_contact_lock(slot, async () => {
    const read = await read_contact_entry<unknown>(
      WEAK_BOOTSTRAP_FLOOR_PREFIX,
      slot,
      () => true,
      merge_floors,
    );

    if (read.state !== "found") return read.state === "absent";

    const floors = pending_floors(read.value);
    let cleared = true;

    for (const [floor_key, pending, done] of results) {
      const current = floors[floor_key];

      if (
        current?.identity_key !== pending.identity_key ||
        current.at !== pending.at
      ) {
        continue;
      }

      const tries = (current.tries ?? 0) + 1;

      if (done || tries >= MAX_SETTLE_TRIES) {
        delete floors[floor_key];
      } else {
        floors[floor_key] = { ...current, tries };
        cleared = false;
      }
    }

    await (Object.keys(floors).length > 0
      ? write_contact_entry(WEAK_BOOTSTRAP_FLOOR_PREFIX, slot, floors)
      : delete_contact_entry(WEAK_BOOTSTRAP_FLOOR_PREFIX, slot));

    return cleared;
  });
}

export async function settle_answered_floor(
  sender_email: string,
  ratchet: DoubleRatchet,
): Promise<void> {
  const marker = session_marker(ratchet);

  if (ratchet.is_unconfirmed_start()) return;
  if (settled_sessions.has(marker) || ratchet.is_weak_bootstrap()) return;

  try {
    const identity_key = ratchet.get_remote_identity_key();

    if (!identity_key || !(await answered_after_weak_start(ratchet))) {
      remember_settled(marker);

      return;
    }

    const pin_id = sender_email.trim().toLowerCase();
    const slot = await open_pin_contact(pin_id);

    if (!slot) return;

    const due = await with_contact_lock(slot, () =>
      read_due_floors(slot, identity_key),
    );

    if (due === null) return;

    const results: Array<[string, PendingFloor, boolean]> = [];

    for (const [floor_key, pending] of due) {
      const outcome = await settle_account_bound_opening(
        pin_id,
        floor_key,
        identity_key,
        pending.at,
      ).catch(() => "retry" as const);

      results.push([floor_key, pending, outcome !== "retry"]);
    }

    if (due.length === 0 || (await update_due_floors(slot, results))) {
      remember_settled(marker);
    }
  } catch {
    return;
  }
}
