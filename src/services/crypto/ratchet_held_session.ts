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
import type {
  DoubleRatchet,
  EncryptedMessage,
  SerializedState,
} from "./double_ratchet";

import { load_archived_ratchet_states } from "./ratchet_state_store";

import { ignore_error } from "@/lib/ignore_error";

export async function snapshot_ratchet_state(
  ratchet: DoubleRatchet,
): Promise<SerializedState> {
  return JSON.parse(
    JSON.stringify(await ratchet.serialize()),
  ) as SerializedState;
}

export async function open_held_session(
  conversation_id: string,
  current: DoubleRatchet | null,
  message: EncryptedMessage,
): Promise<[string, DoubleRatchet] | null> {
  const archived = await load_archived_ratchet_states(conversation_id).catch(
    () => [],
  );

  for (const session of current ? [current, ...archived] : archived) {
    try {
      return [await session.decrypt(message), session];
    } catch (caught) {
      ignore_error("services/crypto/ratchet_held_session:open", caught);
    }
  }

  return null;
}
