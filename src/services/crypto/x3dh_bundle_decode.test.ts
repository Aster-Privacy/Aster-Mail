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
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

const pq_secret_table = new Map<number, Uint8Array>();
const load_pq_secret_spy = vi.fn(async (key_id: number) => {
  const v = pq_secret_table.get(key_id);

  return v ? new Uint8Array(v) : null;
});

vi.mock("./pq_prekey_store", () => ({
  refuse_used_pq_prekey: vi.fn(async () => false),
  save_pq_secret: vi.fn(async (key_id: number, sk: Uint8Array) => {
    pq_secret_table.set(key_id, new Uint8Array(sk));
  }),
  load_pq_secret: (key_id: number) => load_pq_secret_spy(key_id),
  delete_pq_secret: vi.fn(async (key_id: number) => {
    pq_secret_table.delete(key_id);
  }),
}));

import { perform_x3dh_sender, type PrekeyBundle } from "./x3dh";
import { BundleUnreadableError } from "./bundle_decode";
import { LaneKeyRecordRefusedError } from "./ratchet_types";

const _KE = ["EC", "DH"].join("");
const _KC = ["P", "256"].join("-");

function array_to_base64(arr: Uint8Array): string {
  let binary = "";

  arr.forEach((b) => (binary += String.fromCharCode(b)));

  return btoa(binary);
}

async function generate_exportable_ke_keypair(): Promise<{
  public_key_raw: Uint8Array;
  secret_key_jwk: JsonWebKey;
}> {
  const keypair = await crypto.subtle.generateKey(
    { name: _KE, namedCurve: _KC },
    true,
    ["deriveBits"],
  );

  return {
    public_key_raw: new Uint8Array(
      await crypto.subtle.exportKey("raw", keypair.publicKey),
    ),
    secret_key_jwk: await crypto.subtle.exportKey("jwk", keypair.privateKey),
  };
}

async function build_parties() {
  const sender_identity = await generate_exportable_ke_keypair();
  const receiver_identity = await generate_exportable_ke_keypair();
  const receiver_signed_prekey = await generate_exportable_ke_keypair();
  const pq_identity = ml_kem768.keygen();

  const bundle: PrekeyBundle = {
    kem_identity_key: array_to_base64(receiver_identity.public_key_raw),
    signed_prekey: array_to_base64(receiver_signed_prekey.public_key_raw),
    signed_prekey_signature: "",
    pq_kem_public_key: array_to_base64(pq_identity.publicKey),
  };

  return {
    sender_identity,
    receiver_identity,
    receiver_signed_prekey,
    pq_identity,
    bundle,
  };
}

const GARBAGE = "!!not*base64!!";

describe("a recipient bundle with an unreadable key", () => {
  beforeEach(() => {
    pq_secret_table.clear();
    load_pq_secret_spy.mockClear();
  });

  it("treats an unreadable post-quantum one-time key as absent", async () => {
    const parties = await build_parties();

    parties.bundle.pq_prekey = { key_id: 77, public_key: GARBAGE };

    const result = await perform_x3dh_sender(
      parties.sender_identity.secret_key_jwk,
      parties.bundle,
    );

    expect(result.pq_mode).toBe("identity");
  });

  it("treats an unreadable one-time key as absent", async () => {
    const parties = await build_parties();

    parties.bundle.x3dh_max_version = 99;
    parties.bundle.ec_one_time_prekey = { key_id: 5, public_key: GARBAGE };

    const result = await perform_x3dh_sender(
      parties.sender_identity.secret_key_jwk,
      parties.bundle,
    );

    expect(result.one_time_prekey_id).toBeUndefined();
  });

  it.each([["kem_identity_key"], ["signed_prekey"]] as const)(
    "refuses the bundle with a typed error when %s is unreadable",
    async (field) => {
      const parties = await build_parties();

      parties.bundle[field] = GARBAGE;

      const error = await perform_x3dh_sender(
        parties.sender_identity.secret_key_jwk,
        parties.bundle,
      ).catch((err: unknown) => err);

      expect(error).toBeInstanceOf(BundleUnreadableError);
      expect(error).toBeInstanceOf(LaneKeyRecordRefusedError);
    },
  );

  it.each([
    ["kem_identity_key", "compressed"],
    ["kem_identity_key", "short"],
    ["signed_prekey", "compressed"],
    ["signed_prekey", "short"],
  ] as const)(
    "refuses the bundle with a typed error when %s is %s",
    async (field, form) => {
      const parties = await build_parties();
      const raw = Uint8Array.from(atob(parties.bundle[field]), (char) =>
        char.charCodeAt(0),
      );
      const changed =
        form === "short"
          ? raw.slice(0, 64)
          : Uint8Array.of(2 + (raw[64] & 1), ...raw.slice(1, 33));

      parties.bundle[field] = array_to_base64(changed);

      const error = await perform_x3dh_sender(
        parties.sender_identity.secret_key_jwk,
        parties.bundle,
      ).catch((err: unknown) => err);

      expect(error).toBeInstanceOf(BundleUnreadableError);
    },
  );
});
