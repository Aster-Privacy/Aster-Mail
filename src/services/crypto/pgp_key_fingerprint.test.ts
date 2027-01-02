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
import { describe, expect, it } from "vitest";
import * as openpgp from "openpgp";

import { armored_key_fingerprint } from "./pgp_key_fingerprint";

const LONG_TEST = 120000;
const KEY_HEADER = ["-----BEGIN PGP", "PRIVATE KEY BLOCK-----"].join(" ");

const KINDS: [string, openpgp.KeyOptions][] = [
  ["ed25519 legacy", { type: "ecc", curve: "ed25519Legacy", userIDs: [] }],
  ["curve25519", { type: "curve25519", userIDs: [] }],
  ["p256", { type: "ecc", curve: "nistP256", userIDs: [] }],
  ["rsa", { type: "rsa", rsaBits: 2048, userIDs: [] }],
];

describe("armored_key_fingerprint", () => {
  it.each(KINDS)(
    "matches the library for a %s key under any passphrase",
    async (_, options) => {
      const { privateKey, publicKey } = await openpgp.generateKey({
        ...options,
        userIDs: [{ name: "key", email: "key@example.test" }],
        format: "object",
      });
      const expected = privateKey.getFingerprint();
      const locked = await Promise.all(
        ["first", "second"].map((passphrase) =>
          openpgp.encryptKey({ privateKey, passphrase }),
        ),
      );

      expect(locked[0].armor()).not.toBe(locked[1].armor());
      for (const key of [privateKey, publicKey, ...locked]) {
        expect(armored_key_fingerprint(key.armor())).toBe(expected);
        expect(
          armored_key_fingerprint(key.armor().replace(/\r?\n/g, "\r\n")),
        ).toBe(expected);
      }
    },
    LONG_TEST,
  );

  it.each(["", "identity", `${KEY_HEADER}\n\nAAAA\n`])(
    "gives nothing for text that is not a key",
    (text) => {
      expect(armored_key_fingerprint(text)).toBeNull();
    },
  );
});
