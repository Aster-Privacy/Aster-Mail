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

import {
  read_contact_entry,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import {
  confirm_compared_key_in_lock,
  key_with_fingerprint,
} from "./first_contact_comparison";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  first_contact_standing,
  lookup_identity_pin_record,
  read_sender_history,
} from "./ratchet_identity_pin";
import { is_settled, settled_value } from "./ratchet_pin_records";
import { SENDER_HISTORY_SOURCE_PREFIX } from "./storage_key_names";

export type SenderHistorySource = "owner_pin" | "verified";

type StoredSources = Record<string, SenderHistorySource>;

const MAX_TAGGED_KEYS = 24;

function stored_sources(value: unknown): StoredSources {
  const sources: StoredSources = {};

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return sources;
  }

  for (const [fingerprint, source] of Object.entries(value)) {
    if (source === "owner_pin" || source === "verified") {
      sources[fingerprint] = source;
    }
  }

  return sources;
}

function merge_sources(left: unknown, right: unknown): StoredSources {
  const merged = stored_sources(right);

  for (const [fingerprint, source] of Object.entries(stored_sources(left))) {
    if (merged[fingerprint] !== "verified") merged[fingerprint] = source;
  }

  return merged;
}

async function read_sources(slot: ContactSlot): Promise<StoredSources | null> {
  const read = await read_contact_entry<unknown>(
    SENDER_HISTORY_SOURCE_PREFIX,
    slot,
    () => true,
    merge_sources,
  );

  if (read.state === "absent") return {};

  return read.state === "found" ? stored_sources(read.value) : null;
}

function key_fingerprint(identity_key: string): Promise<string> {
  return compute_hash(base64_to_array(identity_key));
}

async function tag_in_lock(
  slot: ContactSlot,
  fingerprints: string[],
  source: SenderHistorySource,
): Promise<void> {
  const current = await read_sources(slot);

  if (current === null) return;

  const pending = fingerprints.filter(
    (fingerprint) =>
      current[fingerprint] !== "verified" && current[fingerprint] !== source,
  );

  if (pending.length === 0) return;

  const next = { ...current };

  for (const fingerprint of pending) {
    delete next[fingerprint];
    next[fingerprint] = source;
  }

  await write_contact_entry(
    SENDER_HISTORY_SOURCE_PREFIX,
    slot,
    Object.fromEntries(Object.entries(next).slice(-MAX_TAGGED_KEYS)),
  );
}

export async function note_owner_pinned_key(
  slot: ContactSlot,
  identity_key: string,
): Promise<void> {
  try {
    const fingerprint = await key_fingerprint(identity_key);

    await with_contact_lock(slot, () =>
      tag_in_lock(slot, [fingerprint], "owner_pin"),
    );
  } catch {
    return;
  }
}

export async function note_hand_verified_pin_in_lock(
  address: string,
  slot: ContactSlot,
  checked_fingerprint: string | null,
): Promise<void> {
  const pinned = await lookup_identity_pin_record(address);
  const history = await read_sender_history(slot);

  if (pinned === "unreadable" || !is_settled(history)) {
    throw new Error("sender records are not settled");
  }
  if (!checked_fingerprint) return;

  const keys = settled_value(history) ?? [];
  const covered = pinned
    ? !pinned.rotated && pinned.fingerprint === checked_fingerprint
    : new Set(keys).size === 1;

  if (!covered) return;

  const identity_key = await key_with_fingerprint(keys, checked_fingerprint);

  if (!identity_key) return;
  if ((await read_sources(slot)) === null) {
    throw new Error("sender history source is not settled");
  }

  const undo_confirmation = await confirm_compared_key_in_lock(
    slot,
    identity_key,
  );

  try {
    await tag_in_lock(slot, [checked_fingerprint], "verified");
  } catch (error) {
    await undo_confirmation();
    throw error;
  }
}

async function is_vouched_history_key(
  address: string,
  slot: ContactSlot,
  identity_key: string,
): Promise<boolean> {
  const history = await read_sender_history(slot);

  if (history.state !== "found" || !history.value.includes(identity_key)) {
    return false;
  }

  const fingerprint = await key_fingerprint(identity_key);
  const sources = await read_sources(slot);

  if (sources?.[fingerprint]) return true;

  const pinned = await lookup_identity_pin_record(address);

  if (
    pinned &&
    pinned !== "unreadable" &&
    !pinned.rotated &&
    pinned.fingerprint === fingerprint
  ) {
    return true;
  }

  return (await first_contact_standing(address, identity_key)) === "confirmed";
}

export async function is_admitted_history_key(
  address: string,
  slot: ContactSlot,
  identity_key: string,
): Promise<boolean> {
  return is_vouched_history_key(address, slot, identity_key).catch(() => false);
}
