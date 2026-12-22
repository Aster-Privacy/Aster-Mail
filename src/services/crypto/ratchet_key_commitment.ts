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
import { array_to_base64, canonical_base64_to_array } from "./base64";
import { constant_time_equals } from "./auth_salt_guard";
import { is_ratchet_key_commitment_required } from "./crypto_enforcement_policy";

import { HASH_ALG } from "@/services/crypto/constants";

export const KEY_COMMITMENT_LABEL = "aster-ratchet-key-commit-v1";
export const KEY_COMMITMENT_LEN = 32;
const ENCODED_COMMITMENT_MAX_LEN = 48;
const COMMITTED_HANDSHAKE_VERSION = 5;
const COMMITTED_HEADER_VERSION = 3;

export class KeyCommitmentMismatchError extends Error {
  constructor() {
    super("Ratchet key commitment mismatch");
    this.name = "KeyCommitmentMismatchError";
  }
}

async function derive_commitment_bytes(
  message_key: Uint8Array,
): Promise<Uint8Array> {
  const key_material = await crypto.subtle.importKey(
    "raw",
    message_key,
    "HKDF",
    false,
    ["deriveBits"],
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      salt: new Uint8Array(32),
      info: new TextEncoder().encode(KEY_COMMITMENT_LABEL),
      hash: HASH_ALG,
    },
    key_material,
    KEY_COMMITMENT_LEN * 8,
  );

  return new Uint8Array(derived);
}

export async function derive_key_commitment(
  message_key: Uint8Array,
): Promise<string> {
  return array_to_base64(await derive_commitment_bytes(message_key));
}

export function decode_key_commitment(encoded: unknown): Uint8Array {
  if (
    typeof encoded !== "string" ||
    encoded.length > ENCODED_COMMITMENT_MAX_LEN
  ) {
    throw new KeyCommitmentMismatchError();
  }

  const bytes = canonical_base64_to_array(encoded);

  if (!bytes || bytes.length !== KEY_COMMITMENT_LEN) {
    throw new KeyCommitmentMismatchError();
  }

  return bytes;
}

export async function assert_key_commitment(
  message_key: Uint8Array,
  encoded: unknown,
): Promise<void> {
  const claimed = decode_key_commitment(encoded);
  const expected = await derive_commitment_bytes(message_key);

  if (!constant_time_equals(expected, claimed)) {
    throw new KeyCommitmentMismatchError();
  }
}

export function check_required_commitment(data: {
  x3dh_v?: number;
  header?: { v?: number };
  kc?: string;
}): void {
  if (!is_ratchet_key_commitment_required()) return;
  if (
    (data.x3dh_v ?? 0) < COMMITTED_HANDSHAKE_VERSION &&
    (data.header?.v ?? 1) < COMMITTED_HEADER_VERSION
  ) {
    return;
  }

  decode_key_commitment(data.kc);
}
