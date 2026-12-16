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
  lane_replay_recency,
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  normalize_lane_replay,
  settle_lane_replay_times,
  type LaneReplayRecord,
} from "./lane_replay";
import {
  EVICTED_FILTER_BYTES,
  read_evicted_filters,
  remember_evicted_entries,
  union_evicted_filters,
  write_evicted_filters,
  type EvictedFilters,
} from "./bootstrap_evicted_filter";

export const BOOTSTRAP_REPLAY_SYNC_ENTRIES = 256;
export const BOOTSTRAP_REPLAY_SYNC_BYTES = 40 * 1024;

export type BootstrapReplayRecord = LaneReplayRecord & {
  x?: string;
  y?: string;
};

export type BootstrapReplayMap = Record<string, BootstrapReplayRecord>;

const FILTER_RESERVE = JSON.stringify({
  [LANE_REPLAY_GLOBAL_FLOOR_KEY]: {
    f: Number.MAX_SAFE_INTEGER,
    e: [],
    x: "A".repeat(Math.ceil(EVICTED_FILTER_BYTES / 3) * 4),
    y: "A".repeat(Math.ceil(EVICTED_FILTER_BYTES / 3) * 4),
  },
}).length;

function as_map(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function own(map: Record<string, unknown>, key: string): unknown {
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null;
}

export function stored_filters(stored: unknown): EvictedFilters {
  return read_evicted_filters(as_map(stored));
}

export function dropped_entries(
  before: LaneReplayRecord,
  after: LaneReplayRecord | undefined,
): LaneReplayRecord["e"] {
  const kept = new Set((after?.e ?? []).map((entry) => entry.k));

  return before.e.filter((entry) => !kept.has(entry.k));
}

function sender_size(sender: string, record: LaneReplayRecord): number {
  return JSON.stringify(sender).length + JSON.stringify(record).length + 2;
}

function fit_sync_budget(
  kept: Map<string, LaneReplayRecord>,
  floor: number,
  filters: EvictedFilters,
): { floor: number; filters: EvictedFilters } {
  const ranked = [...kept.entries()].sort(
    (left, right) =>
      lane_replay_recency(left[1]) - lane_replay_recency(right[1]) ||
      (left[0] < right[0] ? -1 : 1),
  );
  let total = ranked.reduce(
    (sum, [sender, record]) => sum + sender_size(sender, record),
    FILTER_RESERVE,
  );
  let raised = floor;
  let remembered = filters;

  for (const [sender, record] of ranked) {
    if (total <= BOOTSTRAP_REPLAY_SYNC_BYTES) break;

    total -= sender_size(sender, record);
    raised = Math.max(raised, lane_replay_recency(record), 1);
    remembered = remember_evicted_entries(remembered, record.e);
    kept.delete(sender);
  }

  return { floor: raised, filters: remembered };
}

export function merge_bootstrap_replay_maps(
  primary: unknown,
  secondary: unknown,
): BootstrapReplayMap {
  const left = as_map(primary);
  const right = as_map(secondary);
  const records = new Map<string, LaneReplayRecord>();
  let filters = union_evicted_filters(
    stored_filters(own(left, LANE_REPLAY_GLOBAL_FLOOR_KEY)),
    stored_filters(own(right, LANE_REPLAY_GLOBAL_FLOOR_KEY)),
  );

  for (const sender of new Set([...Object.keys(left), ...Object.keys(right)])) {
    if (!sender || sender === LANE_REPLAY_GLOBAL_FLOOR_KEY) continue;

    const first = normalize_lane_replay(own(left, sender));
    const second = normalize_lane_replay(own(right, sender));

    filters = union_evicted_filters(
      filters,
      union_evicted_filters(
        stored_filters(own(left, sender)),
        stored_filters(own(right, sender)),
      ),
    );
    const keys = new Set(first.e.map((entry) => entry.k));
    const joined = settle_lane_replay_times({
      f: Math.max(first.f, second.f),
      e: [...first.e, ...second.e.filter((entry) => !keys.has(entry.k))],
    });
    const capped = cap_lane_replay(joined);

    filters = remember_evicted_entries(
      filters,
      dropped_entries(joined, capped),
    );
    records.set(sender, capped);
  }

  const bounded = bound_lane_replay(
    records,
    Math.max(lane_replay_global_floor(left), lane_replay_global_floor(right)),
    BOOTSTRAP_REPLAY_SYNC_ENTRIES,
  );

  for (const [sender, record] of records) {
    filters = remember_evicted_entries(
      filters,
      dropped_entries(record, bounded.kept.get(sender)),
    );
  }

  const fitted = fit_sync_budget(bounded.kept, bounded.floor, filters);
  const floor = settle_lane_replay_times({ f: fitted.floor, e: [] }).f;
  const global = { f: floor, e: [], ...write_evicted_filters(fitted.filters) };
  const merged: BootstrapReplayMap = {};

  if (floor > 0 || global.x || global.y) {
    merged[LANE_REPLAY_GLOBAL_FLOOR_KEY] = global;
  }

  for (const [sender, record] of bounded.kept) {
    merged[sender] = settle_lane_replay_times(record);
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

  return {
    f: record.f,
    e: record.e,
    ...write_evicted_filters(
      stored_filters(own(as_map(map), LANE_REPLAY_GLOBAL_FLOOR_KEY)),
    ),
  };
}
