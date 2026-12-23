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
import type { RatchetState, SerializedState } from "./double_ratchet";

import {
  merge_discards_local_epoch,
  session_dropped_by_merge,
} from "./ratchet_state_merge";
import {
  archive_ratchet_state,
  load_archived_ratchet_states,
} from "./ratchet_state_store";

export class RatchetArchiveUnavailableError extends Error {
  constructor() {
    super("Earlier ratchet sessions could not be read or saved");
    this.name = "RatchetArchiveUnavailableError";
  }
}

async function load_archived_states(
  conversation_id: string,
): Promise<RatchetState[]> {
  const archived = await load_archived_ratchet_states(conversation_id);
  const serialized = await Promise.all(
    archived.map((ratchet) => ratchet.serialize()),
  );

  return serialized.map(({ state }) => state);
}

async function with_archive<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch {
    throw new RatchetArchiveUnavailableError();
  }
}

export async function archive_session_left_by_merge(
  local: SerializedState,
  remote: SerializedState,
  remote_versioned: boolean,
): Promise<RatchetState[]> {
  const archived = await with_archive(() =>
    load_archived_states(local.conversation_id),
  );

  if (merge_discards_local_epoch(local, remote, remote_versioned)) {
    await with_archive(() => archive_ratchet_state(local));

    return archived;
  }

  const dropped = session_dropped_by_merge(
    local,
    remote,
    remote_versioned,
    archived,
  );

  if (dropped) {
    await with_archive(() =>
      archive_ratchet_state(dropped, { keep_progress: true }),
    );
  }

  return archived;
}
