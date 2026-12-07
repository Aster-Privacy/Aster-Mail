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
import { describe, it, expect, vi } from "vitest";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

vi.mock("./pq_prekey_store", () => ({
  refuse_used_pq_prekey: vi.fn(async () => false),
  save_pq_secret: vi.fn(async () => undefined),
  load_pq_secret: vi.fn(async () => null),
  delete_pq_secret: vi.fn(async () => undefined),
}));

import {
  PQ_IDENTITY_KEY_ID,
  perform_x3dh_sender,
  receive_handshake,
  type PrekeyBundle,
} from "./x3dh";
import { fingerprint_from_hex } from "./handshake_keys/bundle_signing";

function to_base64(bytes: Uint8Array): string {
  let binary = "";

  bytes.forEach((b) => (binary += String.fromCharCode(b)));

  return btoa(binary);
}

async function p256_pair(): Promise<{ raw: Uint8Array; jwk: JsonWebKey }> {
  const pair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );

  return {
    raw: new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey)),
    jwk: await crypto.subtle.exportKey("jwk", pair.privateKey),
  };
}

async function bundle_with_pq_prekey_id(
  key_id: number,
  with_identity: boolean,
): Promise<PrekeyBundle> {
  const identity = await p256_pair();
  const signed = await p256_pair();

  return {
    kem_identity_key: to_base64(identity.raw),
    signed_prekey: to_base64(signed.raw),
    signed_prekey_signature: "",
    pq_prekey: {
      key_id,
      public_key: to_base64(ml_kem768.keygen().publicKey),
    },
    pq_kem_public_key: with_identity
      ? to_base64(ml_kem768.keygen().publicKey)
      : null,
  };
}

const malformed_ids = [0, -1, 0x80000000, 2 ** 32, 1.5, Number.NaN];

describe("one-time prekey id checks", () => {
  it("falls back to the post-quantum identity key for a malformed one-time id", async () => {
    const sender = await p256_pair();

    for (const key_id of malformed_ids) {
      const result = await perform_x3dh_sender(
        sender.jwk,
        await bundle_with_pq_prekey_id(key_id, true),
      );

      expect(result.pq_key_id).toBe(PQ_IDENTITY_KEY_ID);
      expect(result.pq_ciphertext).toBeInstanceOf(Uint8Array);
    }
  });

  it("skips post-quantum encapsulation when a malformed one-time id has no identity fallback", async () => {
    const sender = await p256_pair();

    for (const key_id of malformed_ids) {
      const result = await perform_x3dh_sender(
        sender.jwk,
        await bundle_with_pq_prekey_id(key_id, false),
      );

      expect(result.pq_key_id).toBeUndefined();
      expect(result.pq_ciphertext).toBeUndefined();
    }
  });

  it("keeps using a well formed one-time id", async () => {
    const sender = await p256_pair();
    const result = await perform_x3dh_sender(
      sender.jwk,
      await bundle_with_pq_prekey_id(0x7fffffff, true),
    );

    expect(result.pq_key_id).toBe(0x7fffffff);
  });

  it("refuses a received handshake that names one-time id zero", async () => {
    const receiver_identity = await p256_pair();
    const receiver_signed = await p256_pair();
    const sender_identity = await p256_pair();
    const sender_ephemeral = await p256_pair();

    await expect(
      receive_handshake(
        receiver_identity.jwk,
        receiver_signed.jwk,
        sender_identity.raw,
        sender_ephemeral.raw,
        { pq_ciphertext: new Uint8Array(1088), pq_key_id: 0 },
      ),
    ).rejects.toThrow("Invalid post-quantum handshake input");
  });
});

describe("owner fingerprint parsing", () => {
  it("accepts 20 and 32 byte fingerprints", () => {
    expect(fingerprint_from_hex("ab".repeat(20))?.length).toBe(20);
    expect(fingerprint_from_hex("cd".repeat(32))?.length).toBe(32);
  });

  it("refuses other lengths and characters", () => {
    for (const hex of [
      "",
      "ab".repeat(19),
      "ab".repeat(21),
      "ab".repeat(31),
      "ab".repeat(33),
      "AB".repeat(20),
      "zz".repeat(20),
    ]) {
      expect(fingerprint_from_hex(hex)).toBeNull();
    }
  });
});
