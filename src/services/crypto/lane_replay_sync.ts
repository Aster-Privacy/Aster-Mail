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
  merge_lane_replay_maps,
  type LaneReplayMap,
  type LaneReplayRecord,
} from "./lane_replay";
import { get_vault_from_memory } from "./memory_key_store";
import { REPLAY_FLUSH_DELAY_MS, create_replay_sync } from "./replay_sync";

export const LANE_REPLAY_FLUSH_DELAY_MS = REPLAY_FLUSH_DELAY_MS;

const sync = create_replay_sync<LaneReplayMap>(
  merge_lane_replay_maps,
  (vault, batch) => ({
    ...vault,
    lane_replay: merge_lane_replay_maps(vault.lane_replay, batch),
  }),
);

export function vault_lane_replay(sender_email: string): LaneReplayRecord {
  return lane_replay_for_sender(
    get_vault_from_memory()?.lane_replay,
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
