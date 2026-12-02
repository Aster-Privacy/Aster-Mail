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
import type { SerializedState } from "./double_ratchet";

import { base64_to_array } from "./base64";
import { MAX_RECEIVED_CHAINS } from "./ratchet_received_chains";

export const MAX_HEADER_COUNTER = 0x7fffffff;
export const MAX_TOTAL_SKIPPED_KEYS = 2000;

const PUBLIC_KEY_LEN = 65;
const SYMMETRIC_KEY_LEN = 32;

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

  try {
    return base64_to_array(value).length === length;
  } catch {
    return false;
  }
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
    is_finite_number(value.timestamp)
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
    is_string(keypair.secret_key) &&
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
    is_optional(state.updated_at, is_finite_number) &&
    is_optional(state.bootstrap, is_record) &&
    is_optional(state.remote_identity_key, is_string) &&
    is_optional(state.header_bound, is_boolean) &&
    is_optional(state.weak_bootstrap, is_boolean) &&
    is_optional(state.account_unbound, is_boolean) &&
    is_optional(state.session_binding, is_string)
  );
}
