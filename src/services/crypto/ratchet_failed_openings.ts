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
import type { EncryptedMessage, RatchetState } from "./double_ratchet";

import { sha256 } from "@noble/hashes/sha256";

import { array_to_base64 } from "./base64";

const MAX_FAILED_OPENINGS = 512;

const failed_openings = new Map<string, Error>();

export function opening_attempt_key(
  state: RatchetState,
  message: EncryptedMessage,
): string {
  const { header } = message;

  return [
    state.dh_keypair.public_key,
    state.dh_remote_public,
    state.send_message_number,
    state.recv_message_number,
    state.previous_chain_length,
    state.skipped_message_keys.length,
    state.updated_at,
    header.dh_public,
    header.previous_chain_length,
    header.message_number,
    header.v,
    header.sb,
    message.nonce,
    array_to_base64(sha256(new TextEncoder().encode(message.ciphertext))),
  ].join("|");
}

export function failed_opening(attempt: string): Error | undefined {
  return failed_openings.get(attempt);
}

export function remember_failed_opening(attempt: string, error: Error): void {
  failed_openings.delete(attempt);
  failed_openings.set(attempt, error);

  while (failed_openings.size > MAX_FAILED_OPENINGS) {
    failed_openings.delete(failed_openings.keys().next().value!);
  }
}
