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
import type { DoubleRatchet, SerializedState } from "./double_ratchet";

import { get_sync_encryption_key } from "./ratchet_conversation";
import { snapshot_ratchet_state } from "./ratchet_held_session";
import {
  seen_chains,
  server_replacement_supersedes,
  server_session_predates,
} from "./ratchet_state_merge";
import { same_point_x } from "./p256_point_form";
import { load_ratchet_from_server } from "./ratchet_sync";

import { ignore_error } from "@/lib/ignore_error";

export interface ServerSession {
  ratchet: DoubleRatchet;
  snapshot: SerializedState;
  origin: "archived" | "replacement";
}

export async function load_usable_server_session(
  conversation_id: string,
  loaded: SerializedState | null,
): Promise<ServerSession | null> {
  const sync_key = await get_sync_encryption_key();

  if (!sync_key) return null;

  try {
    const stored = await load_ratchet_from_server(conversation_id, sync_key);

    if (!stored) return null;

    const { ratchet } = stored;
    const snapshot = await snapshot_ratchet_state(ratchet);

    if (server_session_predates(snapshot, loaded)) {
      return { ratchet, snapshot, origin: "archived" };
    }

    return server_replacement_supersedes(snapshot, loaded)
      ? { ratchet, snapshot, origin: "replacement" }
      : null;
  } catch (caught) {
    ignore_error(
      "services/crypto/ratchet_server_session:load_usable_server_session",
      caught,
    );

    return null;
  }
}

export function session_already_on_chain(
  snapshot: SerializedState,
  dh_public: string,
): boolean {
  return (
    same_point_x(snapshot.state.dh_remote_public, dh_public) ||
    seen_chains(snapshot.state).some((chain) =>
      same_point_x(chain.dh_public, dh_public),
    )
  );
}

export async function server_session_holds_chain(
  conversation_id: string,
  dh_public: string,
): Promise<boolean> {
  const server = await load_usable_server_session(conversation_id, null);

  return !!server && session_already_on_chain(server.snapshot, dh_public);
}
