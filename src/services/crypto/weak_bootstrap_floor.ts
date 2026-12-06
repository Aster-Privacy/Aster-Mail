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

import type { DoubleRatchet, SerializedState } from "./double_ratchet";

import {
  delete_contact_entry,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
} from "./contact_entries";
import {
  note_account_bound_opening,
  open_pin_contact,
} from "./ratchet_identity_pin";
import { WEAK_BOOTSTRAP_FLOOR_PREFIX } from "./storage_key_names";

type PendingFloor = { identity_key: string; at: number };

type PendingFloors = Record<string, PendingFloor>;

const MAX_PENDING_FLOORS = 8;

function pending_floors(value: unknown): PendingFloors {
  const floors: PendingFloors = {};

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return floors;
  }

  for (const [floor_key, entry] of Object.entries(value)) {
    const { identity_key, at } = (entry ?? {}) as Partial<PendingFloor>;

    if (typeof identity_key === "string" && typeof at === "number") {
      floors[floor_key] = { identity_key, at };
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

function was_answered_now(
  before: SerializedState | null,
  after: DoubleRatchet,
): boolean {
  return (
    before !== null &&
    before.conversation_id === after.get_conversation_id() &&
    before.state.weak_bootstrap === true &&
    before.state.peer_answered !== true &&
    !after.is_weak_bootstrap()
  );
}

export async function settle_answered_floor(
  sender_email: string,
  before: SerializedState | null,
  after: DoubleRatchet,
): Promise<void> {
  try {
    const pin_id = sender_email.trim().toLowerCase();
    const identity_key = after.get_remote_identity_key();
    const slot = was_answered_now(before, after)
      ? await open_pin_contact(pin_id)
      : null;

    if (!slot || !identity_key) return;

    const due = await with_contact_lock(slot, async () => {
      const read = await read_contact_entry<unknown>(
        WEAK_BOOTSTRAP_FLOOR_PREFIX,
        slot,
        () => true,
        merge_floors,
      );

      if (read.state !== "found") return [];

      const entries = Object.entries(pending_floors(read.value));
      const rest = entries.filter(([, p]) => p.identity_key !== identity_key);

      if (rest.length === entries.length) return [];

      await (rest.length > 0
        ? write_contact_entry(
            WEAK_BOOTSTRAP_FLOOR_PREFIX,
            slot,
            Object.fromEntries(rest),
          )
        : delete_contact_entry(WEAK_BOOTSTRAP_FLOOR_PREFIX, slot));

      return entries.filter(([, p]) => p.identity_key === identity_key);
    });

    for (const [floor_key, pending] of due) {
      await note_account_bound_opening(
        pin_id,
        floor_key,
        identity_key,
        pending.at,
      );
    }
  } catch {
    return;
  }
}
