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
import type { SerializedState } from "./double_ratchet";

import {
  merge_discards_local_epoch,
  session_dropped_by_merge,
} from "./ratchet_state_merge";
import { archive_ratchet_state } from "./ratchet_state_store";

export async function archive_session_left_by_merge(
  local: SerializedState,
  remote: SerializedState,
  remote_versioned: boolean,
): Promise<void> {
  if (merge_discards_local_epoch(local, remote, remote_versioned)) {
    await archive_ratchet_state(local);

    return;
  }

  const dropped = session_dropped_by_merge(local, remote, remote_versioned);

  if (dropped) await archive_ratchet_state(dropped, { keep_progress: true });
}
