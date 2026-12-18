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
import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes, randomBytes } from "@noble/hashes/utils.js";

import { array_to_base64, canonical_base64_to_array } from "./base64";
import {
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  normalize_lane_replay,
} from "./lane_replay";

export const BOOTSTRAP_SEEN_ENTRIES = 4096;
export const BOOTSTRAP_SEEN_VERSION = 2;

const UNKEYED_VERSION = 1;
const TAG_BYTES = 2;
const KEY_BYTES = 7;
const MESSAGE_BYTES = 7;
const ENTRY_BYTES = TAG_BYTES + KEY_BYTES + MESSAGE_BYTES;
const LOST_BYTES = (1 << (TAG_BYTES * 8)) / 8;
const SECRET_BYTES = 32;
const PREKEY_ID_BYTES = 8;
const CUT_BYTES = TAG_BYTES + PREKEY_ID_BYTES;
const MAX_CUT_RECORDS = 512;
const MAX_CUTS_PER_TAG = 4;
const MAX_OLDER_GENERATIONS = 3;

export interface BootstrapSeenMap {
  v: number;
  s: string;
  e: string;
  u?: string;
  d?: string;
  c?: string;
  g?: number;
  n?: number;
  p?: number;
  o?: BootstrapSeenStoredGeneration[];
}

export interface BootstrapSeenStoredGeneration {
  s: string;
  e: string;
  n: number;
  p?: number;
}

export interface BootstrapSeenSecret {
  secret: string;
  generation: number;
}

interface SeenGeneration {
  secret: Uint8Array;
  entries: Uint8Array[];
  generation: number;
  provisional: boolean;
}

export interface BootstrapSeenItem {
  tag: number;
  key: Uint8Array;
  message: Uint8Array;
}

export interface BootstrapSeenState {
  secret: Uint8Array | null;
  generation: number;
  provisional: boolean;
  entries: Uint8Array[];
  older: SeenGeneration[];
  unkeyed: Uint8Array[];
  lost: Uint8Array | null;
  cuts: Map<number, string[]>;
  global: boolean;
  missing: boolean;
}

