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
import type { LaneReplayMap } from "./lane_replay";
import type { PendingReplay, ReplayStore } from "./replay_sync";

import {
  encrypted_delete,
  encrypted_get,
  encrypted_set,
} from "./encrypted_storage";
import { capture_session_owner } from "./ratchet_session_owner";
import { LANE_REPLAY_QUEUE_PREFIX } from "./storage_entry_owner";

async function queue_key(): Promise<string> {
  const account = await capture_session_owner();

  if (!account) throw new Error("No account for the lane record queue");

  return `${LANE_REPLAY_QUEUE_PREFIX}${account}`;
}

export const lane_replay_store: ReplayStore<LaneReplayMap> = {
  async load() {
    const saved = await encrypted_get<PendingReplay<LaneReplayMap>>(
      await queue_key(),
    );

    return saved &&
      typeof saved.owner === "string" &&
      saved.batch &&
      typeof saved.batch === "object"
      ? saved
      : null;
  },
  async save(pending) {
    await encrypted_set(await queue_key(), pending);
  },
  async clear() {
    await encrypted_delete(await queue_key());
  },
};
