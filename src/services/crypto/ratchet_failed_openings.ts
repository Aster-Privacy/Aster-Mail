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

import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64 } from "./base64";

const MAX_FAILED_OPENINGS = 512;
const FAILED_OPENING_TTL_MS = 60_000;

const failed_openings = new Map<string, { error: Error; at: number }>();

function digest_text(parts: (string | number | null | undefined)[]): string {
  return array_to_base64(
    sha256(new TextEncoder().encode(JSON.stringify(parts))),
  );
}

export function opening_attempt_key(
  state: RatchetState,
  message: EncryptedMessage,
): string {
  const { header } = message;

  return [
    digest_text([
      state.root_key,
      state.chain_key_recv,
      state.dh_keypair.public_key,
      state.dh_remote_public,
    ]),
    digest_text([
      header.dh_public,
      header.previous_chain_length,
      header.message_number,
      header.v,
      header.sb,
      message.nonce,
      message.ciphertext,
      message.kc,
    ]),
  ].join("|");
}

export function failed_opening(attempt: string): Error | undefined {
  const entry = failed_openings.get(attempt);

  if (!entry) return undefined;

  if (Date.now() - entry.at > FAILED_OPENING_TTL_MS) {
    failed_openings.delete(attempt);

    return undefined;
  }

  return entry.error;
}

function is_authentication_failure(error: unknown): error is Error {
  return (
    typeof error === "object" &&
    error !== null &&
    ((error as { name?: unknown }).name === "OperationError" ||
      (error as { name?: unknown }).name === "KeyCommitmentMismatchError")
  );
}

export function remember_failed_opening(attempt: string, error: Error): void {
  if (!is_authentication_failure(error)) return;

  failed_openings.delete(attempt);
  failed_openings.set(attempt, { error, at: Date.now() });

  while (failed_openings.size > MAX_FAILED_OPENINGS) {
    failed_openings.delete(failed_openings.keys().next().value!);
  }
}
