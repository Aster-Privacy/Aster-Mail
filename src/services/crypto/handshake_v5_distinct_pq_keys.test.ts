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
import { describe, expect, it, vi } from "vitest";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { p256 } from "@noble/curves/nist.js";
import { hkdf } from "@noble/hashes/hkdf.js";
import { sha256 } from "@noble/hashes/sha2.js";

const OPK_D = "AwoRGB8mLTQ7QklQV15lbHN6gYiPlp2kq7K5wMfO1dw";
const IK_SEED = new Uint8Array(64).map((_, i) => (i * 13 + 5) & 0xff);
const OPK_SEED = new Uint8Array(64).map((_, i) => (i * 29 + 11) & 0xff);

vi.mock("./crypto_enforcement_policy", async (import_original) => ({
  ...(await import_original<typeof import("./crypto_enforcement_policy")>()),
  is_pqxdh_transcript_binding_enabled: () => true,
}));

vi.mock("./one_time_prekey_watch", () => ({
  judge_one_time_prekey_offer: vi.fn(async () => "never_offered"),
}));

vi.mock("./pq_secret_reconciler", () => ({
  handle_missing_pq_secret: vi.fn(async () => {}),
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(),
  encrypted_set: vi.fn(),
  encrypted_delete: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
  get_vault_from_memory: vi.fn(() => null),
}));

vi.mock("./pq_prekey_store", async () => {
  const { ml_kem768: kem } = await import("@noble/post-quantum/ml-kem.js");
  const keypair = kem.keygen(
    new Uint8Array(64).map((_, i) => (i * 29 + 11) & 0xff),
  );

  return {
    load_pq_secret: vi.fn(async () => new Uint8Array(keypair.secretKey)),
    refuse_used_pq_prekey: vi.fn(async () => false),
  };
});

vi.mock("./ec_prekey_consumed", async (import_original) => ({
  ...(await import_original<typeof import("./ec_prekey_consumed")>()),
  load_unused_ec_one_time_secret: async (key_id: number) =>
    (await import("./ec_prekey_store")).load_ec_one_time_secret(key_id, true),
}));

vi.mock("./ec_prekey_store", () => ({
  load_ec_one_time_secret: vi.fn(async () => ({
    kty: "EC",
    crv: "P-256",
    d: "AwoRGB8mLTQ7QklQV15lbHN6gYiPlp2kq7K5wMfO1dw",
  })),
}));

import { encode_fields } from "./handshake_encoding";
import { X3DH_VERSION_ACCOUNT_BOUND, receive_handshake } from "./x3dh";

const RECEIVER_IDENTITY_JWK: JsonWebKey = {
  kty: "EC",
  crv: "P-256",
  d: "S-TtOFuUV4kV3U_6iwvv7w_2FsCMvB2JJAP2qEHWENc",
  x: "pV5xYiD-maXwHlWFdNcTXU29RbWx7B2M-emR-q5SWkg",
  y: "49TZk81Zt_rBFqwpi_u3egcVqAoeqoAMliPxQTxFxC4",
};
const RECEIVER_SIGNED_PREKEY_JWK: JsonWebKey = {
  kty: "EC",
  crv: "P-256",
  d: "_964242B7JrwBFGRDZSqeWB-34nP1X8JeFrM_kcb2h8",
  x: "PbTXUe1njdNErFScycKZY__RMrTM8lnPkIK8XPmMjRg",
  y: "IgTYHpcXHehrOpf9cUy8sk9Pl6Xi4-JuPtkA-ZiK1Cc",
};
const SENDER_IDENTITY_RAW_B64 =
  "BN8n2kbWCqaAzmq3WZqLmpl2H7G6DM2o8LP4z0ZA6DWEkVAiEcrDMyM/SF0M6g4KvkIGKE52GkieLoXBCXfcGbs=";
const SENDER_EPHEMERAL_RAW_B64 =
  "BDfQMwe0A3dW5WScHDZPToNk67qpP/VdQspfEd1zHZwW/IoCDYVRxpWBUF92xIgp85tfr76G3fgbq6w1F8NtXjw=";
