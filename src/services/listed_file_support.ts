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
import { derive_conversation_id } from "./crypto/ratchet_conversation";
import { read_peer_downgrade_floor } from "./crypto/ratchet_identity_pin";
import {
  has_ratchet_state,
  load_ratchet_state,
} from "./crypto/ratchet_state_store";
import { X3DH_VERSION_KEY_BOUND, X3DH_VERSION_LEGACY } from "./crypto/x3dh";
import { resolve_ratchet_sender } from "./send_queue_body_encryption";

async function conversation_with(
  address: string,
  sender_email: string,
): Promise<string> {
  return derive_conversation_id(
    await resolve_ratchet_sender(sender_email),
    address.trim().toLowerCase(),
  );
}

async function session_version(
  address: string,
  sender_email: string,
): Promise<number | null> {
  const session = await load_ratchet_state(
    await conversation_with(address, sender_email),
  );

  if (!session) return null;

  return (
    session.get_reply_binding()?.x3dh_version ??
    session.get_bootstrap()?.x3dh_version ??
    X3DH_VERSION_LEGACY
  );
}

export async function has_session(
  address: string,
  sender_email: string,
): Promise<boolean> {
  return has_ratchet_state(await conversation_with(address, sender_email));
}

export async function sent_body_lists_files(
  address: string,
  sender_email: string,
): Promise<boolean> {
  const version = await session_version(address, sender_email);

  return version !== null && version >= X3DH_VERSION_KEY_BOUND;
}

export async function next_body_lists_files(
  address: string,
  sender_email: string,
): Promise<boolean> {
  const version = await session_version(address, sender_email).catch(
    () => "unreadable" as const,
  );

  if (version === "unreadable") return false;
  if (version === null || version >= X3DH_VERSION_KEY_BOUND) return true;

  const seen = await read_peer_downgrade_floor(address.trim().toLowerCase());

  return seen !== "unreadable" && seen.x3dh_version >= X3DH_VERSION_KEY_BOUND;
}
