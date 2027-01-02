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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { PrekeyBundle } from "@/services/crypto/x3dh";

import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  memory: null as unknown,
  refresh: async (_served: string): Promise<boolean> => false,
  refreshes: [] as string[],
  own_forms: null as string[] | null,
}));

vi.mock("@/services/send_private_bcc", () => ({
  own_address_forms: async () => new Set(h.own_forms ?? []),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => h.memory,
}));

vi.mock("@/services/crypto/own_key_refresh", () => ({
  refresh_own_keys_once: async (served: string) => {
    h.refreshes.push(served);

    return h.refresh(served);
  },
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));

vi.mock("@/services/api/aliases", async (original) => ({
  ...(await original<object>()),
  list_all_aliases: async () => ({ aliases: [], max_aliases: 0, total: 0 }),
  decrypt_aliases: async () => [],
}));

vi.mock("@/services/api/domains", async (original) => ({
  ...(await original<object>()),
  list_domains: async () => ({ data: { domains: [] } }),
}));

vi.mock("@/services/recipient_classification", () => ({
  get_cached_recipient_classification: () => "internal",
  classify_recipients: async () => new Map(),
}));

import { owner_key_fingerprint } from "@/services/crypto/ratchet_identity_pin";
import { OwnAddressKeyRefusedError } from "@/services/crypto/own_address_served_key";
import {
  settle_own_bundle,
  is_bundle_untrusted,
  type BundleVerification,
} from "@/services/crypto/ratchet_own_bundle";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";

const OWN_IDENTITY = btoa("own-identity-key-aaaaaaaaaaaaaaaaaaaa");
const OWN_PREKEY = btoa("own-signed-prekey-aaaaaaaaaaaaaaaaaaa");
const OWN_PQ = btoa("own-pq-identity-aaaaaaaaaaaaaaaaaaaaa");
const SERVED_IDENTITY = btoa("served-identity-key-dddddddddddddddd");
const SERVED_PREKEY = btoa("served-signed-prekey-ddddddddddddddd");

const ME = "me@astermail.org";
const ALIAS = "side.name@astermail.org";
const CONTACT = "contact@astermail.org";

const SERVED_BUNDLE = {
  kem_identity_key: SERVED_IDENTITY,
  signed_prekey: SERVED_PREKEY,
  signed_prekey_signature: "signature",
  pq_kem_public_key: OWN_PQ,
} as unknown as PrekeyBundle;

const ROTATED_PREKEY_BUNDLE = {
  kem_identity_key: OWN_IDENTITY,
  signed_prekey: SERVED_PREKEY,
  signed_prekey_signature: "signature",
  pq_kem_public_key: OWN_PQ,
} as unknown as PrekeyBundle;

interface TestKey {
  privateKey: string;
  publicKey: string;
}

let own: TestKey;
let previous_own: TestKey;
let renewed_own: TestKey;
let foreign: TestKey;

async function make_key(email: string, date?: Date): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
    ...(date ? { date } : {}),
  });
}

function own_vault(previous: TestKey[] = [previous_own]): EncryptedVault {
  return {
    identity_key: own.privateKey,
    previous_keys: previous.map((key) => key.privateKey),
    ratchet_identity_public: OWN_IDENTITY,
    ratchet_signed_prekey_public: OWN_PREKEY,
    ratchet_pq_identity_public: OWN_PQ,
  } as unknown as EncryptedVault;
}

function trusted(owner_public_key: string | null): BundleVerification {
  return {
    verdict: "verified",
    format: "v2",
    strict: true,
    owner_pin: "ok",
    flagged_untrusted: false,
    accepted_by_user: false,
    owner_public_key,
  } as unknown as BundleVerification;
}

function stored(): string {
  return JSON.stringify([...h.store]);
}

beforeAll(async () => {
  own = await make_key(ME);
  previous_own = await make_key(ME, new Date("2024-01-01T00:00:00.000Z"));
  renewed_own = await make_key(ME, new Date(Date.now() + 60 * 1000));
  foreign = await make_key(ME);
}, 30000);

