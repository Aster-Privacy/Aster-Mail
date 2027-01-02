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
export const SENDER_HISTORY_PREFIX = "ratchet_sender_identity_history_";
export const SENDER_HISTORY_SOURCE_PREFIX = "ratchet_sender_identity_source_";
export const WEAK_BOOTSTRAP_FLOOR_PREFIX = "ratchet_weak_bootstrap_floor_";
export const IDENTITY_PIN_PREFIX = "ratchet_identity_pin_";
export const IDENTITY_CHANGE_PREFIX = "ratchet_identity_change_";
export const OWNER_KEY_PIN_PREFIX = "ratchet_owner_key_pin_";
export const OWNER_KEY_EVIDENCE_PREFIX = "ratchet_owner_key_evidence_";
export const IDENTITY_UNTRUSTED_PREFIX = "ratchet_identity_untrusted_";
export const ACCEPTED_BUNDLE_PREFIX = "ratchet_accepted_bundle_";
export const FIRST_CONTACT_PREFIX = "ratchet_first_contact_";
export const LANE_SENDER_PIN_PREFIX = "ratchet_lane_sender_pin_";
export const LANE_KEY_PIN_PREFIX = "ratchet_lane_key_pin_";
export const LANE_SEEN_PREFIX = "ratchet_lane_seen_";
export const LANE_REPLAY_QUEUE_PREFIX = "lane_replay_queue_";
export const BOOTSTRAP_SEEN_PREFIX = "ratchet_bootstrap_seen_";
export const SESSION_OPENED_PREFIX = "ratchet_session_opened_";
export const DELIVERY_LOG_PREFIX = "ratchet_delivery_log_";
export const PIN_SPELLINGS_PREFIX = "ratchet_pin_spellings_";
export const RATCHET_STATE_PREFIX = "ratchet_state_";
export const RATCHET_PLAINTEXT_PREFIX = "ratchet_plaintext_";
export const ESCROW_COPY_PREFIX = "ratchet_escrow_copy_";
export const ESCROW_WAITING_PREFIX = "ratchet_escrow_waiting_";
export const RATCHET_SYNC_FLOOR_PREFIX = "ratchet_sync_floor_";
export const RATCHET_SYNC_SEALED_PREFIX = "ratchet_sync_sealed_";
export const PQ_RECONCILER_LIMITS_PREFIX = "pq_reconciler_limits_";
export const SAFETY_NUMBER_VERIFIED_PREFIX = "safety_number_verified_";
export const EXTERNAL_ROUTE_PREFIX = "ratchet_external_route_";
export const HANDSHAKE_DOWNGRADE_PREFIX = "ratchet_handshake_downgrade_";
export const OWN_ADDRESSES_PREFIX = "own_addresses_";

export const CONTACT_KEY_PREFIXES: readonly string[] = [
  SENDER_HISTORY_PREFIX,
  SENDER_HISTORY_SOURCE_PREFIX,
  WEAK_BOOTSTRAP_FLOOR_PREFIX,
  IDENTITY_PIN_PREFIX,
  IDENTITY_CHANGE_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  OWNER_KEY_EVIDENCE_PREFIX,
  IDENTITY_UNTRUSTED_PREFIX,
  ACCEPTED_BUNDLE_PREFIX,
  FIRST_CONTACT_PREFIX,
  LANE_SENDER_PIN_PREFIX,
  LANE_KEY_PIN_PREFIX,
  LANE_SEEN_PREFIX,
  BOOTSTRAP_SEEN_PREFIX,
  SESSION_OPENED_PREFIX,
  DELIVERY_LOG_PREFIX,
  PIN_SPELLINGS_PREFIX,
  ESCROW_COPY_PREFIX,
  RATCHET_SYNC_FLOOR_PREFIX,
  SAFETY_NUMBER_VERIFIED_PREFIX,
  EXTERNAL_ROUTE_PREFIX,
  HANDSHAKE_DOWNGRADE_PREFIX,
  OWN_ADDRESSES_PREFIX,
];

export const SESSION_DATA_PREFIXES: readonly string[] = [
  RATCHET_STATE_PREFIX,
  RATCHET_PLAINTEXT_PREFIX,
  ESCROW_WAITING_PREFIX,
  RATCHET_SYNC_SEALED_PREFIX,
  PQ_RECONCILER_LIMITS_PREFIX,
];

export const SCOPED_PREFIXES: readonly string[] = [
  ...CONTACT_KEY_PREFIXES,
  ...SESSION_DATA_PREFIXES,
];

const ACCOUNT_ID =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const ACCOUNT_SCOPED_BODY = new RegExp(`^(${ACCOUNT_ID.source})_`, "i");

export function storage_entry_owner(name: string): string | null {
  const prefix = SCOPED_PREFIXES.find((candidate) =>
    name.startsWith(candidate),
  );
  const owner = prefix
    ? ACCOUNT_SCOPED_BODY.exec(name.slice(prefix.length))?.[1]
    : ACCOUNT_ID.exec(name)?.[0];

  return owner?.toLowerCase() ?? null;
}
