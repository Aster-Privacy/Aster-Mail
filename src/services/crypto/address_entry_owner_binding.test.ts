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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import * as openpgp from "openpgp";
import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  public_keys: new Map<string, string>(),
  pin_checks: [] as string[],
  pin_identities: [] as Array<string | undefined>,
  pin_commits: [] as Array<boolean | undefined>,
  previous_keys: [] as string[],
  other_pin_keys: new Set<string>(),
  account: null as Record<string, unknown> | null,
  settled_miss: false,
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: vi.fn(async (_username: string, email: string) =>
    h.public_keys.has(email)
      ? {
          data: {
            public_key: h.public_keys.get(email),
            previous_public_keys: h.previous_keys,
          },
        }
      : { error: "not found", ...(h.settled_miss ? { status: 404 } : {}) },
  ),
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(async () => h.account),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_passphrase_from_memory: () => "binding passphrase",
}));

vi.mock("@/services/crypto/handshake_keys/bundle_signing", () => ({
  owner_signing_key: async (vault: EncryptedVault) => vault.identity_key,
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  check_owner_key_pin: vi.fn(
    async (
      pin_id: string,
      owner_key: string,
      identity_key?: string,
      commit?: boolean,
    ) => {
      h.pin_checks.push(pin_id);
      h.pin_identities.push(identity_key);
      h.pin_commits.push(commit);

      return h.other_pin_keys.has(owner_key) ? "changed" : "first";
    },
  ),
}));

import {
  address_owner_binding_text,
  entry_owner_standing,
  is_entry_signed_by_owner,
  owned_entry_keys,
  sign_entry_owner,
  verify_entry_owner,
} from "@/services/crypto/address_entry_owner_binding";
import { sign_ratchet_prekey_bundle } from "@/services/crypto/key_manager_pgp_signing";

const ADDRESS = "shop@astermail.org";

function b64(byte: number, length: number): string {
  return btoa(String.fromCharCode(...new Uint8Array(length).fill(byte)));
}

const ENTRY = {
  address: ADDRESS,
  kem_identity_key: b64(1, 65),
  signed_prekey: b64(2, 65),
  signed_prekey_signature: "",
  pq_kem_public_key: b64(3, 16),
};

async function owner_key(name: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name, email: ADDRESS }],
    passphrase: "binding passphrase",
    format: "armored",
  });
}

