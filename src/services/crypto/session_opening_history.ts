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
import { array_to_base64, base64_to_array } from "./base64";
import {
  cap_lane_replay,
  normalize_lane_replay,
  type LaneReplayRecord,
} from "./lane_replay";

const HISTORY_BYTES = 32768;
const HISTORY_BITS = HISTORY_BYTES * 8;
const HISTORY_TEXT_LENGTH = Math.ceil(HISTORY_BYTES / 3) * 4;
const HISTORY_PROBES = 7;

export interface SessionOpeningRecord extends LaneReplayRecord {
  b?: string;
}

function seeded_hash(text: string, seed: number): number {
  let hash = seed;

  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  }

  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);

  return (hash ^ (hash >>> 16)) >>> 0;
}

function history_positions(key: string): number[] {
  const start = seeded_hash(key, 0x811c9dc5);
  const step = (seeded_hash(key, 0x2f0b4c47) | 1) >>> 0;

  return Array.from(
    { length: HISTORY_PROBES },
    (_, probe) => (start + probe * step) % HISTORY_BITS,
  );
}

function decode_history(stored: string | undefined): Uint8Array | null {
  if (stored === undefined) return null;

  try {
    const history = base64_to_array(stored);

    return history.length === HISTORY_BYTES ? history : null;
  } catch {
    return null;
  }
}

function with_keys(history: Uint8Array, keys: string[]): Uint8Array {
  const next = new Uint8Array(history);

  for (const position of keys.flatMap(history_positions)) {
    next[position >>> 3] |= 1 << (position & 7);
  }

  return next;
}

export function normalize_opening_record(
  stored: unknown,
): SessionOpeningRecord {
  const { f, e } = normalize_lane_replay(stored);
  const history = (stored as { b?: unknown } | null | undefined)?.b;

  return f > 0 &&
    typeof history === "string" &&
    history.length === HISTORY_TEXT_LENGTH
    ? { f, e, b: history }
    : { f, e };
}

export function cap_opening_record(
  record: SessionOpeningRecord,
): SessionOpeningRecord {
  const { f, e } = cap_lane_replay(record);

  if (f === 0) return { f, e };

  const history =
    record.f === 0 ? new Uint8Array(HISTORY_BYTES) : decode_history(record.b);

  if (!history) return { f, e };

  const kept = new Set(e.map(({ k }) => k));
  const dropped = record.e.map(({ k }) => k).filter((k) => !kept.has(k));

  return dropped.length === 0 && record.b !== undefined
    ? { f, e, b: record.b }
    : { f, e, b: array_to_base64(with_keys(history, dropped)) };
}

export function merge_opening_records(
  primary: unknown,
  secondary: unknown,
): SessionOpeningRecord {
  const records = [
    normalize_opening_record(primary),
    normalize_opening_record(secondary),
  ];
  const [first, second] = records;
  const keys = new Set(first.e.map(({ k }) => k));
  const merged = {
    f: Math.max(first.f, second.f),
    e: [...first.e, ...second.e.filter(({ k }) => !keys.has(k))],
  };

  if (merged.f === 0) return cap_opening_record(merged);

  const history = new Uint8Array(HISTORY_BYTES);

  for (const record of records) {
    if (record.f === 0) continue;

    const stored = decode_history(record.b);

    if (!stored) return cap_opening_record(merged);

    stored.forEach((bits, index) => {
      history[index] |= bits;
    });
  }

  return cap_opening_record({ ...merged, b: array_to_base64(history) });
}

export function was_opened_before(
  record: SessionOpeningRecord,
  key: string,
): boolean {
  if (record.f === 0) return false;

  const history = decode_history(record.b);

  return (
    !history ||
    history_positions(key).every(
      (position) => (history[position >>> 3] & (1 << (position & 7))) !== 0,
    )
  );
}
