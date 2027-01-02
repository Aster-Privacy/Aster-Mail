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
import { base64_to_array } from "./base64";

export const DELIVERY_LOG_LOCAL_LIMIT = 4096;
export const DELIVERY_LOG_VAULT_LIMIT = 1792;
export const DELIVERY_LOG_SENDER_FLOOR = 8;
export const DELIVERY_LOG_UNATTRIBUTED = "AAAAAAAA";

const KEY_LENGTH = 22;
const TAG_LENGTH = 8;
const TIME_LENGTH = 6;
const ENTRY_LENGTH = KEY_LENGTH * 2 + TAG_LENGTH + TIME_LENGTH;
export const DELIVERY_LOG_VAULT_BYTES =
  DELIVERY_LOG_VAULT_LIMIT * (ENTRY_LENGTH + 3) + 2;
const ENTRY_SHAPE = /^[A-Za-z0-9+/]+$/;
const DIGITS =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz+/";
const MAX_TIME = 64 ** TIME_LENGTH - 1;
const MAX_NUMBER = 0xffffffff;
const NONCE_BYTES = 12;
const COORDINATE_BYTES = 32;
const POINT_BYTES = 1 + 2 * COORDINATE_BYTES;
const POINT_PREFIX = 4;

export interface DeliveryEntry {
  k: string;
  m: string;
  s: string;
  t: number;
}

function to_base64(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) binary += String.fromCharCode(byte);

  return btoa(binary).replace(/=+$/, "");
}

async function digest(parts: Uint8Array[], length: number): Promise<string> {
  const total = parts.reduce((sum, part) => sum + 4 + part.length, 0);
  const framed = new Uint8Array(total);
  const view = new DataView(framed.buffer);
  let offset = 0;

  for (const part of parts) {
    view.setUint32(offset, part.length);
    framed.set(part, offset + 4);
    offset += 4 + part.length;
  }

  const hashed = new Uint8Array(await crypto.subtle.digest("SHA-256", framed));

  return to_base64(hashed.slice(0, length));
}

function text_bytes(value: string): Uint8Array {
  return new TextEncoder().encode(value);
}

export async function delivery_key(sealed: {
  nonce?: unknown;
  ciphertext?: unknown;
}): Promise<string | null> {
  if (
    typeof sealed.nonce !== "string" ||
    typeof sealed.ciphertext !== "string"
  ) {
    return null;
  }

  try {
    const nonce = base64_to_array(sealed.nonce);
    const ciphertext = base64_to_array(sealed.ciphertext);

    if (nonce.length === 0 || ciphertext.length === 0) return null;

    return await digest([text_bytes("delivery"), nonce, ciphertext], 16);
  } catch {
    return null;
  }
}

function point_x(encoded: string): Uint8Array | null {
  const point = base64_to_array(encoded);

  return point.length === POINT_BYTES && point[0] === POINT_PREFIX
    ? point.slice(1, 1 + COORDINATE_BYTES)
    : null;
}

export async function position_key(
  sender_identity_key: string | null | undefined,
  sealed: {
    header?: { dh_public?: unknown; message_number?: unknown };
    nonce?: unknown;
  },
): Promise<string | null> {
  const dh_public = sealed.header?.dh_public;
  const number = sealed.header?.message_number;

  if (
    !sender_identity_key ||
    typeof dh_public !== "string" ||
    typeof sealed.nonce !== "string" ||
    typeof number !== "number" ||
    !Number.isInteger(number) ||
    number < 0 ||
    number > MAX_NUMBER
  ) {
    return null;
  }

  try {
    const sender = point_x(sender_identity_key);
    const ratchet = point_x(dh_public);
    const nonce = base64_to_array(sealed.nonce);

    if (!sender || !ratchet || nonce.length !== NONCE_BYTES) return null;

    const counter = new Uint8Array(4);

    new DataView(counter.buffer).setUint32(0, number);

    return await digest(
      [text_bytes("position"), sender, ratchet, counter, nonce],
      16,
    );
  } catch {
    return null;
  }
}

export function delivery_item(message_id: string): Promise<string> {
  return digest([text_bytes("item"), text_bytes(message_id)], 16);
}

