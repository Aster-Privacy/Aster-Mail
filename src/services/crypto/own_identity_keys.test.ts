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
import { beforeAll, describe, expect, it } from "vitest";
import * as openpgp from "openpgp";

import { read_own_identity_keys } from "./own_identity_keys";

interface TestKey {
  privateKey: string;
  publicKey: string;
}

let first: TestKey;
let first_twin: TestKey;
let renewed: TestKey;
let fingerprint_of: (key: TestKey) => Promise<string>;

async function make_key(date: Date): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    format: "armored",
    date,
  });
}

beforeAll(async () => {
  first = await make_key(new Date("2024-01-01T00:00:00.000Z"));
  first_twin = await make_key(new Date("2024-01-01T00:00:00.000Z"));
  renewed = await make_key(new Date("2025-01-01T00:00:00.000Z"));
  fingerprint_of = async (key) =>
    (await openpgp.readKey({ armoredKey: key.publicKey }))
      .getFingerprint()
      .toLowerCase();
}, 30000);

describe("read_own_identity_keys", () => {
  it("names the first key when it is the newest one held", async () => {
    const own = await read_own_identity_keys({
      identity_key: renewed.privateKey,
      previous_keys: [first.privateKey],
    });

    expect(own.current).toBe(await fingerprint_of(renewed));
    expect([...own.fingerprints].sort()).toEqual(
      [await fingerprint_of(first), await fingerprint_of(renewed)].sort(),
    );
  });

  it("names a newer key kept beside the first key", async () => {
    const own = await read_own_identity_keys({
      identity_key: first.privateKey,
      previous_keys: [first_twin.privateKey, renewed.privateKey],
    });
    const named = await openpgp.readKey({ armoredKey: own.public_key ?? "" });

    expect(own.current).toBe(await fingerprint_of(renewed));
    expect(named.getFingerprint().toLowerCase()).toBe(
      await fingerprint_of(renewed),
    );
    expect(named.isPrivate()).toBe(false);
    expect(own.fingerprints.size).toBe(3);
  });

  it("keeps the first key beside a key dated later than now", async () => {
    const day = 24 * 60 * 60 * 1000;
    const later = await make_key(new Date(Date.now() + 30 * day));
    const own = await read_own_identity_keys({
      identity_key: renewed.privateKey,
      previous_keys: [later.privateKey, first.privateKey],
    });

    expect(own.current).toBe(await fingerprint_of(renewed));
    expect(own.fingerprints.has(await fingerprint_of(later))).toBe(true);
  });

  it("names a newer key dated within the clock tolerance", async () => {
    const near = await make_key(new Date(Date.now() + 60 * 1000));
    const own = await read_own_identity_keys({
      identity_key: renewed.privateKey,
      previous_keys: [near.privateKey],
    });

    expect(own.current).toBe(await fingerprint_of(near));
  });

  it("keeps the first key when another key is equally new", async () => {
    const own = await read_own_identity_keys({
      identity_key: first.privateKey,
      previous_keys: [first_twin.privateKey],
    });

    expect(own.current).toBe(await fingerprint_of(first));
  });

  it("skips text that is not a key", async () => {
    const own = await read_own_identity_keys({
      identity_key: first.privateKey,
      previous_keys: ["not a key", renewed.privateKey],
    });

    expect(own.current).toBe(await fingerprint_of(renewed));
    expect(own.fingerprints.size).toBe(2);
  });

  it("names nothing when the first key cannot be read", async () => {
    const own = await read_own_identity_keys({
      identity_key: "not a key",
      previous_keys: [renewed.privateKey],
    });

    expect(own.current).toBeNull();
    expect(own.public_key).toBeNull();
    expect(own.fingerprints.size).toBe(0);
  });
});
