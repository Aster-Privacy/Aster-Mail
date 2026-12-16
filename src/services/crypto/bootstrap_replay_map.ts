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
  bound_lane_replay,
  cap_lane_replay,
  lane_replay_for_sender,
  lane_replay_global_floor,
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  normalize_lane_replay,
  type LaneReplayRecord,
} from "./lane_replay";
import {
  decode_evicted_filter,
  encode_evicted_filter,
  evicted_filter_add,
  evicted_filter_union,
  evicted_pair,
} from "./bootstrap_evicted_filter";

export type BootstrapReplayRecord = LaneReplayRecord & { x?: string };

export type BootstrapReplayMap = Record<string, BootstrapReplayRecord>;

function as_map(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function own(map: Record<string, unknown>, key: string): unknown {
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null;
}

export function stored_filter(stored: unknown): Uint8Array {
  return decode_evicted_filter(as_map(stored).x);
}

export function remember_evicted(
  filter: Uint8Array,
  entries: LaneReplayRecord["e"],
): void {
  for (const entry of entries) {
    evicted_filter_add(filter, entry.k);
    evicted_filter_add(filter, evicted_pair(entry.k, entry.m));
  }
}

function remember_missing(
  filter: Uint8Array,
  before: LaneReplayRecord,
  after: LaneReplayRecord,
): void {
  const kept = new Set(after.e.map((entry) => entry.k));

  remember_evicted(
    filter,
    before.e.filter((entry) => !kept.has(entry.k)),
  );
}

function with_filter(
  record: LaneReplayRecord,
  filter: Uint8Array,
): BootstrapReplayRecord {
  const x = encode_evicted_filter(filter);

  return x ? { f: record.f, e: record.e, x } : { f: record.f, e: record.e };
}

export function merge_bootstrap_replay_maps(
  primary: unknown,
  secondary: unknown,
): BootstrapReplayMap {
  const left = as_map(primary);
  const right = as_map(secondary);
  const records = new Map<string, LaneReplayRecord>();
  const filters = new Map<string, Uint8Array>();

  for (const sender of new Set([...Object.keys(left), ...Object.keys(right)])) {
    if (!sender || sender === LANE_REPLAY_GLOBAL_FLOOR_KEY) continue;

    const first = normalize_lane_replay(own(left, sender));
    const second = normalize_lane_replay(own(right, sender));
    const keys = new Set(first.e.map((entry) => entry.k));
    const joined = {
      f: Math.max(first.f, second.f),
      e: [...first.e, ...second.e.filter((entry) => !keys.has(entry.k))],
    };
    const capped = cap_lane_replay(joined);
    const filter = evicted_filter_union(
      stored_filter(own(left, sender)),
      stored_filter(own(right, sender)),
    );

    remember_missing(filter, joined, capped);
    records.set(sender, capped);
    filters.set(sender, filter);
  }

  const { kept, floor } = bound_lane_replay(
    records,
    Math.max(lane_replay_global_floor(left), lane_replay_global_floor(right)),
  );
  const merged: BootstrapReplayMap = {};

  if (floor > 0) merged[LANE_REPLAY_GLOBAL_FLOOR_KEY] = { f: floor, e: [] };

  for (const [sender, record] of kept) {
    const filter = filters.get(sender) as Uint8Array;

    remember_missing(filter, records.get(sender) as LaneReplayRecord, record);
    merged[sender] = with_filter(record, filter);
  }

  return merged;
}

export function bootstrap_replay_for_sender(
  map: unknown,
  sender_email: string,
): BootstrapReplayRecord {
  const record = lane_replay_for_sender(map, sender_email);

  if (!sender_email || sender_email === LANE_REPLAY_GLOBAL_FLOOR_KEY) {
    return record;
  }

  return with_filter(record, stored_filter(own(as_map(map), sender_email)));
}