export async function bind_delivery<T extends object>(
  binding: T,
  sealed: { nonce?: unknown; ciphertext?: unknown } | null,
): Promise<T & { delivery?: string }> {
  const delivery = sealed ? await delivery_key(sealed) : null;

  return delivery ? { ...binding, delivery } : binding;
}

export async function bind_position<T extends object>(
  binding: T,
  sender_identity_key: string | undefined,
  sealed: Parameters<typeof position_key>[1] | null,
): Promise<T & { position?: string }> {
  const position = sealed
    ? await position_key(sender_identity_key, sealed)
    : null;

  return position ? { ...binding, position } : binding;
}

export function delivery_sender_tag(
  identity_key: string | null | undefined,
): Promise<string> {
  if (!identity_key) return Promise.resolve(DELIVERY_LOG_UNATTRIBUTED);

  return digest([text_bytes("sender"), text_bytes(identity_key)], 6);
}

function encode_time(seconds: number): string {
  let rest = Math.min(Math.max(Math.floor(seconds), 0), MAX_TIME);
  let encoded = "";

  for (let i = 0; i < TIME_LENGTH; i++) {
    encoded = DIGITS[rest % 64] + encoded;
    rest = Math.floor(rest / 64);
  }

  return encoded;
}

function decode_time(encoded: string): number {
  let seconds = 0;

  for (const digit of encoded) seconds = seconds * 64 + DIGITS.indexOf(digit);

  return seconds;
}

export function pack_delivery_entry(entry: DeliveryEntry): string {
  return `${entry.k}${entry.m}${entry.s}${encode_time(entry.t)}`;
}

export function unpack_delivery_entry(packed: unknown): DeliveryEntry | null {
  if (typeof packed !== "string" || packed.length !== ENTRY_LENGTH) return null;
  if (!ENTRY_SHAPE.test(packed)) return null;

  const tag_start = KEY_LENGTH * 2;
  const time_start = tag_start + TAG_LENGTH;

  return {
    k: packed.slice(0, KEY_LENGTH),
    m: packed.slice(KEY_LENGTH, tag_start),
    s: packed.slice(tag_start, time_start),
    t: decode_time(packed.slice(time_start)),
  };
}

export function settle_delivery_entry(
  entries: Map<string, DeliveryEntry>,
  entry: DeliveryEntry,
): boolean {
  const held = entries.get(entry.k);

  if (held && (held.t < entry.t || (held.t === entry.t && held.m <= entry.m))) {
    return false;
  }

  entries.set(entry.k, entry);

  return true;
}

export function read_delivery_log(stored: unknown): Map<string, DeliveryEntry> {
  const entries = new Map<string, DeliveryEntry>();

  if (!Array.isArray(stored)) return entries;

  for (const packed of stored) {
    const entry = unpack_delivery_entry(packed);

    if (entry) settle_delivery_entry(entries, entry);
  }

  return entries;
}

export function cap_delivery_log(
  entries: Map<string, DeliveryEntry>,
  limit: number,
): DeliveryEntry[] {
  const all = [...entries.values()];

  if (all.length <= limit) return all;

  const by_sender = new Map<string, DeliveryEntry[]>();

  for (const entry of all) {
    const group = by_sender.get(entry.s);

    if (group) group.push(entry);
    else by_sender.set(entry.s, [entry]);
  }

  const groups = [...by_sender.entries()].sort(([left], [right]) =>
    left < right ? -1 : 1,
  );
  const kept_at = (level: number): number =>
    groups.reduce((sum, [, group]) => sum + Math.min(group.length, level), 0);
  let low = 0;
  let high = limit;

  while (low < high) {
    const middle = Math.ceil((low + high) / 2);

    if (kept_at(middle) <= limit) low = middle;
    else high = middle - 1;
  }

  let spare = limit - kept_at(low);
  const kept: DeliveryEntry[] = [];

  for (const [, group] of groups) {
    let share = Math.min(group.length, low);

    if (group.length > low && spare > 0) {
      share += 1;
      spare -= 1;
    }

    group.sort((left, right) => right.t - left.t);
    kept.push(...group.slice(0, share));
  }

  return kept;
}

export function write_delivery_log(
  entries: Map<string, DeliveryEntry>,
  limit: number,
): string[] {
  return cap_delivery_log(entries, limit)
    .sort((left, right) => left.t - right.t || (left.k < right.k ? -1 : 1))
    .map(pack_delivery_entry);
}

