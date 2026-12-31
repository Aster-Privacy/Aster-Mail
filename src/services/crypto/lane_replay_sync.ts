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
  lane_replay_held_elsewhere,
  merge_lane_replay_maps,
  type LaneReplayMap,
  type LaneReplayRecord,
} from "./lane_replay";
import { get_vault_from_memory } from "./memory_key_store";
import { lane_replay_store } from "./lane_replay_store";
import { REPLAY_FLUSH_DELAY_MS, create_replay_sync } from "./replay_sync";

export const LANE_REPLAY_FLUSH_DELAY_MS = REPLAY_FLUSH_DELAY_MS;

function covers_lane_batch(held: LaneReplayMap, batch: LaneReplayMap): boolean {
  return Object.entries(batch).every(([sender, record]) => {
    const known = held[sender];

    if (!known || known.f < record.f) return false;

    const keys = new Set(known.e.map((entry) => entry.k));

    return record.e.every((entry) => keys.has(entry.k));
  });
}

const sync = create_replay_sync<LaneReplayMap>(
  merge_lane_replay_maps,
  (vault, batch) => ({
    ...vault,
    lane_replay: merge_lane_replay_maps(vault.lane_replay, batch),
  }),
  covers_lane_batch,
  lane_replay_store,
);

export function restore_lane_replay(): Promise<void> {
  return sync.restore();
}

export function vault_lane_replay(sender_email: string): LaneReplayRecord {
  return lane_replay_for_sender(
    get_vault_from_memory()?.lane_replay,
    sender_email,
  );
}

export function lane_replay_other_owner(
  key: string,
  message: string,
  sender_email: string,
): boolean {
  return lane_replay_held_elsewhere(
    [get_vault_from_memory()?.lane_replay, sync.pending()],
    key,
    message,
    sender_email,
  );
}

export function queue_lane_replay(
  sender_email: string,
  record: LaneReplayRecord,
): void {
  if (sender_email) sync.queue({ [sender_email]: record });
}

export function pending_lane_replay(): Map<string, LaneReplayRecord> {
  return new Map(Object.entries(sync.pending() ?? {}));
}

export function flush_lane_replay(): Promise<boolean> {
  return sync.flush();
}

export function reset_lane_replay_queue(): void {
  sync.reset();
}