const ONE_TIME_PREKEY_ID = 0x01020304;
const PQ_PREKEY_ID = 7;
const INITIATOR_FINGERPRINT = new Uint8Array(20).fill(0xa1);
const RESPONDER_FINGERPRINT = new Uint8Array(20).fill(0xb2);

function from_base64(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
}

function from_base64url(value: string): Uint8Array {
  return from_base64(
    value.replace(/-/g, "+").replace(/_/g, "/") +
      "=".repeat((4 - (value.length % 4)) % 4),
  );
}

function u32(value: number): Uint8Array {
  const out = new Uint8Array(4);

  new DataView(out.buffer).setUint32(0, value, false);

  return out;
}

function raw_public(jwk: JsonWebKey): Uint8Array {
  return p256.getPublicKey(from_base64url(jwk.d ?? ""), false);
}

function ecdh(private_d: string, public_raw: Uint8Array): Uint8Array {
  return p256
    .getSharedSecret(from_base64url(private_d), public_raw, true)
    .slice(1);
}

const pq_identity = ml_kem768.keygen(IK_SEED);
const pq_one_time = ml_kem768.keygen(OPK_SEED);
const kem = ml_kem768.encapsulate(
  pq_one_time.publicKey,
  new Uint8Array(32).map((_, i) => (i * 17 + 9) & 0xff),
);

function spec_secret(ik_key: Uint8Array, opk_key: Uint8Array): Uint8Array {
  const ik_a = from_base64(SENDER_IDENTITY_RAW_B64);
  const ek = from_base64(SENDER_EPHEMERAL_RAW_B64);
  const transcript = encode_fields([
    new TextEncoder().encode("aster/handshake/transcript/v5"),
    Uint8Array.of(5),
    INITIATOR_FINGERPRINT,
    RESPONDER_FINGERPRINT,
    ik_a,
    raw_public(RECEIVER_IDENTITY_JWK),
    raw_public(RECEIVER_SIGNED_PREKEY_JWK),
    ek,
    u32(ONE_TIME_PREKEY_ID),
    p256.getPublicKey(from_base64url(OPK_D), false),
    sha256(ik_key),
    u32(PQ_PREKEY_ID),
    sha256(opk_key),
    sha256(kem.cipherText),
  ]);
  const ikm = encode_fields([
    ecdh(RECEIVER_SIGNED_PREKEY_JWK.d ?? "", ik_a),
    ecdh(RECEIVER_IDENTITY_JWK.d ?? "", ek),
    ecdh(RECEIVER_SIGNED_PREKEY_JWK.d ?? "", ek),
    ecdh(OPK_D, ek),
    kem.sharedSecret,
    transcript,
  ]);

  return hkdf(
    sha256,
    ikm,
    new Uint8Array(32),
    new TextEncoder().encode("Aster Mail_PQXDH_v5"),
    32,
  );
}

describe("handshake v5 with distinct post-quantum keys", () => {
  it("hashes the identity key and the one-time key into their own transcript fields", async () => {
    expect(sha256(pq_identity.publicKey)).not.toEqual(
      sha256(pq_one_time.publicKey),
    );

    const derived = await receive_handshake(
      RECEIVER_IDENTITY_JWK,
      RECEIVER_SIGNED_PREKEY_JWK,
      from_base64(SENDER_IDENTITY_RAW_B64),
      from_base64(SENDER_EPHEMERAL_RAW_B64),
      { pq_ciphertext: kem.cipherText, pq_key_id: PQ_PREKEY_ID },
      null,
      X3DH_VERSION_ACCOUNT_BOUND,
      ONE_TIME_PREKEY_ID,
      {
        initiator_fingerprint: INITIATOR_FINGERPRINT,
        responder_fingerprint: RESPONDER_FINGERPRINT,
        responder_pq_identity: pq_identity.publicKey,
      },
    );
    const expected = spec_secret(pq_identity.publicKey, pq_one_time.publicKey);
    const swapped = spec_secret(pq_one_time.publicKey, pq_identity.publicKey);

    expect(derived.shared_secret).toEqual(expected);
    expect(derived.shared_secret).not.toEqual(swapped);
  });
});