export function merge_delivery_logs(
  primary: unknown,
  secondary: unknown,
  limit: number = DELIVERY_LOG_LOCAL_LIMIT,
): string[] {
  const entries = read_delivery_log(primary);

  for (const entry of read_delivery_log(secondary).values()) {
    settle_delivery_entry(entries, entry);
  }

  return write_delivery_log(entries, limit);
}

export function unsynced_delivery_entries(
  entries: Map<string, DeliveryEntry>,
  vault: Map<string, DeliveryEntry>,
  limit: number = DELIVERY_LOG_VAULT_LIMIT,
): string[] {
  const missing = [...entries.values()].filter((entry) => {
    const held = vault.get(entry.k);

    return !held || held.m !== entry.m || held.t !== entry.t;
  });

  if (missing.length === 0) return [];

  const merged = new Map(vault);

  for (const entry of missing) settle_delivery_entry(merged, entry);

  const kept = new Set(cap_delivery_log(merged, limit));

  return missing.filter((entry) => kept.has(entry)).map(pack_delivery_entry);
}

export type DeliveryVerdict = "first" | "same_item" | "partner" | "repeat";

export interface DeliveryJudgment {
  verdict: DeliveryVerdict;
  changed: DeliveryEntry[];
  candidates: string[];
}

function oldest_held(
  entries: Map<string, DeliveryEntry>,
  keys: string[],
  item: string,
): DeliveryEntry | null {
  let oldest: DeliveryEntry | null = null;

  for (const key of keys) {
    const held = entries.get(key);

    if (!held) continue;
    if (
      !oldest ||
      held.t < oldest.t ||
      (held.t === oldest.t && held.m === item)
    ) {
      oldest = held;
    }
  }

  return oldest;
}

function add_entries(
  entries: Map<string, DeliveryEntry>,
  keys: string[],
  claim: { m: string; s: string; t: number },
): DeliveryEntry[] {
  const changed: DeliveryEntry[] = [];

  for (const k of keys) {
    const held = entries.get(k);

    if (held?.m === claim.m) continue;

    const added = { k, ...claim };

    if (settle_delivery_entry(entries, added)) changed.push(added);
  }

  return changed;
}

export function is_partner_entry(
  entry: DeliveryEntry | undefined,
  item: string,
  sender: string,
): boolean {
  return (
    entry?.m === item &&
    (entry.s === sender ||
      entry.s === DELIVERY_LOG_UNATTRIBUTED ||
      sender === DELIVERY_LOG_UNATTRIBUTED)
  );
}

export function judge_delivery(claim: {
  entries: Map<string, DeliveryEntry>;
  key: string;
  position?: string | null;
  item: string;
  sender: string;
  now: number;
  record: boolean;
  siblings: string[];
}): DeliveryJudgment {
  const { entries, key, position, item, sender } = claim;
  const proven = [
    ...(claim.record ? [key] : []),
    ...(position ? [position] : []),
  ];
  const held = oldest_held(entries, position ? [key, position] : [key], item);
  const changed = add_entries(entries, proven, {
    m: held?.m ?? item,
    s: sender,
    t: held?.t ?? claim.now,
  });

  if (!held) return { verdict: "first", changed, candidates: [] };

  if (held.m === item) {
    return { verdict: "same_item", changed, candidates: [] };
  }

  if (
    claim.siblings.some((sibling) =>
      is_partner_entry(entries.get(sibling), item, sender),
    )
  ) {
    return { verdict: "partner", changed, candidates: [] };
  }

  return {
    verdict: "repeat",
    changed,
    candidates: claim.siblings.filter((sibling) => !entries.has(sibling)),
  };
}

export function claim_delivery_partner(claim: {
  entries: Map<string, DeliveryEntry>;
  partner: string | null;
  position?: string | null;
  item: string;
  sender: string;
  now: number;
}): { claimed: boolean; changed: DeliveryEntry[] } {
  const { entries, item, sender } = claim;
  const keys = [claim.partner, claim.position].filter(
    (key): key is string => !!key,
  );
  const taken = keys.some((key) => (entries.get(key)?.m ?? item) !== item);

  if (taken || keys.length === 0) return { claimed: false, changed: [] };

  return {
    claimed: true,
    changed: add_entries(entries, keys, { m: item, s: sender, t: claim.now }),
  };
}
