//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { p256 } from "@noble/curves/nist.js";
import { beforeEach, describe, expect, it } from "vitest";

import {
  clear_address_key_set_cache,
  derive_address_key_set,
} from "./address_identity_entry";
import { array_to_base64 } from "./base64";
import { type RatchetKeySet } from "./key_manager_core";

function base64url(bytes: Uint8Array): string {
  return array_to_base64(bytes)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function key_pair(value: number): { jwk: string; public_b64: string } {
  const secret = new Uint8Array(32).fill(value);
  const point = p256.getPublicKey(secret, false);

  return {
    jwk: JSON.stringify({
      kty: "EC",
      crv: "P-256",
      x: base64url(point.slice(1, 33)),
      y: base64url(point.slice(33, 65)),
      d: base64url(secret),
    }),
    public_b64: array_to_base64(point),
  };
}

describe("address key set cache", () => {
  beforeEach(() => clear_address_key_set_cache());

  it("keeps kept sets apart when they differ only in the post-quantum seed", () => {
    const identity = key_pair(1);
    const signed_prekey = key_pair(2);
    const source = (value: number): RatchetKeySet => ({
      ratchet_identity_key: identity.jwk,
      ratchet_identity_public: identity.public_b64,
      ratchet_signed_prekey: signed_prekey.jwk,
      ratchet_signed_prekey_public: signed_prekey.public_b64,
      ratchet_pq_identity_seed: array_to_base64(
        new Uint8Array(64).fill(value),
      ),
    });

    const first = derive_address_key_set(source(3), "alias@aster.cx");
    const second = derive_address_key_set(source(4), "alias@aster.cx");

    expect(first?.ratchet_pq_identity_public).toBeTruthy();
    expect(second?.ratchet_pq_identity_public).not.toBe(
      first?.ratchet_pq_identity_public,
    );
  });
});
