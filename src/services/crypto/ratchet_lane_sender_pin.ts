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
  LANE_KEY_PIN_PREFIX,
  LANE_SEEN_PREFIX,
  LANE_SENDER_PIN_PREFIX,
} from "./storage_key_names";
import {
  open_contact,
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
  type ContactRead,
} from "./contact_entries";
import {
  claim_lane_replay,
  lane_replay_key,
  lane_replay_message,
  lane_replay_missing_from,
  merge_lane_replay,
} from "./lane_replay";
import {
  lane_replay_other_owner,
  queue_lane_replay,
  restore_lane_replay,
  vault_lane_replay,
} from "./lane_replay_sync";
import { get_vault_from_memory } from "./memory_key_store";
import { RatchetSessionOwnerError } from "./ratchet_session_owner";

export type LaneSenderPin = "pinned" | "unpinned" | "unreadable";

export type LaneFreshness = "fresh" | "replayed" | "unknown";

interface StoredLaneSenderPin {
  pinned_at: number;
  committed_at?: number;
}

function normalize_pin(stored: unknown): StoredLaneSenderPin | null {
  if (!stored || typeof stored !== "object") return null;

  const { pinned_at, committed_at } = stored as Record<string, unknown>;

  if (typeof pinned_at !== "number") return null;

  return typeof committed_at === "number"
    ? { pinned_at, committed_at }
    : { pinned_at };
}

function earliest(left?: number, right?: number): number | undefined {
  if (left === undefined) return right;
  if (right === undefined) return left;

  return Math.min(left, right);
}

function merge_pins(left: unknown, right: unknown): StoredLaneSenderPin {
  const first = normalize_pin(left);
  const second = normalize_pin(right);
  const committed_at = earliest(first?.committed_at, second?.committed_at);

  return {
    pinned_at: Math.min(
      first?.pinned_at ?? Number.MAX_SAFE_INTEGER,
      second?.pinned_at ?? Number.MAX_SAFE_INTEGER,
    ),
    ...(committed_at === undefined ? {} : { committed_at }),
  };
}

function settled<T>(read: ContactRead<T>): T | null | "unreadable" {
  if (read.state === "found") return read.value;
  if (read.state === "absent") return null;

  return "unreadable";
}

async function lookup_pin(
  prefix: string,
  email: string,
  holds: (pin: StoredLaneSenderPin) => boolean = () => true,
): Promise<LaneSenderPin> {
  if (!email) return "unreadable";

  try {
    const slot = await open_contact(email.trim().toLowerCase());

    if (!slot) return "unreadable";

    const read = settled(
      await read_contact_entry<unknown>(prefix, slot, () => true, merge_pins),
    );

    if (read === "unreadable") return "unreadable";

    const pin = normalize_pin(read);

    return pin && holds(pin) ? "pinned" : "unpinned";
  } catch {
    return "unreadable";
  }
}

async function write_pin(
  prefix: string,
  email: string,
  committed = false,
): Promise<void> {
  if (!email) return;

  try {
    const slot = await open_contact(email.trim().toLowerCase());

    if (!slot) return;

    await with_contact_lock(slot, async () => {
      const read = settled(
        await read_contact_entry<unknown>(prefix, slot, () => true, merge_pins),
      );

      if (read === "unreadable") return;

      const existing = normalize_pin(read);

      if (existing && (!committed || existing.committed_at !== undefined)) {
        return;
      }

      const now = Date.now();

      await write_contact_entry(prefix, slot, {
        pinned_at: existing?.pinned_at ?? now,
        ...(committed ? { committed_at: now } : {}),
      } satisfies StoredLaneSenderPin);
    });
  } catch {
    return;
  }
}

export function lookup_lane_sender_pin(
  sender_email: string,
): Promise<LaneSenderPin> {
  return lookup_pin(LANE_SENDER_PIN_PREFIX, sender_email);
}

export function pin_lane_sender(
  sender_email: string,
  committed = false,
): Promise<void> {
  return write_pin(LANE_SENDER_PIN_PREFIX, sender_email, committed);
}

export function lookup_lane_commit_pin(
  sender_email: string,
): Promise<LaneSenderPin> {
  return lookup_pin(
    LANE_SENDER_PIN_PREFIX,
    sender_email,
    (pin) => pin.committed_at !== undefined,
  );
}

export function lookup_lane_key_pin(
  recipient_email: string,
): Promise<LaneSenderPin> {
  return lookup_pin(LANE_KEY_PIN_PREFIX, recipient_email);
}

export function pin_lane_key(recipient_email: string): Promise<void> {
  return write_pin(LANE_KEY_PIN_PREFIX, recipient_email);
}

function vault_still_belongs_to(owner: string | undefined): boolean {
  const vault = get_vault_from_memory();

  return (
    vault?.identity_key === owner ||
    (owner !== undefined && (vault?.previous_keys ?? []).includes(owner))
  );
}

export async function claim_lane_nonce(
  sender_email: string,
  conversation_id: string,
  snonce: string,
  message_id: string,
  sent_at: number,
): Promise<LaneFreshness> {
  const sender = sender_email.trim().toLowerCase();

  if (!sender || !conversation_id || !snonce || !message_id) {
    return "unknown";
  }

  const owner = get_vault_from_memory()?.identity_key;

  try {
    await restore_lane_replay();

    const slot = await open_contact(sender);

    if (!slot) return "unknown";

    const key = await lane_replay_key(conversation_id, snonce);
    const message = await lane_replay_message(message_id);

    return await with_contact_lock(slot, async () => {
      const read = settled(
        await read_contact_entry<unknown>(
          LANE_SEEN_PREFIX,
          slot,
          () => true,
          merge_lane_replay,
        ),
      );

      if (read === "unreadable") return "unknown";

      if (!vault_still_belongs_to(owner)) {
        throw new RatchetSessionOwnerError();
      }

      const account = vault_lane_replay(sender);
      const claim = claim_lane_replay(
        merge_lane_replay(read, account),
        key,
        message,
        sent_at,
      );

      if (
        (claim.changed || claim.freshness === "unknown") &&
        lane_replay_other_owner(key, message, sender)
      ) {
        return "replayed";
      }

      const missing = lane_replay_missing_from(account, claim.record);

      await write_contact_entry(LANE_SEEN_PREFIX, slot, claim.record);

      if (get_vault_from_memory()?.identity_key === owner) {
        if (claim.changed) {
          queue_lane_replay(sender, claim.record);
        } else if (missing.length > 0) {
          queue_lane_replay(sender, { f: claim.record.f, e: missing });
        }
      }

      return claim.freshness;
    });
  } catch (error) {
    if (error instanceof RatchetSessionOwnerError) throw error;

    return "unknown";
  }
}