describe("address entry owner binding", () => {
  let owner: { privateKey: string; publicKey: string };
  let other: { privateKey: string; publicKey: string };

  beforeAll(async () => {
    owner = await owner_key("owner");
    other = await owner_key("other");
  });

  beforeEach(() => {
    h.public_keys.clear();
    h.pin_checks.length = 0;
    h.pin_identities.length = 0;
    h.pin_commits.length = 0;
    h.previous_keys = [];
    h.other_pin_keys.clear();
    h.account = null;
    h.settled_miss = false;
  });

  it("signs a fixed text over the entry keys", () => {
    expect(address_owner_binding_text(ADDRESS, ENTRY)).toBe(
      "aster/ratchet/address-owner/v1\n5187a47eedf576834adfba9a5441753d39207c6cf23222be15c2eeefa24a1d1e",
    );
    expect(
      address_owner_binding_text(ADDRESS, {
        ...ENTRY,
        pq_kem_public_key: null,
      }),
    ).toBe(
      "aster/ratchet/address-owner/v1\n048d60390195f76f3bc11fe5329908c6ad27da7e226756f9beeef2181cb152b6",
    );
  });

  it("accepts an entry signed by the published owner key", async () => {
    const vault = { identity_key: owner.privateKey } as EncryptedVault;
    const signed_from = Math.floor(Date.now() / 1000) * 1000;
    const signature = await sign_entry_owner(vault, ENTRY);

    h.public_keys.set(ADDRESS, owner.publicKey);

    expect(signature).toBeTruthy();

    const verdict = await verify_entry_owner(ADDRESS, "shop", {
      ...ENTRY,
      owner_signature: signature,
    });

    expect(verdict).toEqual({
      status: "first",
      owner_public_key: owner.publicKey,
      signed_at: expect.any(Number),
    });
    expect(verdict?.signed_at).toBeGreaterThanOrEqual(signed_from);
    expect(verdict?.signed_at).toBeLessThanOrEqual(Date.now());
    expect(h.pin_checks).toEqual([ADDRESS]);
    expect(h.pin_identities).toEqual([ENTRY.kem_identity_key]);
    expect(h.pin_commits).toEqual([false]);
  });

  it("refuses an entry without a binding or signed by another key", async () => {
    const forged = await sign_entry_owner(
      { identity_key: other.privateKey } as EncryptedVault,
      ENTRY,
    );

    h.public_keys.set(ADDRESS, owner.publicKey);

    expect(await verify_entry_owner(ADDRESS, "shop", ENTRY)).toBeNull();
    expect(
      await verify_entry_owner(ADDRESS, "shop", {
        ...ENTRY,
        owner_signature: forged,
      }),
    ).toBeNull();
    expect(h.pin_checks).toEqual([]);
  });

  it("refuses a binding moved onto different keys or another address", async () => {
    const signature = await sign_entry_owner(
      { identity_key: owner.privateKey } as EncryptedVault,
      ENTRY,
    );

    h.public_keys.set(ADDRESS, owner.publicKey);
    h.public_keys.set("news@astermail.org", owner.publicKey);

    expect(
      await verify_entry_owner(ADDRESS, "shop", {
        ...ENTRY,
        signed_prekey: b64(9, 65),
        owner_signature: signature,
      }),
    ).toBeNull();
    expect(
      await verify_entry_owner("news@astermail.org", "news", {
        ...ENTRY,
        owner_signature: signature,
      }),
    ).toBeNull();
  });

  it("checks an entry against a given owner key without touching the pin", async () => {
    const signature = await sign_entry_owner(
      { identity_key: owner.privateKey } as EncryptedVault,
      ENTRY,
    );
    const signed = { ...ENTRY, owner_signature: signature };

    expect(
      await is_entry_signed_by_owner(ADDRESS, signed, owner.publicKey),
    ).toBe(true);
    expect(
      await is_entry_signed_by_owner(ADDRESS, signed, other.publicKey),
    ).toBe(false);
    expect(
      await is_entry_signed_by_owner(ADDRESS, ENTRY, owner.publicKey),
    ).toBe(false);
    expect(h.pin_checks).toEqual([]);
  });

  describe("matched with the account bundle", () => {
    type Pair = { privateKey: string; publicKey: string };

    const ACCOUNT_IDENTITY = b64(5, 65);
    const ACCOUNT_PREKEY = b64(6, 65);
    const OLD_KEY = b64(7, 65);
    const LATER = "2026-12-01T00:00:00Z";
    const LISTED = [ENTRY.kem_identity_key, OLD_KEY].map((key) => ({
      kem_identity_key: key,
      first_published_at: LATER,
      last_published_at: LATER,
    }));

    async function sign_entry(signer: Pair) {
      return {
        ...ENTRY,
        owner_signature: await sign_entry_owner(
          { identity_key: signer.privateKey } as EncryptedVault,
          ENTRY,
        ),
      };
    }

    async function serve_bundle(signer: Pair): Promise<void> {
      h.account = {
        kem_identity_key: ACCOUNT_IDENTITY,
        signed_prekey: ACCOUNT_PREKEY,
        signed_prekey_signature: await sign_ratchet_prekey_bundle(
          signer.privateKey,
          "binding passphrase",
          ACCOUNT_IDENTITY,
          ACCOUNT_PREKEY,
        ),
      };
    }

    beforeEach(async () => {
      h.public_keys.set(ADDRESS, owner.publicKey);
      await serve_bundle(owner);
    });

    it("is bound when one key signs the entry and the account bundle", async () => {
      expect(
        await entry_owner_standing(ADDRESS, "shop", await sign_entry(owner)),
      ).toBe("bound");
      expect(h.pin_commits).toEqual([false]);
    });

    it("is unbound without a signature or with one by an unlisted key", async () => {
      expect(await entry_owner_standing(ADDRESS, "shop", ENTRY)).toBe(
        "unbound",
      );
      expect(
        await entry_owner_standing(ADDRESS, "shop", await sign_entry(other)),
      ).toBe("unbound");
    });

    it("is unbound when another key signs the account bundle", async () => {
      await serve_bundle(other);

      expect(
        await entry_owner_standing(ADDRESS, "shop", await sign_entry(owner)),
      ).toBe("unbound");
    });

    it("is unbound while only the entry is still signed by the previous key", async () => {
      h.public_keys.set(ADDRESS, other.publicKey);
      h.previous_keys = [owner.publicKey];
      await serve_bundle(other);

      expect(
        await entry_owner_standing(ADDRESS, "shop", await sign_entry(owner)),
      ).toBe("unbound");
    });

    it("is bound while the previous key still signs the entry and the bundle", async () => {
      h.public_keys.set(ADDRESS, other.publicKey);
      h.previous_keys = [owner.publicKey];

      expect(
        await entry_owner_standing(ADDRESS, "shop", await sign_entry(owner)),
      ).toBe("bound");
    });

    it("is unbound, not replaced, when the saved key is the new one of a rotation", async () => {
      h.public_keys.set(ADDRESS, other.publicKey);
      h.previous_keys = [owner.publicKey];
      h.other_pin_keys.add(owner.publicKey);

      expect(
        await entry_owner_standing(ADDRESS, "shop", await sign_entry(owner)),
      ).toBe("unbound");
    });

    it("is replaced when the saved key is another one", async () => {
      h.other_pin_keys.add(owner.publicKey);

      const entry = await sign_entry(owner);

      expect(await entry_owner_standing(ADDRESS, "shop", entry)).toBe(
        "replaced",
      );
      expect(
        await owned_entry_keys(ADDRESS, "shop", entry, [], LISTED),
      ).toEqual({
        current: ENTRY.kem_identity_key,
        entries: LISTED.map((item) => ({
          ...item,
          kem_identity_key: ENTRY.kem_identity_key,
        })),
        unproven: [OLD_KEY],
      });
    });

    it("reports a failed key lookup instead of calling the entry unbound", async () => {
      const entry = await sign_entry(owner);

      h.public_keys.clear();
      await expect(
        entry_owner_standing(ADDRESS, "shop", entry),
      ).rejects.toThrow();

      h.settled_miss = true;
      expect(await entry_owner_standing(ADDRESS, "shop", entry)).toBe(
        "unbound",
      );
    });

    it("counts an old entry key only when the bound entry endorses it", async () => {
      const entry = await sign_entry(owner);
      const endorsed = await owned_entry_keys(
        ADDRESS,
        "shop",
        entry,
        [OLD_KEY],
        LISTED,
      );
      const unendorsed = await owned_entry_keys(
        ADDRESS,
        "shop",
        entry,
        [],
        LISTED,
      );

      expect(endorsed).toEqual({
        current: ENTRY.kem_identity_key,
        entries: LISTED,
        unproven: [],
      });
      expect(unendorsed.current).toBe(ENTRY.kem_identity_key);
      expect(
        unendorsed.entries.map((item) => item.kem_identity_key),
      ).not.toContain(OLD_KEY);
      expect(unendorsed.unproven).toEqual([OLD_KEY]);
    });

    it("lists no known keys for an unbound entry", async () => {
      expect(
        await owned_entry_keys(ADDRESS, "shop", ENTRY, [OLD_KEY], LISTED),
      ).toEqual({
        current: null,
        entries: [],
        unproven: [ENTRY.kem_identity_key, ENTRY.kem_identity_key, OLD_KEY],
      });
    });
  });
});
