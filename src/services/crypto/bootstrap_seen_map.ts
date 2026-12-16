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
import { array_to_base64, canonical_base64_to_array } from "./base64";
import {
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  normalize_lane_replay,
} from "./lane_replay";

export const BOOTSTRAP_SEEN_ENTRIES = 4096;
export const BOOTSTRAP_SEEN_VERSION = 1;

const TAG_BYTES = 2;
const KEY_BYTES = 7;
const MESSAGE_BYTES = 7;
const ENTRY_BYTES = TAG_BYTES + KEY_BYTES + MESSAGE_BYTES;
const LOST_BYTES = (1 << (TAG_BYTES * 8)) / 8;

export interface BootstrapSeenMap {
  v: number;
  e: string;
  d?: string;
  g?: number;
}

export interface BootstrapSeenState {
  entries: Uint8Array[];
  lost: Uint8Array | null;
  global: boolean;
}

export type BootstrapSeenPrior = "absent" | "same_message" | "replayed";

export interface BootstrapSeenView {
  prior: BootstrapSeenPrior;
  complete: boolean;
}

function as_record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function decode(value: unknown): Uint8Array | null {
  if (value === "") return new Uint8Array(0);
  if (typeof value !== "string") return null;

  return canonical_base64_to_array(value);
}

export function bootstrap_seen_tag(sender_email: string): number {
  let hash = 0x811c9dc5;

  for (const byte of new TextEncoder().encode(
    sender_email.trim().toLowerCase(),
  )) {
    hash = Math.imul(hash ^ byte, 0x01000193) >>> 0;
  }

  return (hash ^ (hash >>> 16)) & 0xffff;
}

function digest_prefix(value: string, length: number): Uint8Array | null {
  const bytes = decode(value);

  return bytes && bytes.length >= length ? bytes.slice(0, length) : null;
}

export function pack_bootstrap_seen_entry(
  sender_email: string,
  key: string,
  message: string,
): Uint8Array | null {
  const key_part = digest_prefix(key, KEY_BYTES);
  const message_part = digest_prefix(message, MESSAGE_BYTES);

  if (!key_part || !message_part) return null;

  const tag = bootstrap_seen_tag(sender_email);
  const entry = new Uint8Array(ENTRY_BYTES);

  entry[0] = tag >>> 8;
  entry[1] = tag & 0xff;
  entry.set(key_part, TAG_BYTES);
  entry.set(message_part, TAG_BYTES + KEY_BYTES);

  return entry;
}

function entry_key(entry: Uint8Array): string {
  return String.fromCharCode(...entry.subarray(TAG_BYTES, TAG_BYTES + KEY_BYTES));
}

function matches(entry: Uint8Array, offset: number, part: Uint8Array): boolean {
  return part.every((byte, index) => entry[offset + index] === byte);
}

export function read_bootstrap_seen(stored: unknown): BootstrapSeenState {
  const record = as_record(stored);

  if (!record) return { entries: [], lost: null, global: false };

  const packed = decode(record.e);
  const lost = record.d === undefined ? null : decode(record.d);
  const entries: Uint8Array[] = [];
  const intact =
    record.v === BOOTSTRAP_SEEN_VERSION &&
    packed !== null &&
    packed.length % ENTRY_BYTES === 0 &&
    (record.d === undefined || lost?.length === LOST_BYTES);

  if (packed && packed.length % ENTRY_BYTES === 0) {
    for (let offset = 0; offset < packed.length; offset += ENTRY_BYTES) {
      entries.push(packed.slice(offset, offset + ENTRY_BYTES));
    }
  }

  return {
    entries,
    lost: lost?.length === LOST_BYTES ? lost : null,
    global: record.g === 1 || !intact,
  };
}

export function write_bootstrap_seen(
  state: BootstrapSeenState,
): BootstrapSeenMap {
  const packed = new Uint8Array(state.entries.length * ENTRY_BYTES);

  state.entries.forEach((entry, index) =>
    packed.set(entry, index * ENTRY_BYTES),
  );

  return {
    v: BOOTSTRAP_SEEN_VERSION,
    e: packed.length ? array_to_base64(packed) : "",
    ...(state.lost?.some((byte) => byte !== 0)
      ? { d: array_to_base64(state.lost) }
      : {}),
    ...(state.global ? { g: 1 } : {}),
  };
}

function mark_lost(
  lost: Uint8Array | null,
  tags: number[],
): Uint8Array | null {
  if (!tags.length) return lost;

  const next = lost ? lost.slice() : new Uint8Array(LOST_BYTES);

  for (const tag of tags) next[tag >>> 3] |= 1 << (tag & 7);

  return next;
}