beforeEach(() => {
  h.store.clear();
  h.memory = null;
  h.refresh = async () => false;
  h.refreshes = [];
  h.own_forms = [ME, "sidename@astermail.org"];
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("keys served for an own address that the vault does not hold", () => {
  for (const address of [ME, ALIAS]) {
    it(`refuses ${address} when the served owner key is not an own key`, async () => {
      const saved = stored();

      await expect(
        settle_own_bundle(
          address,
          SERVED_BUNDLE,
          trusted(foreign.publicKey),
          own_vault(),
        ),
      ).rejects.toBeInstanceOf(OwnAddressKeyRefusedError);
      expect(stored()).toBe(saved);
      expect(h.refreshes).toEqual([
        await owner_key_fingerprint(foreign.publicKey),
      ]);
    });
  }

  it("refuses an own address when a refresh does not bring the served key", async () => {
    h.refresh = async () => {
      h.memory = own_vault();

      return true;
    };

    await expect(
      settle_own_bundle(
        ME,
        SERVED_BUNDLE,
        trusted(foreign.publicKey),
        own_vault(),
      ),
    ).rejects.toBeInstanceOf(OwnAddressKeyRefusedError);
  });

  it("refuses an own address served a retired own key the vault still holds", async () => {
    await expect(
      settle_own_bundle(
        ME,
        SERVED_BUNDLE,
        trusted(previous_own.publicKey),
        own_vault(),
      ),
    ).rejects.toBeInstanceOf(OwnAddressKeyRefusedError);
  });

  it("refuses an own address while the vault has no readable own key", async () => {
    await expect(
      settle_own_bundle(ME, SERVED_BUNDLE, trusted(own.publicKey), {
        ...own_vault(),
        identity_key: "",
      } as EncryptedVault),
    ).rejects.toBeInstanceOf(OwnAddressKeyRefusedError);
  });

  it("refuses an own address served a key the vault no longer holds", async () => {
    await expect(
      settle_own_bundle(
        ME,
        SERVED_BUNDLE,
        trusted(previous_own.publicKey),
        own_vault([]),
      ),
    ).rejects.toBeInstanceOf(OwnAddressKeyRefusedError);
  });
});

describe("an account key served with the own published bundle", () => {
  const OWN_BUNDLE = {
    ...SERVED_BUNDLE,
    kem_identity_key: OWN_IDENTITY,
    signed_prekey: OWN_PREKEY,
  } as unknown as PrekeyBundle;

  it("is refused when it is not the own key", async () => {
    await expect(
      settle_own_bundle(ME, OWN_BUNDLE, trusted(foreign.publicKey), own_vault()),
    ).rejects.toBeInstanceOf(OwnAddressKeyRefusedError);
  });

  it("is kept when it is the own key", async () => {
    const verification = trusted(own.publicKey);

    expect(
      await settle_own_bundle(ME, OWN_BUNDLE, verification, own_vault()),
    ).toBe(verification);
  });
});

describe("keys served for an own address that stay usable", () => {
  it("keeps an own address served the current own key with a newer prekey", async () => {
    const verification = trusted(own.publicKey);
    const settled = await settle_own_bundle(
      ME,
      ROTATED_PREKEY_BUNDLE,
      verification,
      own_vault(),
    );

    expect(settled).toBe(verification);
    expect(h.refreshes).toHaveLength(0);
  });

  it("keeps an own address served a key renewed on another device", async () => {
    h.refresh = async () => {
      h.memory = own_vault([renewed_own, previous_own]);

      return true;
    };

    const verification = trusted(renewed_own.publicKey);
    const settled = await settle_own_bundle(
      ME,
      SERVED_BUNDLE,
      verification,
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(false);
    expect(h.refreshes).toHaveLength(1);
  });

  it("leaves a contact's keys to the usual checks", async () => {
    const verification = trusted(foreign.publicKey);

    expect(
      await settle_own_bundle(
        CONTACT,
        SERVED_BUNDLE,
        verification,
        own_vault(),
      ),
    ).toBe(verification);
    expect(h.refreshes).toHaveLength(0);
  });

  it("leaves an address that no own address list holds to the usual checks", async () => {
    h.own_forms = [];

    const verification = trusted(foreign.publicKey);

    expect(
      await settle_own_bundle(ME, SERVED_BUNDLE, verification, own_vault()),
    ).toBe(verification);
  });

  it("leaves a bundle with no owner key to the usual checks", async () => {
    const verification = trusted(null);

    expect(
      await settle_own_bundle(ME, SERVED_BUNDLE, verification, own_vault()),
    ).toBe(verification);
  });
});
