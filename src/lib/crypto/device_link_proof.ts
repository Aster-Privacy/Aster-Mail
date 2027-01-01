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
import type { envelope_recipient } from "./device_envelope";

import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { concatBytes, randomBytes } from "@noble/hashes/utils.js";

export const PROOF_CODE_LENGTH = 16;
export const LINK_SECRET_BYTES = 32;

const PROOF_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const PROOF_KDF_ITERATIONS = 600_000;
const PROOF_KEY_BYTES = 32;
const PROOF_NONCE_BYTES = 24;
const PROOF_LABEL = new TextEncoder().encode("astermail-device-link-proof-v1");
const SALT_TAG = Uint8Array.of(0);
const NONCE_TAG = Uint8Array.of(1);
const PAYLOAD_TAG = Uint8Array.of(2);
const LINK_CODE_PATTERN = /^[A-Z0-9]{8}$/;

export type link_proof_source =
  { kind: "secret"; secret: Uint8Array } | { kind: "code"; code: string };

export interface link_proof {
  link_code: string;
  source: link_proof_source;
}

export function generate_proof_code(): string {
  const code = Array.from(
    randomBytes(PROOF_CODE_LENGTH),
    (byte) => PROOF_CODE_ALPHABET[byte % PROOF_CODE_ALPHABET.length],
  ).join("");

  return format_proof_code(code);
}

export function format_proof_code(raw: string): string {
  const kept = [...raw.toUpperCase()]
    .filter((char) => PROOF_CODE_ALPHABET.includes(char))
    .slice(0, PROOF_CODE_LENGTH)
    .join("");

  return kept.match(/.{1,4}/g)?.join("-") ?? "";
}

export function normalize_proof_code(raw: string): string | null {
  const code = raw.toUpperCase().replace(/[\s-]/g, "");

  if (code.length !== PROOF_CODE_LENGTH) return null;

  return [...code].every((char) => PROOF_CODE_ALPHABET.includes(char))
    ? code
    : null;
}

function encode_link_code(raw: string): Uint8Array {
  const code = raw.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

  if (!LINK_CODE_PATTERN.test(code)) throw new Error("link code size");

  return new TextEncoder().encode(code);
}

export async function derive_link_proof_key(
  proof: link_proof,
  recipient: envelope_recipient,
): Promise<Uint8Array> {
  const salt = sha256(
    concatBytes(
      PROOF_LABEL,
      SALT_TAG,
      encode_link_code(proof.link_code),
      recipient.ed25519_pk,
      recipient.mlkem_pk,
      recipient.x25519_pk,
    ),
  );

  if (proof.source.kind === "secret") {
    if (proof.source.secret.length !== LINK_SECRET_BYTES) {
      throw new Error("link secret size");
    }

    return hmac(sha256, proof.source.secret, salt);
  }

  const code = normalize_proof_code(proof.source.code);

  if (!code) throw new Error("proof code size");

  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(code),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: new Uint8Array(salt),
      iterations: PROOF_KDF_ITERATIONS,
    },
    base,
    PROOF_KEY_BYTES * 8,
  );

  return new Uint8Array(bits);
}

export function link_proof_nonce(
  key: Uint8Array,
  link_code: string,
  transcript: Uint8Array,
  shared_secrets: Uint8Array,
  plaintext: Uint8Array,
): Uint8Array {
  return hmac(
    sha256,
    key,
    concatBytes(
      PROOF_LABEL,
      NONCE_TAG,
      encode_link_code(link_code),
      transcript,
      hmac(
        sha256,
        shared_secrets,
        concatBytes(PROOF_LABEL, PAYLOAD_TAG, plaintext),
      ),
    ),
  ).slice(0, PROOF_NONCE_BYTES);
}
