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
import type { RatchetRecipientData } from "./ratchet_types";
import { DoubleRatchet, type SerializedState } from "./double_ratchet";
import { type EncryptedVault } from "./key_manager";
import { is_current_identity } from "./ratchet_current_keys";
import { type SenderIdentityStatus } from "./ratchet_verification_status";
import { X3DH_VERSION_LEGACY } from "./x3dh";
import {
  is_below_remembered_x3dh,
  received_session_floor_allows,
} from "./handshake_version_memory";
import { session_contradicts_pin } from "./ratchet_owner_pin_reuse";
import type { ReplyBinding } from "./ratchet_state_types";
import type { PeerDowngradeFloor } from "./ratchet_identity_pin";

export const reply_candidates = new WeakMap<DoubleRatchet, ReplyBinding>();

export async function may_promote_archived(
  session: SerializedState,
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  identity_status: SenderIdentityStatus,
  vault: EncryptedVault,
): Promise<boolean> {
  const { reply_binding, bootstrap, unconfirmed_start } = session.state;
  const own =
    reply_binding?.own_identity_key ?? bootstrap?.sender_identity_key ?? "";
  const peer =
    reply_binding?.peer_identity_key ?? bootstrap?.recipient_identity_key;
  const post_quantum = reply_binding
    ? reply_binding.pq_used
    : !!bootstrap?.pq_ciphertext;

  if (
    unconfirmed_start ||
    !post_quantum ||
    identity_status !== "verified" ||
    peer !== sender_identity_key ||
    !is_current_identity(vault, our_email, own)
  ) {
    return false;
  }

  const pin_id = sender_email.trim().toLowerCase();

  try {
    return (
      (await received_session_floor_allows(
        reply_binding?.x3dh_version ??
          bootstrap?.x3dh_version ??
          X3DH_VERSION_LEGACY,
        pin_id,
      )) && !(await session_contradicts_pin(pin_id, peer))
    );
  } catch {
    return false;
  }
}

export function is_newer_or_crossed_start(
  archived: SerializedState,
  loaded: SerializedState | null,
): boolean {
  if (!loaded) return true;
  if (archived.state.created_at > loaded.state.created_at) return true;

  return (
    !!archived.state.bootstrap &&
    archived.state.chain_key_recv === null &&
    !loaded.state.bootstrap &&
    (loaded.state.epoch ?? 0) <= 1
  );
}

export function opened_by_skipped_key(
  before: SerializedState,
  after: SerializedState,
): boolean {
  return (
    before.state.dh_remote_public === after.state.dh_remote_public &&
    before.state.recv_message_number === after.state.recv_message_number
  );
}

export function remember_reply_candidate(
  ratchet: DoubleRatchet,
  data: RatchetRecipientData,
  floor: PeerDowngradeFloor | "unreadable",
  identities: { own_identity_key: string; peer_identity_key: string },
): void {
  if (
    floor === "unreadable" ||
    is_below_remembered_x3dh(data.x3dh_v, floor.x3dh_version)
  ) {
    return;
  }

  reply_candidates.set(ratchet, {
    ...identities,
    x3dh_version: data.x3dh_v ?? X3DH_VERSION_LEGACY,
    pq_used: true,
  });
}
