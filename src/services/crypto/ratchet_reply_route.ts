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
import { type SenderIdentity } from "./address_sender_identity";
import { array_to_base64_bytes } from "./base64";
import { DoubleRatchet } from "./double_ratchet";
import type { ReplyBinding } from "./ratchet_state_types";
import { is_handshake_v5_advertised } from "./crypto_enforcement_policy";
import { record_bundle_verification } from "./ratchet_verification_status";
import {
  is_directory_trust_rejected,
  resolve_recipient_bundle,
  resolve_recipient_identity,
  type ResolvedDirectoryEntry,
} from "./address_identity_directory";
import { check_and_pin_identity } from "./ratchet_identity_pin";
import { can_seal_recovery_lane } from "./ratchet_recovery_lane";
import { seal_lane_with_heal } from "./ratchet_send_io";
import { load_archived_ratchet_states } from "./ratchet_state_store";
import {
  bundle_has_signed_pq_identity,
  minimum_x3dh_version,
  bundle_advertises_account_binding,
  X3DH_VERSION_ACCOUNT_BOUND,
  type PrekeyBundle,
} from "./x3dh";
import { remembered_x3dh_from_bundle } from "./handshake_keys/send_binding";
import { received_session_floor_allows } from "./handshake_version_memory";
import {
  commit_owner_pin_on_reuse,
  session_contradicts_pin,
} from "./ratchet_owner_pin_reuse";
import {
  is_bundle_verification_rejected,
  resolve_recovery_lane_keys,
  signature_covers_pq_identity,
  verify_recipient_bundle,
} from "./ratchet_send_bundle";

const REPLY_BUNDLE_RECHECK_MS = 24 * 60 * 60 * 1000;

type ReplyRoute =
  | { reuse: PrekeyBundle }
  | { restart: ResolvedDirectoryEntry<PrekeyBundle> };

function is_reply_bundle_check_due(ratchet: DoubleRatchet): boolean {
  const checked_at = ratchet.get_reply_bundle_checked_at();
  const age = Date.now() - (checked_at ?? 0);

  return checked_at === null || age < 0 || age >= REPLY_BUNDLE_RECHECK_MS;
}

async function newer_handshake_offer(
  ratchet: DoubleRatchet,
  recipient_username: string,
  recipient_email: string,
  peer_identity_key: string,
): Promise<ResolvedDirectoryEntry<PrekeyBundle> | "none" | "unavailable"> {
  const resolved = await resolve_recipient_bundle(
    recipient_username,
    recipient_email,
    peer_identity_key,
  );
  const entry = resolved?.entry;

  if (!resolved || !entry || entry.kem_identity_key !== peer_identity_key) {
    return "unavailable";
  }

  const verification = await verify_recipient_bundle(
    entry,
    recipient_username,
    recipient_email,
    resolved,
  );

  if (verification.verdict !== "verified" || !verification.owner_public_key) {
    return "unavailable";
  }

  if (bundle_advertises_account_binding(entry)) return resolved;

  ratchet.set_reply_bundle_checked_at(Date.now());

  return "none";
}

async function can_seal_reply_lane(
  entry: PrekeyBundle,
  conversation_id: string,
  sender_identity: SenderIdentity,
  recipient_email: string,
): Promise<boolean> {
  const keys = resolve_recovery_lane_keys(entry, null);

  if (!keys || !can_seal_recovery_lane(keys)) return false;

  const sealed = await seal_lane_with_heal(
    array_to_base64_bytes(new Uint8Array(32)),
    conversation_id,
    sender_identity,
    recipient_email,
    keys,
    {
      dh_public: sender_identity.identity_public,
      previous_chain_length: 0,
      message_number: 0,
      nonce: "AAAAAAAAAAAAAAAA",
      sent_at: Date.now(),
    },
  );

  return sealed !== undefined;
}

async function has_newer_archived_session(
  conversation_id: string,
  ratchet: DoubleRatchet,
): Promise<boolean> {
  const { created_at } = (await ratchet.serialize()).state;
  const archived = await load_archived_ratchet_states(conversation_id);

  for (const session of archived) {
    if (!session.get_reply_binding()) continue;
    if ((await session.serialize()).state.created_at > created_at) return true;
  }

  return false;
}

export async function reply_session_route(
  conversation_id: string,
  ratchet: DoubleRatchet,
  reply: ReplyBinding,
  sender_identity: SenderIdentity,
  recipient_username: string,
  recipient_email: string,
): Promise<ReplyRoute | null> {
  if (
    !reply.pq_used ||
    ratchet.is_unconfirmed_start() ||
    reply.own_identity_key !== sender_identity.identity_public ||
    reply.x3dh_version < minimum_x3dh_version()
  ) {
    return null;
  }

  const pin_id = (recipient_email ?? recipient_username).toLowerCase();

  try {
    if (await has_newer_archived_session(conversation_id, ratchet)) return null;

    const resolved =
      (await resolve_recipient_identity(
        recipient_username,
        recipient_email,
        reply.peer_identity_key,
      )) ??
      (await resolve_recipient_bundle(
        recipient_username,
        recipient_email,
        reply.peer_identity_key,
      ));
    const entry = resolved?.entry;

    if (
      !resolved ||
      !entry ||
      is_directory_trust_rejected(resolved.trust) ||
      entry.kem_identity_key !== reply.peer_identity_key
    ) {
      return null;
    }

    const verification = await verify_recipient_bundle(
      entry,
      recipient_username,
      recipient_email,
      resolved,
    );
    const covers_pq = signature_covers_pq_identity(verification);
    const signs_pq = bundle_has_signed_pq_identity(entry, covers_pq);

    if (
      is_bundle_verification_rejected(verification) ||
      verification.verdict !== "verified" ||
      (verification.owner_pin !== "ok" && verification.owner_pin !== "first") ||
      !signs_pq ||
      !(await can_seal_reply_lane(
        entry,
        conversation_id,
        sender_identity,
        recipient_email,
      )) ||
      !(await received_session_floor_allows(
        reply.x3dh_version,
        pin_id,
        entry,
      )) ||
      (await session_contradicts_pin(pin_id, reply.peer_identity_key))
    ) {
      return null;
    }

    if (
      reply.x3dh_version < X3DH_VERSION_ACCOUNT_BOUND &&
      is_handshake_v5_advertised() &&
      is_reply_bundle_check_due(ratchet)
    ) {
      const offer = await newer_handshake_offer(
        ratchet,
        recipient_username,
        recipient_email,
        reply.peer_identity_key,
      );

      if (offer === "unavailable") return null;
      if (offer !== "none") return { restart: offer };
    }

    const pinned = await check_and_pin_identity(
      pin_id,
      entry.kem_identity_key,
      covers_pq && verification.owner_pin === "ok",
      true,
      resolved.scoped,
      remembered_x3dh_from_bundle(entry, covers_pq),
      signs_pq,
      verification.signed_at ?? null,
      resolved.trust === "endorsed",
      entry,
    );

    if (pinned !== "ok" && pinned !== "first") return null;

    await commit_owner_pin_on_reuse(
      resolved,
      recipient_username,
      recipient_email,
      entry.kem_identity_key,
    );
    record_bundle_verification(pin_id, verification);

    return { reuse: entry };
  } catch {
    return null;
  }
}