export interface BootstrapSeenPrekeys {
  current?: string;
  history: string[];
  opened?: string;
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

export function bootstrap_seen_prekey_id(
  public_key: string | undefined,
): string | null {
  const bytes = public_key ? decode(public_key) : null;

  return bytes && bytes.length > 0
    ? bytesToHex(sha256(bytes).slice(0, PREKEY_ID_BYTES))
    : null;
}

export function bootstrap_seen_prekey_history(vault: {
  ratchet_signed_prekey_public?: string;
  ratchet_previous_keys?: { ratchet_signed_prekey_public?: string }[];
}): string[] {
  return [
    vault.ratchet_signed_prekey_public,
    ...(vault.ratchet_previous_keys ?? []).map(
      (keys) => keys.ratchet_signed_prekey_public,
    ),
  ].filter((key): key is string => Boolean(key));
}

function digest_bytes(value: string, length: number): Uint8Array | null {
  const bytes = decode(value);

  return bytes && bytes.length >= length ? bytes : null;
}

function digest_prefix(value: string, length: number): Uint8Array | null {
  return digest_bytes(value, length)?.slice(0, length) ?? null;
}

function keyed_message(secret: Uint8Array, message: Uint8Array): Uint8Array {
  return hmac(sha256, secret, message).slice(0, MESSAGE_BYTES);
}

export function pack_bootstrap_seen_entry(
  sender_email: string,
  key: string,
  message: string,
): BootstrapSeenItem | null {
  const key_part = digest_prefix(key, KEY_BYTES);
  const message_part = digest_bytes(message, MESSAGE_BYTES);

  if (!key_part || !message_part) return null;

  return {
    tag: bootstrap_seen_tag(sender_email),
    key: key_part,
    message: message_part,
  };
}

function key_item(secret: Uint8Array, item: BootstrapSeenItem): Uint8Array {
  const entry = new Uint8Array(ENTRY_BYTES);

  entry[0] = item.tag >>> 8;
  entry[1] = item.tag & 0xff;
  entry.set(item.key, TAG_BYTES);
  entry.set(keyed_message(secret, item.message), TAG_BYTES + KEY_BYTES);

  return entry;
}

function entry_tag(entry: Uint8Array): number {
  return (entry[0] << 8) | entry[1];
}

function matches(entry: Uint8Array, offset: number, part: Uint8Array): boolean {
  return part.every((byte, index) => entry[offset + index] === byte);
}

function is_lost(lost: Uint8Array | null, tag: number): boolean {
  return Boolean(lost && lost[tag >>> 3] & (1 << (tag & 7)));
}

function split(packed: Uint8Array | null, size: number): Uint8Array[] | null {
  if (!packed || packed.length % size !== 0) return null;

  const parts: Uint8Array[] = [];

  for (let offset = 0; offset < packed.length; offset += size) {
    parts.push(packed.slice(offset, offset + size));
  }

  return parts;
}

function join_bytes(parts: Uint8Array[]): string {
  const packed = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;

  for (const part of parts) {
    packed.set(part, offset);
    offset += part.length;
  }

  return packed.length ? array_to_base64(packed) : "";
}

function read_cuts(stored: unknown): Map<number, string[]> | null {
  const records = split(decode(stored), CUT_BYTES);

  if (!records) return null;

  const cuts = new Map<number, string[]>();

  for (const record of records) {
    const tag = entry_tag(record);
    const id = bytesToHex(record.slice(TAG_BYTES));
    const ids = cuts.get(tag) ?? [];

    if (!ids.includes(id)) cuts.set(tag, [...ids, id]);
  }

  return cuts;
}

function empty_state(missing: boolean, global: boolean): BootstrapSeenState {
  return {
    secret: null,
    generation: 0,
    provisional: false,
    entries: [],
    older: [],
    unkeyed: [],
    lost: null,
    cuts: new Map(),
    global,
    missing,
  };
}

function read_generation_number(value: unknown): number | null {
  if (value === undefined) return 0;

  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : null;
}

function read_provisional(value: unknown): boolean | null {
  if (value === undefined) return false;

  return value === 1 ? true : null;
}

function read_older(stored: unknown): SeenGeneration[] | null {
  if (stored === undefined) return [];
  if (!Array.isArray(stored)) return null;

  const older: SeenGeneration[] = [];

  for (const item of stored) {
    const record = as_record(item);
    const secret = record ? decode(record.s) : null;
    const entries = record ? split(decode(record.e), ENTRY_BYTES) : null;
    const generation = record ? read_generation_number(record.n) : null;
    const provisional = record ? read_provisional(record.p) : null;

    if (
      secret?.length !== SECRET_BYTES ||
      !entries ||
      generation === null ||
      provisional === null
    ) {
      return null;
    }

    older.push({ secret, entries, generation, provisional });
  }

  return older;
}

export function read_bootstrap_seen(stored: unknown): BootstrapSeenState {
  if (stored === undefined || stored === null) return empty_state(true, false);

  const record = as_record(stored);
  const keyed_format = record?.v === BOOTSTRAP_SEEN_VERSION;

  if (!record || (!keyed_format && record.v !== UNKEYED_VERSION)) {
    return empty_state(false, true);
  }

  const secret = keyed_format ? decode(record.s) : null;
  const secret_ok = secret?.length === SECRET_BYTES;
  const entries = split(decode(record.e), ENTRY_BYTES);
  const unkeyed =
    keyed_format && record.u !== undefined
      ? split(decode(record.u), ENTRY_BYTES)
      : [];
  const cuts =
    keyed_format && record.c !== undefined ? read_cuts(record.c) : new Map();
  const lost = record.d === undefined ? null : decode(record.d);
  const generation = keyed_format ? read_generation_number(record.n) : 0;
  const provisional = keyed_format ? read_provisional(record.p) : false;
  const older = keyed_format ? read_older(record.o) : [];
  const intact =
    entries !== null &&
    generation !== null &&
    provisional !== null &&
    older !== null &&
    unkeyed !== null &&
    cuts !== null &&
    (!keyed_format || secret_ok) &&
    (record.d === undefined || lost?.length === LOST_BYTES);

  return {
    secret: secret_ok ? secret : null,
    generation: generation ?? 0,
    provisional: secret_ok && provisional === true,
    entries: secret_ok ? (entries ?? []) : [],
    older: older ?? [],
    unkeyed: [...(unkeyed ?? []), ...(secret_ok ? [] : (entries ?? []))],
    lost: lost?.length === LOST_BYTES ? lost : null,
    cuts: cuts ?? new Map(),
    global: record.g === 1 || !intact,
    missing: false,
  };
}

function write_cuts(state: BootstrapSeenState): string {
  const groups: Uint8Array[][] = [];

  for (const [tag, ids] of state.cuts) {
    if (!is_lost(state.lost, tag)) continue;

    groups.push(
      ids.map((id) => {
        const record = new Uint8Array(CUT_BYTES);

        record[0] = tag >>> 8;
        record[1] = tag & 0xff;
        record.set(hexToBytes(id), TAG_BYTES);

        return record;
      }),
    );
  }

  const kept: Uint8Array[][] = [];
  let total = 0;

  for (const group of groups.reverse()) {
    if (total + group.length > MAX_CUT_RECORDS) break;

    kept.unshift(group);
    total += group.length;
  }

  return join_bytes(kept.flat());
}

export function write_bootstrap_seen(
  state: BootstrapSeenState,
): BootstrapSeenMap {
  const secret = state.secret ?? randomBytes(SECRET_BYTES);
  const cuts = state.global ? "" : write_cuts(state);

  return {
    v: BOOTSTRAP_SEEN_VERSION,
    s: array_to_base64(secret),
    e: join_bytes(state.entries),
    ...(state.generation > 0 ? { n: state.generation } : {}),
    ...(state.provisional || !state.secret ? { p: 1 } : {}),
    ...(state.older.length
      ? {
          o: state.older.map((older) => ({
            s: array_to_base64(older.secret),
            e: join_bytes(older.entries),
            n: older.generation,
            ...(older.provisional ? { p: 1 } : {}),
          })),
        }
      : {}),
    ...(state.unkeyed.length ? { u: join_bytes(state.unkeyed) } : {}),
    ...(state.lost?.some((byte) => byte !== 0)
      ? { d: array_to_base64(state.lost) }
      : {}),
    ...(cuts ? { c: cuts } : {}),
    ...(state.global ? { g: 1 } : {}),
  };
}

function newest_cuts(ids: string[], current: string): string[] | null {
  const unique = [...new Set(ids)];

  if (unique.includes(current)) return [current];

  return unique.length <= MAX_CUTS_PER_TAG ? unique : null;
}

function mark_lost(
  state: BootstrapSeenState,
  tags: number[],
  generation: string | null,
): Pick<BootstrapSeenState, "lost" | "cuts"> {
  if (!tags.length) return { lost: state.lost, cuts: state.cuts };

  const lost = state.lost ? state.lost.slice() : new Uint8Array(LOST_BYTES);
  const cuts = new Map(state.cuts);

  for (const tag of new Set(tags)) {
    const prior = is_lost(lost, tag) ? cuts.get(tag) : [];

    cuts.delete(tag);
    lost[tag >>> 3] |= 1 << (tag & 7);

    const next =
      generation && prior ? newest_cuts([...prior, generation], generation) : null;

    if (next) cuts.set(tag, next);
  }

  return { lost, cuts };
}

function union_lost(
  left: Uint8Array | null,
  right: Uint8Array | null,
): Uint8Array | null {
  if (!left || !right) return left ?? right;

  return left.map((byte, index) => byte | right[index]);
}

function join_cuts(
  left: BootstrapSeenState,
  right: BootstrapSeenState,
): Map<number, string[]> {
  const cuts = new Map<number, string[]>();

  for (const tag of new Set([...left.cuts.keys(), ...right.cuts.keys()])) {
    const sides = [left, right].filter((side) => is_lost(side.lost, tag));

    if (sides.some((side) => !side.cuts.has(tag))) continue;

    const ids = [...new Set(sides.flatMap((side) => side.cuts.get(tag)!))];

    if (ids.length && ids.length <= MAX_CUTS_PER_TAG) cuts.set(tag, ids);
  }

  return cuts;
}

function unique_entries(entries: Uint8Array[]): Uint8Array[] {
  const seen = new Set<string>();

  return entries.filter((entry) => {
    const text = String.fromCharCode(...entry);

    if (seen.has(text)) return false;

    seen.add(text);

    return true;
  });
}

function compare_bytes(left: Uint8Array, right: Uint8Array): number {
  for (let index = 0; index < Math.min(left.length, right.length); index++) {
    if (left[index] !== right[index]) return left[index] - right[index];
  }

  return left.length - right.length;
}

function ranks_above(left: SeenGeneration, right: SeenGeneration): number {
  if (left.generation !== right.generation) {
    return right.generation - left.generation;
  }

  if (left.provisional !== right.provisional) return left.provisional ? 1 : -1;

  return compare_bytes(right.secret, left.secret);
}

function generations_of(state: BootstrapSeenState): SeenGeneration[] {
  return [
    ...(state.secret
      ? [
          {
            secret: state.secret,
            entries: state.entries,
            generation: state.generation,
            provisional: state.provisional,
          },
        ]
      : []),
    ...state.older,
  ];
}

function join_generations(list: SeenGeneration[]): SeenGeneration[] {
  const groups = new Map<string, SeenGeneration>();

  for (const item of list) {
    const id = bytesToHex(item.secret);
    const known = groups.get(id);

    groups.set(
      id,
      known
        ? {
            secret: known.secret,
            entries: unique_entries([...known.entries, ...item.entries]),
            generation: Math.max(known.generation, item.generation),
            provisional: known.provisional && item.provisional,
          }
        : { ...item, entries: unique_entries(item.entries) },
    );
  }

  return [...groups.values()].sort(ranks_above);
}

function join_seen(
  left: BootstrapSeenState,
  right: BootstrapSeenState,
): BootstrapSeenState {
  const [current, ...rest] = join_generations([
    ...generations_of(left),
    ...generations_of(right),
  ]);
  const overflow = rest
    .slice(MAX_OLDER_GENERATIONS)
    .flatMap((older) => older.entries.map(entry_tag));
  const joined: BootstrapSeenState = {
    secret: current?.secret ?? null,
    generation:
      current?.generation ?? Math.max(left.generation, right.generation),
    provisional: current?.provisional ?? false,
    entries: current?.entries ?? [],
    older: rest.slice(0, MAX_OLDER_GENERATIONS),
    unkeyed: unique_entries([...left.unkeyed, ...right.unkeyed]),
    lost: union_lost(left.lost, right.lost),
    cuts: join_cuts(left, right),
    global: left.global || right.global,
    missing: left.missing && right.missing,
  };

  return overflow.length
    ? { ...joined, ...mark_lost(joined, overflow, null) }
    : joined;
}

function seen_size(state: BootstrapSeenState): number {
  return (
    state.entries.length +
    state.unkeyed.length +
    state.older.reduce((sum, older) => sum + older.entries.length, 0)
  );
}

function bound_seen(
  state: BootstrapSeenState,
  limit: number,
  generation: string | null,
): BootstrapSeenState {
  let cut = seen_size(state) - Math.max(limit, 0);

  if (cut <= 0) return state;

  const removed: Uint8Array[] = [];
  const take = (entries: Uint8Array[]): Uint8Array[] => {
    const count = Math.min(cut, entries.length);

    removed.push(...entries.slice(0, count));
    cut -= count;

    return entries.slice(count);
  };
  const older = [...state.older]
    .reverse()
    .map((item) => ({ ...item, entries: take(item.entries) }))
    .reverse()
    .filter((item) => item.entries.length > 0);
  const unkeyed = take(state.unkeyed);
  const entries = take(state.entries);

  return {
    ...state,
    older,
    unkeyed,
    entries,
    ...mark_lost(state, removed.map(entry_tag), generation),
  };
}

export function merge_bootstrap_seen_maps(
  primary: unknown,
  secondary: unknown,
): BootstrapSeenMap {
  return write_bootstrap_seen(
    join_seen(read_bootstrap_seen(primary), read_bootstrap_seen(secondary)),
  );
}

export function bootstrap_seen_keyed(stored: unknown): boolean {
  return read_bootstrap_seen(stored).secret !== null;
}

export function bootstrap_seen_provisional(stored: unknown): boolean {
  const state = read_bootstrap_seen(stored);

  return state.secret !== null && state.provisional;
}

export function bootstrap_seen_secret(
  stored: unknown,
): BootstrapSeenSecret | null {
  const state = read_bootstrap_seen(stored);

  return state.secret
    ? { secret: array_to_base64(state.secret), generation: state.generation }
    : null;
}

function remembered_generation(
  state: BootstrapSeenState,
  fallback: BootstrapSeenSecret | null | undefined,
): SeenGeneration | null {
  const secret = fallback ? decode(fallback.secret) : null;
  const generation = fallback
    ? read_generation_number(fallback.generation)
    : null;

  if (secret?.length !== SECRET_BYTES || generation === null) return null;

  const remembered = { secret, entries: [], generation, provisional: true };

  return state.older.every((older) => ranks_above(remembered, older) < 0)
    ? remembered
    : null;
}

function writing_generation(
  state: BootstrapSeenState,
  fallback: BootstrapSeenSecret | null | undefined,
): { secret: Uint8Array; generation: number; provisional: boolean } {
  if (state.secret) {
    return {
      secret: state.secret,
      generation: state.generation,
      provisional: false,
    };
  }

  return (
    remembered_generation(state, fallback) ?? {
      secret: randomBytes(SECRET_BYTES),
      generation: Math.max(
        state.generation,
        ...state.older.map((older) => older.generation + 1),
      ),
      provisional: true,
    }
  );
}

export function add_bootstrap_seen(
  stored: unknown,
  items: BootstrapSeenItem[],
  lost_tags: number[] = [],
  fallback?: BootstrapSeenSecret | null,
): BootstrapSeenMap {
  const state = read_bootstrap_seen(stored);
  const { secret, generation, provisional } = writing_generation(
    state,
    fallback,
  );
  const joined = join_seen(
    { ...state, secret, generation, provisional },
    {
      ...empty_state(false, false),
      secret,
      generation,
      provisional,
      entries: items.map((item) => key_item(secret, item)),
    },
  );

  return write_bootstrap_seen({
    ...joined,
    ...mark_lost(joined, lost_tags, null),
  });
}

export function shrink_bootstrap_seen(
  stored: unknown,
  limit: number,
  generation?: string,
): BootstrapSeenMap {
  const state = read_bootstrap_seen(stored);

  if (limit <= 0) {
    return write_bootstrap_seen({
      ...empty_state(false, true),
      secret: state.secret,
      generation: state.generation,
      provisional: state.provisional,
    });
  }

  return write_bootstrap_seen(
    bound_seen(state, limit, bootstrap_seen_prekey_id(generation)),
  );
}

export function bootstrap_seen_count(stored: unknown): number {
  return seen_size(read_bootstrap_seen(stored));
}

function cut_passes(
  ids: string[] | undefined,
  prekeys: BootstrapSeenPrekeys | undefined,
): boolean {
  if (!ids?.length || !prekeys?.opened) return false;

  const history = new Set(
    prekeys.history
      .map(bootstrap_seen_prekey_id)
      .filter((id): id is string => id !== null),
  );
  const current = bootstrap_seen_prekey_id(prekeys.current);
  const opened = bootstrap_seen_prekey_id(prekeys.opened);

  if (!opened || !history.has(opened) || ids.includes(opened)) return false;

  return ids.every(
    (id) =>
      !history.has(id) ||
      (current !== null && opened === current && id !== current),
  );
}

function key_matches(
  generation: SeenGeneration,
  key_part: Uint8Array | null,
  message_part: Uint8Array | null,
): "none" | "same" | "different" {
  const matched = key_part
    ? generation.entries.filter((entry) => matches(entry, TAG_BYTES, key_part))
    : [];

  if (!matched.length) return "none";

  const mac = message_part
    ? keyed_message(generation.secret, message_part)
    : null;

  return mac &&
    matched.every((entry) => matches(entry, TAG_BYTES + KEY_BYTES, mac))
    ? "same"
    : "different";
}

export function bootstrap_seen_view(
  stored: unknown,
  sender_email: string,
  key: string,
  message: string,
  prekeys?: BootstrapSeenPrekeys,
): BootstrapSeenView {
  const state = read_bootstrap_seen(stored);
  const tag = bootstrap_seen_tag(sender_email);
  const key_part = digest_prefix(key, KEY_BYTES);
  const message_part = digest_bytes(message, MESSAGE_BYTES);
  const complete =
    key_part !== null &&
    !state.global &&
    !state.missing &&
    (!is_lost(state.lost, tag) || cut_passes(state.cuts.get(tag), prekeys));
  const current = state.secret
    ? key_matches(
        {
          secret: state.secret,
          entries: state.entries,
          generation: 0,
          provisional: false,
        },
        key_part,
        message_part,
      )
    : "none";
  const older = state.older.map((item) =>
    key_matches(item, key_part, message_part),
  );
  const unkeyed = key_part
    ? state.unkeyed.filter((entry) => matches(entry, TAG_BYTES, key_part))
    : [];
  const plain = message_part?.slice(0, MESSAGE_BYTES) ?? null;
  const unkeyed_plain =
    unkeyed.length > 0 &&
    plain !== null &&
    unkeyed.every((entry) => matches(entry, TAG_BYTES + KEY_BYTES, plain));
  const keyed_same = current === "same" || older.includes("same");

  if (
    current === "different" ||
    older.includes("different") ||
    (keyed_same && unkeyed.length > 0 && !unkeyed_plain)
  ) {
    return { prior: "replayed", complete: complete && !unkeyed.length };
  }

  if (current === "same" && !unkeyed.length) {
    return { prior: "same_message", complete };
  }

  if (keyed_same) {
    return { prior: "same_message", complete: false };
  }

  return { prior: "absent", complete: complete && !unkeyed.length };
}

export function fold_legacy_bootstrap_replay(
  seen: unknown,
  legacy: unknown,
): BootstrapSeenMap {
  const map = as_record(legacy) ?? {};
  const current = read_bootstrap_seen(seen);
  const secret = current.secret ?? randomBytes(SECRET_BYTES);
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

      if (packed) dated.push([entry.t, key_item(secret, packed)]);
      else lost_tags.push(bootstrap_seen_tag(sender));
    }
  }

  dated.sort((left, right) => left[0] - right[0]);

  const provisional = current.secret === null || current.provisional;
  const folded = {
    ...empty_state(false, global),
    secret,
    provisional,
    entries: dated.map(([, entry]) => entry),
  };

  return write_bootstrap_seen(
    join_seen(
      { ...folded, ...mark_lost(folded, lost_tags, null) },
      { ...current, secret, provisional, missing: false },
    ),
  );
}
