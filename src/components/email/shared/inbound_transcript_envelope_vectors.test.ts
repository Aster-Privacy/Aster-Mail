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

import { describe, it, expect } from "vitest";

import {
  decrypt_inbound_pq_hybrid,
  inbound_owner_bytes,
} from "./decrypt_envelope";

import vectors from "@/tests/fixtures/inbound_transcript_envelope_vectors.json";

function b64_to_bytes(value: string): Uint8Array {
  const binary = atob(value);
  const out = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }

  return out;
}

function bytes_to_b64url(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function recipient_identity_jwk(point_override?: Uint8Array): string {
  const scalar = b64_to_bytes(vectors.recipient_p256_private_scalar_b64);
  const point =
    point_override ?? b64_to_bytes(vectors.recipient_p256_public_sec1_b64);

  return JSON.stringify({
    kty: "EC",
    crv: "P-256",
    d: bytes_to_b64url(scalar),
    x: bytes_to_b64url(point.slice(1, 33)),
    y: bytes_to_b64url(point.slice(33, 65)),
    ext: true,
  });
}

function owner(): Uint8Array {
  const bytes = inbound_owner_bytes(vectors.bound_owner_user_id);

  if (!bytes) throw new Error("vector owner id did not parse");

  return bytes;
}

function envelope(): Uint8Array {
  return b64_to_bytes(vectors.pq_transcript.envelope_b64);
}

function open_pq(
  enc: Uint8Array,
  owner_bytes: Uint8Array | null,
  pq_secret_b64: string = vectors.recipient_ml_kem768_decapsulation_key_b64,
): Promise<Uint8Array | null> {
  return decrypt_inbound_pq_hybrid(
    enc,
    b64_to_bytes(vectors.pq_transcript.nonce_b64),
    recipient_identity_jwk(),
    pq_secret_b64,
    owner_bytes,
  );
}

describe("transcript-bound inbound envelope cross-language vectors", () => {
  it("matches the backend wire layout", () => {
    const enc = envelope();

    expect(enc[0]).toBe(0x07);
    expect(enc[1]).toBe(0x04);
    expect(enc.length).toBeGreaterThan(1 + 65 + 1088 + 16);
  });

  it("decrypts a marker 0x07 envelope for its owner", async () => {
    const plain = await open_pq(envelope(), owner());

    expect(plain).not.toBeNull();
    expect(new TextDecoder().decode(plain as Uint8Array)).toBe(
      vectors.plaintext_utf8,
    );
  });

  it("does not open the envelope for another account or without one", async () => {
    expect(await open_pq(envelope(), new Uint8Array(16).fill(0x11))).toBeNull();
    expect(await open_pq(envelope(), null)).toBeNull();
  });

  it("does not open the envelope relabeled as an older format", async () => {
    for (const marker of [0x04, 0x06]) {
      const enc = envelope();

      enc[0] = marker;

      expect(await open_pq(enc, owner())).toBeNull();
      expect(await open_pq(enc, null)).toBeNull();
    }
  });

  it("rejects an altered ciphertext, kem ciphertext, or ephemeral key", async () => {
    for (const index of [envelope().length - 1, 1 + 65 + 10, 40]) {
      const enc = envelope();

      enc[index] ^= 0x01;

      expect(await open_pq(enc, owner())).toBeNull();
    }
  });

  it("rejects a decapsulation key of the wrong length", async () => {
    const secret = b64_to_bytes(
      vectors.recipient_ml_kem768_decapsulation_key_b64,
    );
    let binary = "";

    for (const byte of secret.slice(0, 2399)) {
      binary += String.fromCharCode(byte);
    }

    expect(await open_pq(envelope(), owner(), btoa(binary))).toBeNull();
  });

  it("opens the envelope with a private-only identity key", async () => {
    const compact = JSON.parse(recipient_identity_jwk()) as JsonWebKey;

    delete compact.x;
    delete compact.y;

    const plain = await decrypt_inbound_pq_hybrid(
      envelope(),
      b64_to_bytes(vectors.pq_transcript.nonce_b64),
      JSON.stringify(compact),
      vectors.recipient_ml_kem768_decapsulation_key_b64,
      owner(),
    );

    expect(plain).not.toBeNull();
    expect(new TextDecoder().decode(plain as Uint8Array)).toBe(
      vectors.plaintext_utf8,
    );
  });

  it("binds the recipient public point into the key", async () => {
    const point = b64_to_bytes(vectors.recipient_p256_public_sec1_b64);
    const other = new Uint8Array(point);

    other[64] ^= 0x01;

    const plain = await decrypt_inbound_pq_hybrid(
      envelope(),
      b64_to_bytes(vectors.pq_transcript.nonce_b64),
      recipient_identity_jwk(other),
      vectors.recipient_ml_kem768_decapsulation_key_b64,
      owner(),
    );

    expect(plain).toBeNull();
  });
});