function entry_tag(entry: Uint8Array): number {
  return (entry[0] << 8) | entry[1];
}

function union_lost(
  left: Uint8Array | null,
  right: Uint8Array | null,
): Uint8Array | null {
  if (!left || !right) return left ?? right;

  return left.map((byte, index) => byte | right[index]);
}

function bound_seen(
  state: BootstrapSeenState,
  limit: number,
): BootstrapSeenState {
  const cut = state.entries.length - Math.max(limit, 0);

  if (cut <= 0) return state;

  return {
    entries: state.entries.slice(cut),
    lost: mark_lost(state.lost, state.entries.slice(0, cut).map(entry_tag)),
    global: state.global,
  };
}

function join_seen(
  left: BootstrapSeenState,
  right: BootstrapSeenState,
  limit: number,
): BootstrapSeenState {
  const keys = new Set<string>();
  const entries: Uint8Array[] = [];

  for (const entry of [...left.entries, ...right.entries]) {
    const key = entry_key(entry);

    if (keys.has(key)) continue;

    keys.add(key);
    entries.push(entry);
  }

  return bound_seen(
    {
      entries,
      lost: union_lost(left.lost, right.lost),
      global: left.global || right.global,
    },
    limit,
  );
}

export function merge_bootstrap_seen_maps(
  primary: unknown,
  secondary: unknown,
  limit = BOOTSTRAP_SEEN_ENTRIES,
): BootstrapSeenMap {
  return write_bootstrap_seen(
    join_seen(read_bootstrap_seen(primary), read_bootstrap_seen(secondary), limit),
  );
}

export function add_bootstrap_seen(
  stored: unknown,
  entries: Uint8Array[],
): BootstrapSeenMap {
  return write_bootstrap_seen(
    join_seen(
      read_bootstrap_seen(stored),
      { entries, lost: null, global: false },
      BOOTSTRAP_SEEN_ENTRIES,
    ),
  );
}

export function shrink_bootstrap_seen(
  stored: unknown,
  limit: number,
): BootstrapSeenMap {
  const bounded = bound_seen(read_bootstrap_seen(stored), limit);

  return write_bootstrap_seen(
    limit > 0 ? bounded : { entries: [], lost: null, global: true },
  );
}

export function bootstrap_seen_count(stored: unknown): number {
  return read_bootstrap_seen(stored).entries.length;
}

export function bootstrap_seen_view(
  stored: unknown,
  sender_email: string,
  key: string,
  message: string,
): BootstrapSeenView {
  const state = read_bootstrap_seen(stored);
  const tag = bootstrap_seen_tag(sender_email);
  const key_part = digest_prefix(key, KEY_BYTES);
  const message_part = digest_prefix(message, MESSAGE_BYTES);
  const prior = key_part
    ? state.entries.find((entry) => matches(entry, TAG_BYTES, key_part))
    : undefined;

  return {
    prior: !prior
      ? "absent"
      : message_part && matches(prior, TAG_BYTES + KEY_BYTES, message_part)
        ? "same_message"
        : "replayed",
    complete:
      key_part !== null &&
      !state.global &&
      !(state.lost && state.lost[tag >>> 3] & (1 << (tag & 7))),
  };
}

export function fold_legacy_bootstrap_replay(
  seen: unknown,
  legacy: unknown,
): BootstrapSeenMap {
  const map = as_record(legacy) ?? {};
  const dated: [number, Uint8Array][] = [];
  const lost_tags: number[] = [];
  let global = false;

  for (const [sender, stored] of Object.entries(map)) {
    const record = normalize_lane_replay(stored);
    const filtered = Boolean(as_record(stored)?.x || as_record(stored)?.y);

    if (sender === LANE_REPLAY_GLOBAL_FLOOR_KEY) {
      global ||= record.f > 0 || filtered;
      continue;
    }

    if (record.f > 0 || filtered) lost_tags.push(bootstrap_seen_tag(sender));

    for (const entry of record.e) {
      const packed = pack_bootstrap_seen_entry(sender, entry.k, entry.m);

      if (packed) dated.push([entry.t, packed]);
      else lost_tags.push(bootstrap_seen_tag(sender));
    }
  }

  dated.sort((left, right) => left[0] - right[0]);

  return write_bootstrap_seen(
    join_seen(
      {
        entries: dated.map(([, entry]) => entry),
        lost: mark_lost(null, lost_tags),
        global,
      },
      read_bootstrap_seen(seen),
      BOOTSTRAP_SEEN_ENTRIES,
    ),
  );
}
