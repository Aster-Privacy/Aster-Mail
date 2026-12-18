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
  lane_replay_for_sender,
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  type LaneReplayRecord,
} from "./lane_replay";
import {
  read_evicted_filters,
  write_evicted_filters,
  type EvictedFilters,
} from "./bootstrap_evicted_filter";

export type BootstrapReplayRecord = LaneReplayRecord & {
  x?: string;
  y?: string;
};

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
