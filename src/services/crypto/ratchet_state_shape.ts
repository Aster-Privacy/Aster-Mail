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

import { canonical_base64_to_array } from "./base64";
import { MAX_RECEIVED_CHAINS } from "./ratchet_received_chains";

export const MAX_HEADER_COUNTER = 0x7fffffff;
export const MAX_TOTAL_SKIPPED_KEYS = 2000;

const PUBLIC_KEY_LEN = 65;
const SYMMETRIC_KEY_LEN = 32;
const SESSION_BINDING_LEN = 32;
const P256_ORDER = BigInt(
  "0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551",
);

export function clone_state(state: RatchetState): RatchetState {
  return {
    dh_keypair: { ...state.dh_keypair },
    dh_remote_public: state.dh_remote_public,
    root_key: state.root_key,
    chain_key_send: state.chain_key_send,
    chain_key_recv: state.chain_key_recv,
    send_message_number: state.send_message_number,
    recv_message_number: state.recv_message_number,
    previous_chain_length: state.previous_chain_length,
    epoch: state.epoch ?? 0,
    skipped_message_keys: state.skipped_message_keys.map((k) => ({ ...k })),
    received_chains: state.received_chains?.map((c) => ({ ...c })),
    version: state.version,
    dirty_since_sync: state.dirty_since_sync,
    created_at: state.created_at,
    built_at: state.built_at,
    updated_at: state.updated_at,
    bootstrap: state.bootstrap ? { ...state.bootstrap } : undefined,
    remote_identity_key: state.remote_identity_key,
    header_bound: state.header_bound,
    key_committed: state.key_committed,
    weak_bootstrap: state.weak_bootstrap,
    weak_gap_only: state.weak_gap_only,
    peer_answered: state.peer_answered,
    account_unbound: state.account_unbound,
    unconfirmed_start: state.unconfirmed_start,
    session_binding: state.session_binding,
    reply_binding: state.reply_binding ? { ...state.reply_binding } : undefined,
    reply_bundle_checked_at: state.reply_bundle_checked_at,
  };
}

export function is_header_counter(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= MAX_HEADER_COUNTER
  );
}

function is_record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function is_optional(
  value: unknown,
  check: (inner: unknown) => boolean,
): boolean {
  return value === undefined || value === null || check(value);
}

function is_string(value: unknown): value is string {
  return typeof value === "string";
}

function is_sized_key(value: unknown, length: number): boolean {
  if (typeof value !== "string") return false;

  return canonical_base64_to_array(value)?.length === length;
}

function is_p256_scalar(bytes: Uint8Array): boolean {
  let scalar = BigInt(0);

  for (const byte of bytes) {
    scalar = (scalar << BigInt(8)) | BigInt(byte);
  }

  return scalar > BigInt(0) && scalar < P256_ORDER;
}

function is_jwk_secret(value: string): boolean {
  try {
    const jwk: unknown = JSON.parse(value);

    return is_record(jwk) && is_string(jwk.d) && jwk.d.length > 0;
  } catch {
    return false;
  }
}

function is_dh_secret(value: unknown): boolean {
  if (typeof value !== "string") return false;

  if (value.trimStart().startsWith("{")) return is_jwk_secret(value);

  const bytes = canonical_base64_to_array(value);

  return bytes?.length === SYMMETRIC_KEY_LEN && is_p256_scalar(bytes);
}

export function is_session_binding(value: unknown): boolean {
  return is_sized_key(value, SESSION_BINDING_LEN);
}

const BOOTSTRAP_STRING_FIELDS = [
  "pq_ciphertext",
  "sender_identity_key",
  "recipient_identity_key",
  "recipient_pq_identity_key",
  "initiator_fingerprint",
];
const BOOTSTRAP_NUMBER_FIELDS = [
  "pq_key_id",
  "x3dh_version",
  "one_time_prekey_id",
];

