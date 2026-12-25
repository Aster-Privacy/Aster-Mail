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
import type { SenderIdentityContinuity } from "./sender_identity_authentication";
import type { RatchetRecipientData } from "./ratchet_types";

import {
  get_message_sender_identity,
  mark_unconfirmed_sender_plaintext,
  record_message_sender_identity,
  type SenderIdentityStatus,
} from "./ratchet_verification_status";
import { remember_first_contact_opening } from "./first_contact_openings";
import { floor_without_one_time_prekey } from "./handshake_version_memory";
import {
  first_contact_standing,
  is_only_first_contact,
  read_peer_downgrade_floor,
} from "./ratchet_identity_pin";
import {
  get_cached_ratchet_sender_key,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import { load_ratchet_state } from "./ratchet_state_store";
import { authenticate_sender_identity } from "./sender_identity_authentication";
import {
  opening_key_standing,
  type OpeningStanding,
} from "./ratchet_opening_verdict";
import {
  standing_confirms,
  type SenderKeyStanding,
} from "./sender_key_retirement";

type HandshakeHeader = Pick<
  RatchetRecipientData,
  "ephemeral_key" | "x3dh_v"
> | null;

export interface OpenedSender {
  message_key?: string;
  sender_email: string;
  identity_key: string;
  sender_status: SenderIdentityStatus;
  unauthenticated: boolean;
  unconfirmed_sender: boolean;
  attributed: boolean;
  first_contact: boolean;
  continuity: SenderIdentityContinuity;
  standing: OpeningStanding;
  sent_at: number | undefined;
  data: HandshakeHeader;
  decrypted: {
    weak_bootstrap?: boolean;
    unsettled?: boolean;
    key_standing?: SenderKeyStanding | null;
  };
}

export interface ReopenedSender {
  sender_email: string;
  identity_key: string;
  sent_at: number | undefined;
  continuity: SenderIdentityContinuity;
  weak: boolean;
}

export async function is_weak_bootstrap_session(
  conversation_id: string,
  opened_in?: number,
): Promise<boolean> {
  try {
    const ratchet = await load_ratchet_state(conversation_id);

    if (opened_in !== undefined && ratchet?.get_created_at() !== opened_in)
      return true;

    return ratchet?.is_weak_bootstrap() ?? false;
  } catch {
    return true;
  }
}

async function keeps_remembered_handshake(
  sender_email: string,
  data: HandshakeHeader,
): Promise<boolean> {
  if (!data?.ephemeral_key) return true;

  const floor = await read_peer_downgrade_floor(
    sender_email.trim().toLowerCase(),
  );

  return (
    floor !== "unreadable" &&
    (data.x3dh_v ?? 1) >= floor_without_one_time_prekey(floor.x3dh_version)
  );
}

async function confirms_opened_key(opened: OpenedSender): Promise<boolean> {
  const { key_standing } = opened.decrypted;

  return standing_confirms(
    key_standing === undefined
      ? await opening_key_standing(
          opened.sender_email,
          opened.identity_key,
          opened.sent_at,
        )
      : key_standing,
  );
}

export async function opened_sender_status(
  opened: OpenedSender,
): Promise<SenderIdentityStatus> {
  if (!opened.unauthenticated && !opened.unconfirmed_sender) {
    return opened.sender_status;
  }

  const { continuity, decrypted } = opened;
  const only_new =
    !opened.unauthenticated &&
    opened.attributed &&
    opened.first_contact &&
    opened.sender_status === "verified" &&
    opened.standing === "clean" &&
    (continuity === "new" || continuity === "known") &&
    decrypted.weak_bootstrap !== true &&
    decrypted.unsettled !== true;

  const still_new =
    only_new &&
    (await is_only_first_contact(
      opened.sender_email.trim().toLowerCase(),
      opened.identity_key,
    )) &&
    (await keeps_remembered_handshake(opened.sender_email, opened.data)) &&
    (await confirms_opened_key(opened));

  if (!still_new) return "unverified";

  remember_first_contact_opening(opened.message_key, opened);

  return "first_contact";
}

async function is_still_new_sender(
  sender: ReopenedSender,
  data: HandshakeHeader,
): Promise<boolean> {
  const { sender_email, identity_key, sent_at } = sender;

  if (sender.continuity !== "known" || sender.weak) return false;

  try {
    return (
      (await is_only_first_contact(
        sender_email.trim().toLowerCase(),
        identity_key,
      )) &&
      (await keeps_remembered_handshake(sender_email, data)) &&
      standing_confirms(
        await opening_key_standing(sender_email, identity_key, sent_at),
      ) &&
      (await authenticate_sender_identity(
        sender_email,
        identity_key,
        sent_at,
        false,
      )) === "verified"
    );
  } catch {
    return false;
  }
}

export async function note_reopened_sender(
  message_key: string,
  sender: ReopenedSender | null,
  data: HandshakeHeader,
): Promise<void> {
  const still_new =
    sender !== null && (await is_still_new_sender(sender, data));
  const recorded = get_message_sender_identity(message_key);

  if (sender && still_new) remember_first_contact_opening(message_key, sender);
  if (recorded === "mismatch" || recorded === "verified") return;

  record_message_sender_identity(
    message_key,
    still_new ? "first_contact" : "unverified",
  );
}

export async function reopen_cleared_sender(
  plaintext: string,
  dedupe_key: string,
  message_id: string | undefined,
  binding: PlaintextBinding,
  sender_email: string,
): Promise<void> {
  const identity_key = await get_cached_ratchet_sender_key(dedupe_key, binding);

  if (!identity_key) return;

  const standing = await first_contact_standing(
    sender_email.trim().toLowerCase(),
    identity_key,
  );

  if (standing !== "pending") return;

  mark_unconfirmed_sender_plaintext(plaintext, dedupe_key);

  if (get_message_sender_identity(message_id ?? dedupe_key) === "verified") {
    record_message_sender_identity(message_id ?? dedupe_key, "unverified");
  }
}
