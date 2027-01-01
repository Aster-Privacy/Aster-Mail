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
import type { DoubleRatchet } from "./double_ratchet";
import type { RecoveryLaneBinding } from "./ratchet_recovery_lane";
import type { SenderKeyStanding } from "./sender_key_retirement";

import {
  mark_unauthenticated_plaintext,
  record_message_sender_identity,
} from "./ratchet_verification_status";

export interface RatchetSessionPlaintext {
  owner_fingerprint?: string;
  plaintext: string;
  unauthenticated?: boolean;
  sender_identity_key: string | null;
  archived: boolean;
  weak_bootstrap: boolean;
  strict_weak?: boolean;
  account_unbound: boolean;
  first_contact: boolean;
  key_standing?: SenderKeyStanding;
  session_bound?: boolean;
  session_created_at?: number;
  session_built_at?: number;
  current_session?: boolean;
  below_floor?: boolean;
  starts_session?: boolean;
  unsettled?: boolean;
  lane?: boolean;
  lane_sender?: string;
  sender_unchecked?: boolean;
  unconfirmed_start?: boolean;
}

export interface RecoveredLanePlaintext {
  uncommitted_allowed?: boolean;
  plaintext: string;
  binding: RecoveryLaneBinding;
  opened_with: string;
  conversation_id: string;
  snonce: string;
  sent_at: number;
  committed: boolean;
}

export function session_opening(ratchet: DoubleRatchet, plaintext: string) {
  return {
    plaintext,
    sender_identity_key: ratchet.get_remote_identity_key(),
    archived: false,
    weak_bootstrap: ratchet.is_weak_bootstrap(),
    ...(ratchet.is_strict_weak() ? { strict_weak: true } : {}),
    account_unbound: ratchet.is_account_unbound(),
    session_created_at: ratchet.get_created_at(),
    session_built_at: ratchet.get_built_at(),
    session_bound: ratchet.is_session_bound(),
    ...(ratchet.is_unconfirmed_start() ? { unconfirmed_start: true } : {}),
  };
}

export function opening_marks(opened: RatchetSessionPlaintext) {
  return {
    ...(opened.unsettled
      ? { unsettled: true, session_bound: opened.session_bound }
      : {}),
    ...(opened.weak_bootstrap
      ? { weak_session: opened.session_created_at }
      : {}),
    ...(opened.sender_unchecked ? { sender_unchecked: true } : {}),
  };
}

export function without_proof(
  opened: RatchetSessionPlaintext,
  message_key: string,
): RatchetSessionPlaintext {
  record_message_sender_identity(message_key, "unverified");
  mark_unauthenticated_plaintext(opened.plaintext, message_key);

  return {
    plaintext: opened.plaintext,
    unauthenticated: true,
    sender_identity_key: null,
    archived: opened.archived,
    weak_bootstrap: opened.weak_bootstrap,
    ...(opened.strict_weak ? { strict_weak: true } : {}),
    account_unbound: opened.account_unbound,
    session_created_at: opened.session_created_at,
    session_built_at: opened.session_built_at,
    first_contact: false,
  };
}

export function unproven_opening(
  plaintext: string,
  ratchet: DoubleRatchet,
  message_key: string,
): RatchetSessionPlaintext {
  return without_proof(
    { ...session_opening(ratchet, plaintext), first_contact: false },
    message_key,
  );
}