function is_bootstrap(value: unknown): boolean {
  if (!is_record(value) || !is_string(value.ephemeral_key)) return false;

  const id = value.signed_prekey_id;

  return (
    BOOTSTRAP_STRING_FIELDS.every((field) =>
      is_optional(value[field], is_string),
    ) &&
    BOOTSTRAP_NUMBER_FIELDS.every((field) =>
      is_optional(value[field], is_finite_number),
    ) &&
    is_optional(value.recipient_pq_signed, is_boolean) &&
    (id === undefined || id === null || is_string(id) || is_finite_number(id))
  );
}

function is_reply_binding(value: unknown): boolean {
  return (
    is_record(value) &&
    is_string(value.own_identity_key) &&
    is_string(value.peer_identity_key) &&
    is_finite_number(value.x3dh_version) &&
    is_boolean(value.pq_used)
  );
}

function is_nullable_key(value: unknown, length: number): boolean {
  return value === null || is_sized_key(value, length);
}

function is_boolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function is_finite_number(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function is_epoch(value: unknown): boolean {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function is_skipped_key(value: unknown): boolean {
  return (
    is_record(value) &&
    is_sized_key(value.dh_public, PUBLIC_KEY_LEN) &&
    is_header_counter(value.message_number) &&
    is_sized_key(value.message_key, SYMMETRIC_KEY_LEN) &&
    is_finite_number(value.timestamp) &&
    is_optional(value.replayed, is_boolean)
  );
}

function is_received_chain(value: unknown): boolean {
  return (
    is_record(value) &&
    is_sized_key(value.dh_public, PUBLIC_KEY_LEN) &&
    is_header_counter(value.next)
  );
}

function is_received_chain_list(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.length <= MAX_RECEIVED_CHAINS &&
    value.every(is_received_chain)
  );
}

export function is_valid_serialized_state(
  data: unknown,
): data is SerializedState {
  if (!is_record(data) || !is_string(data.conversation_id)) return false;

  const state = data.state;

  if (!is_record(state)) return false;

  const keypair = state.dh_keypair;
  const skipped = state.skipped_message_keys;

  return (
    is_record(keypair) &&
    is_sized_key(keypair.public_key, PUBLIC_KEY_LEN) &&
    is_dh_secret(keypair.secret_key) &&
    is_nullable_key(state.dh_remote_public, PUBLIC_KEY_LEN) &&
    is_sized_key(state.root_key, SYMMETRIC_KEY_LEN) &&
    is_nullable_key(state.chain_key_send, SYMMETRIC_KEY_LEN) &&
    is_nullable_key(state.chain_key_recv, SYMMETRIC_KEY_LEN) &&
    is_header_counter(state.send_message_number) &&
    is_header_counter(state.recv_message_number) &&
    is_header_counter(state.previous_chain_length) &&
    is_optional(state.epoch, is_epoch) &&
    Array.isArray(skipped) &&
    skipped.length <= MAX_TOTAL_SKIPPED_KEYS &&
    skipped.every(is_skipped_key) &&
    is_optional(state.received_chains, is_received_chain_list) &&
    is_optional(state.version, is_finite_number) &&
    is_optional(state.dirty_since_sync, is_boolean) &&
    is_optional(state.created_at, is_finite_number) &&
    is_optional(state.built_at, is_finite_number) &&
    is_optional(state.updated_at, is_finite_number) &&
    is_optional(state.bootstrap, is_bootstrap) &&
    is_optional(state.remote_identity_key, is_string) &&
    is_optional(state.header_bound, is_boolean) &&
    is_optional(state.key_committed, is_boolean) &&
    is_optional(state.weak_bootstrap, is_boolean) &&
    is_optional(state.weak_gap_only, is_boolean) &&
    is_optional(state.peer_answered, is_boolean) &&
    is_optional(state.account_unbound, is_boolean) &&
    is_optional(state.unconfirmed_start, is_boolean) &&
    is_optional(state.session_binding, is_session_binding) &&
    is_optional(state.reply_binding, is_reply_binding) &&
    is_optional(state.reply_bundle_checked_at, is_finite_number)
  );
}
