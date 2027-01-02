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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  standing: "own" as "own" | "other" | "unknown",
  served: "",
  vault: null as unknown,
  refresh: async (): Promise<boolean> => false,
}));

vi.mock("@/services/crypto/own_address_lookup", () => ({
  own_address_standing: async () => h.standing,
}));

vi.mock("@/services/crypto/own_key_refresh", () => ({
  refresh_own_keys_once: async () => h.refresh(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  check_owner_key_pin: async () => "ok",
  is_recipient_flagged_untrusted: async () => false,
  lookup_owner_key_pin: async () => ({ fingerprint: "fp", conflict: false }),
  owner_key_fingerprint: async (armored: string) =>
    (await openpgp.readKey({ armoredKey: armored })).getFingerprint(),
}));

vi.mock("@/services/crypto/sender_history_refusal", () => ({
  is_account_key_only_from_mail: async () => false,
  is_contact_history_readable: async () => true,
  unpinned_sender_refusal: async () => null,
}));

vi.mock("@/services/account_key_standing", () => ({
  file_key_review: async () => "none",
  is_account_key_unproven: async () => false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => null,
}));

vi.mock("@/services/recipient_classification", () => ({
  is_internal_recipient: () => true,
}));

vi.mock("@/services/api/keys", () => ({
  extract_username_from_email: (email: string) => email.split("@")[0],
  get_recipient_public_key: async () => ({ data: { public_key: h.served } }),
}));

import { fetch_internal_public_keys } from "./send_queue_recipients";

const ADDRESS = "quiet.river@astermail.org";

async function make_key() {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "me@astermail.org" }],
    format: "armored",
  });
}

let own: Awaited<ReturnType<typeof make_key>>;
let foreign: Awaited<ReturnType<typeof make_key>>;

beforeAll(async () => {
  own = await make_key();
  foreign = await make_key();
}, 30000);

beforeEach(() => {
  h.standing = "own";
  h.served = foreign.publicKey;
  h.vault = { identity_key: own.privateKey, previous_keys: [] };
  h.refresh = async () => false;
});

describe("file keys served for an own address", () => {
  it("refuses a key that isn't the own key", async () => {
    await expect(fetch_internal_public_keys([ADDRESS])).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("refuses the served key when the own key can't be read", async () => {
    h.served = own.publicKey;
    h.vault = null;

    await expect(fetch_internal_public_keys([ADDRESS])).rejects.toMatchObject({
      type: "encryption_failed",
    });
  });

  it("accepts the own key", async () => {
    h.served = own.publicKey;

    expect(await fetch_internal_public_keys([ADDRESS])).toEqual([
      own.publicKey,
    ]);
  });

  it("accepts an own key that another device renewed", async () => {
    h.refresh = async () => {
      h.vault = { identity_key: foreign.privateKey, previous_keys: [] };

      return true;
    };

    expect(await fetch_internal_public_keys([ADDRESS])).toEqual([
      foreign.publicKey,
    ]);
  });

  for (const standing of ["other", "unknown"] as const) {
    it(`leaves an address with standing "${standing}" to the usual checks`, async () => {
      h.standing = standing;

      expect(await fetch_internal_public_keys([ADDRESS])).toEqual([
        foreign.publicKey,
      ]);
    });
  }
});
