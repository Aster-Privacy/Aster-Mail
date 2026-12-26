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
import type { EncryptedVault } from "./key_manager";

import { describe, expect, it } from "vitest";
import { p256 } from "@noble/curves/nist.js";

import {
  MAX_ENTRY_ENDORSEMENTS,
  sign_address_entry,
  verify_address_entry,
} from "./address_identity_entry";
import { array_to_base64, base64_to_array } from "./base64";

const ADDRESS = "dana@customer.example";
const SIGNATURE_LEN = 64;
const ENDORSEMENT_LEN = 129;

function base64url(bytes: Uint8Array): string {
  return array_to_base64(bytes)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

function fixed_bytes(fill: number, length: number): Uint8Array {
  return Uint8Array.from({ length }, (_, i) => (fill + i * 7) & 0xff);
}

function fixed_key(fill: number): { jwk: string; public_key: string } {
  const scalar = fixed_bytes(fill, 32);
  const point = p256.getPublicKey(scalar, false);

  return {
    jwk: JSON.stringify({
      kty: "EC",
      crv: "P-256",
      d: base64url(scalar),
      x: base64url(point.slice(1, 33)),
      y: base64url(point.slice(33, 65)),
      ext: true,
      key_ops: ["deriveBits"],
    }),
    public_key: array_to_base64(point),
  };
}

function vault_after(rotations: number): EncryptedVault {
  const identity = fixed_key(11);
  const signed_prekey = fixed_key(23);

  return {
    ratchet_identity_key: identity.jwk,
    ratchet_identity_public: identity.public_key,
    ratchet_signed_prekey: signed_prekey.jwk,
    ratchet_signed_prekey_public: signed_prekey.public_key,
    ratchet_pq_identity_seed: array_to_base64(fixed_bytes(53, 64)),
    ratchet_previous_keys: Array.from({ length: rotations }, (_, i) => {
      const previous = fixed_key(60 + i);

      return {
        ratchet_identity_key: previous.jwk,
        ratchet_identity_public: previous.public_key,
        ratchet_signed_prekey: signed_prekey.jwk,
        ratchet_signed_prekey_public: signed_prekey.public_key,
      };
    }),
  } as unknown as EncryptedVault;
}

function extended(signature: string, blocks: Uint8Array[]): string {
  return array_to_base64(
    Uint8Array.from([
      ...base64_to_array(signature),
      ...blocks.flatMap((block) => [...block]),
    ]),
  );
}

describe("the number of earlier keys in an address entry", () => {
  it("accepts an entry signed after more rotations than it can list", () => {
    const entry = sign_address_entry(
      vault_after(MAX_ENTRY_ENDORSEMENTS + 3),
      ADDRESS,
    )!;
    const verified = verify_address_entry(ADDRESS, entry);

    expect(verified.valid).toBe(true);
    expect(verified.endorsers).toHaveLength(MAX_ENTRY_ENDORSEMENTS);
  });

  it("refuses a full entry with one more block", () => {
    const entry = sign_address_entry(
      vault_after(MAX_ENTRY_ENDORSEMENTS),
      ADDRESS,
    )!;
    const first_block = base64_to_array(entry.signed_prekey_signature).slice(
      SIGNATURE_LEN,
      SIGNATURE_LEN + ENDORSEMENT_LEN,
    );

    expect(verify_address_entry(ADDRESS, entry).valid).toBe(true);
    expect(
      verify_address_entry(ADDRESS, {
        ...entry,
        signed_prekey_signature: extended(entry.signed_prekey_signature, [
          first_block,
        ]),
      }),
    ).toEqual({ valid: false, endorsers: [] });
  });

  it("refuses an entry padded with blocks that verify nothing", () => {
    const entry = sign_address_entry(vault_after(1), ADDRESS)!;
    const filler = Array.from(
      { length: MAX_ENTRY_ENDORSEMENTS },
      () => new Uint8Array(ENDORSEMENT_LEN),
    );

    expect(verify_address_entry(ADDRESS, entry).endorsers).toHaveLength(1);
    expect(
      verify_address_entry(ADDRESS, {
        ...entry,
        signed_prekey_signature: extended(
          entry.signed_prekey_signature,
          filler,
        ),
      }),
    ).toEqual({ valid: false, endorsers: [] });
  });
});
