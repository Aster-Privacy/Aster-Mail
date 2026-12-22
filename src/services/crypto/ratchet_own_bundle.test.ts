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
  owner_pin_unreadable: false,
  memory: null as unknown,
  refresh: async (_served: string): Promise<boolean> => false,
  refreshes: [] as string[],
  own_forms: null as string[] | null,
  own_forms_fail: false,
}));

vi.mock("@/services/send_private_bcc", () => ({
  own_address_forms: async () => {
    if (h.own_forms_fail) throw new Error("unavailable");

    return new Set(h.own_forms ?? []);
  },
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
  encrypted_get: vi.fn(async (key: string) => {
    if (h.owner_pin_unreadable && key.startsWith("ratchet_owner_key_pin_")) {
      throw new Error("read failed");
    }

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null;
  }),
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

vi.mock("@/services/recipient_classification", () => ({
  get_cached_recipient_classification: () => "internal",
  classify_recipients: async () => new Map(),
}));

import {
  check_and_pin_identity,
  check_owner_key_pin,
  flag_recipient_untrusted,
  read_recipient_pins,
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  owner_key_fingerprint,
} from "@/services/crypto/ratchet_identity_pin";
import {
  settle_own_bundle,
  is_bundle_untrusted,
  type BundleVerification,
} from "@/services/crypto/ratchet_own_bundle";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  forget_stored_names,
  IDENTITY_PIN_PREFIX,
  reset_storage_name_state,
  SAFETY_NUMBER_VERIFIED_PREFIX,
  scoped_storage_name,
} from "@/services/crypto/storage_key_names";
import {
  open_contact,
  reset_contact_entry_state,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import {
  compute_hash,
  base64_to_array,
} from "@/services/crypto/key_manager_core";

const OWN_IDENTITY = btoa("own-identity-key-aaaaaaaaaaaaaaaaaaaa");
const OWN_PREKEY = btoa("own-signed-prekey-aaaaaaaaaaaaaaaaaaa");
const OWN_PQ = btoa("own-pq-identity-aaaaaaaaaaaaaaaaaaaaa");
const CONTACT_IDENTITY = btoa("contact-identity-key-bbbbbbbbbbbbbbbb");
const STALE_IDENTITY = btoa("stale-own-identity-key-cccccccccccccc");

const ME = "me@astermail.org";
const ALIAS = "side.name@astermail.org";
const DOMAIN_ADDRESS = "me@own-domain.example";
const CATCH_ALL_ADDRESS = "anything@own-domain.example";
const OTHER_DEVICE_ALIAS = "made.elsewhere@astermail.org";
const CONTACT = "contact@astermail.org";

const OWN_BUNDLE = {
  kem_identity_key: OWN_IDENTITY,
  signed_prekey: OWN_PREKEY,
  signed_prekey_signature: "signature",
  pq_kem_public_key: OWN_PQ,
} as unknown as PrekeyBundle;

interface TestKey {
  privateKey: string;
  publicKey: string;
}

let own: TestKey;
let previous_own: TestKey;
let dropped_own: TestKey;
let contact_public = "";
let foreign_public = "";

async function make_key(email: string, date?: Date): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
    ...(date ? { date } : {}),
  });
}

function own_vault(): EncryptedVault {
  return {
    identity_key: own.privateKey,
    previous_keys: ["not a key", previous_own.privateKey],
    ratchet_identity_public: OWN_IDENTITY,
    ratchet_signed_prekey_public: OWN_PREKEY,
    ratchet_pq_identity_public: OWN_PQ,
  } as unknown as EncryptedVault;
}

function untrusted(
  owner_public_key: string | null,
  verdict: "verified" | "tampered" = "verified",
): BundleVerification {
  return {
    verdict,
    format: "v2",
    strict: true,
    owner_pin: "changed",
    flagged_untrusted: false,
    accepted_by_user: false,
    owner_public_key,
  } as unknown as BundleVerification;
}

function every_verification(): BundleVerification[] {
  return [
    untrusted(own.publicKey),
    untrusted(own.publicKey, "tampered"),
    untrusted(previous_own.publicKey),
    untrusted(contact_public),
    untrusted(foreign_public),
    untrusted(null),
    { ...untrusted(null, "tampered"), owner_pin: "unknown" },
  ] as BundleVerification[];
}

async function identity_fingerprint(identity_key: string): Promise<string> {
  return compute_hash(base64_to_array(identity_key));
}

async function pins_of(peer: string) {
  return {
    identity: await lookup_identity_pin_record(peer),
    owner: await lookup_owner_key_pin(peer),
  };
}

function stored(): string {
  return JSON.stringify([...h.store]);
}

async function mark_hand_verified(peer: string): Promise<void> {
  const slot = await open_contact(peer);

  if (!slot) throw new Error("no contact slot");

  await write_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot, {
    own_fingerprint: await owner_key_fingerprint(own.publicKey),
    contact_fingerprint: await owner_key_fingerprint(contact_public),
    verified_at: 1,
  });
}

async function expect_unchanged(peer: string): Promise<void> {
  await pins_of(peer);

  const saved = stored();

  for (const verification of every_verification()) {
    const settled = await settle_own_bundle(
      peer,
      OWN_BUNDLE,
      verification,
      own_vault(),
    );

    expect(settled).toBe(verification);
    expect(is_bundle_untrusted(settled)).toBe(true);
    expect(stored()).toBe(saved);
  }
}

async function expect_nothing_saved(peer: string): Promise<void> {
  await pins_of(peer);

  const saved = stored();

  for (const verification of every_verification()) {
    const settled = await settle_own_bundle(
      peer,
      OWN_BUNDLE,
      verification,
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(true);
    expect(stored()).toBe(saved);
  }
}

function first_key_vault(): EncryptedVault {
  return { ...own_vault(), identity_key: previous_own.privateKey };
}

async function pin_own(peer: string, owner_public_key: string): Promise<void> {
  await check_and_pin_identity(peer, STALE_IDENTITY);
  await check_owner_key_pin(peer, owner_public_key);
}

async function expect_current_own_pins(peer: string): Promise<void> {
  const after = await pins_of(peer);

  expect(after.identity).toMatchObject({
    fingerprint: await identity_fingerprint(OWN_IDENTITY),
  });
  expect(after.owner).toMatchObject({
    fingerprint: await owner_key_fingerprint(own.publicKey),
    conflict: false,
  });
}

beforeAll(async () => {
  own = await make_key(ME);
  previous_own = await make_key(ME, new Date("2024-01-01T00:00:00.000Z"));
  dropped_own = await make_key(ME);
  contact_public = (await make_key(CONTACT)).publicKey;
  foreign_public = (await make_key(CONTACT)).publicKey;
}, 30000);

beforeEach(() => {
  h.store.clear();
  h.owner_pin_unreadable = false;
  h.memory = null;
  h.refresh = async () => false;
  h.refreshes = [];
  h.own_forms = [ME];
  h.own_forms_fail = false;
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("own bundle handling for a contact", () => {
  it("leaves the whole store of a pinned and hand-verified contact unchanged", async () => {
    await check_and_pin_identity(CONTACT, CONTACT_IDENTITY, true);
    await check_owner_key_pin(CONTACT, contact_public);
    await mark_hand_verified(CONTACT);

    const before = await pins_of(CONTACT);

    await expect_unchanged(CONTACT);

    expect(await pins_of(CONTACT)).toEqual(before);
    expect(before.identity).toMatchObject({
      fingerprint: await identity_fingerprint(CONTACT_IDENTITY),
    });
    expect(before.owner).toMatchObject({
      fingerprint: await owner_key_fingerprint(contact_public),
    });
    expect(stored()).toContain('"verified_at":1');
  });

  it("leaves a contact with only a ratchet pin unchanged", async () => {
    await check_and_pin_identity(CONTACT, CONTACT_IDENTITY, true);

    await expect_unchanged(CONTACT);

    expect((await pins_of(CONTACT)).owner).toBeNull();
  });

  it("saves nothing for a contact with only a verified mark", async () => {
    await mark_hand_verified(CONTACT);

    await expect_nothing_saved(CONTACT);
  });

  it("saves nothing for an address this device has never pinned", async () => {
    await expect_nothing_saved(CONTACT);

    expect(await pins_of(CONTACT)).toEqual({ identity: null, owner: null });
  });

  it("refuses an unpinned contact served the own keys with a failing signature", async () => {
    await pins_of(CONTACT);

    const saved = stored();
    const settled = await settle_own_bundle(
      CONTACT,
      OWN_BUNDLE,
      untrusted(own.publicKey, "tampered"),
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(true);
    expect(stored()).toBe(saved);
  });

  it("refuses a contact with only a verified mark served the own keys", async () => {
    await mark_hand_verified(CONTACT);

    const saved = stored();
    const settled = await settle_own_bundle(
      CONTACT,
      OWN_BUNDLE,
      untrusted(own.publicKey, "tampered"),
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(true);
    expect(stored()).toBe(saved);
  });

  it("refuses an unpinned own address while the own addresses are not loaded", async () => {
    await pins_of(ME);
    h.own_forms = null;

    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      untrusted(own.publicKey, "tampered"),
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(true);
  });

  it("refuses an unpinned own address when the own addresses cannot be read", async () => {
    await pins_of(ME);
    h.own_forms_fail = true;

    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      untrusted(own.publicKey, "tampered"),
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(true);
  });

  it("leaves a pinned contact unchanged when own keys are served for it", async () => {
    await check_and_pin_identity(CONTACT, CONTACT_IDENTITY, true);
    await check_owner_key_pin(CONTACT, contact_public);
    h.memory = own_vault();
    h.refresh = async () => true;

    await expect_unchanged(CONTACT);

    expect(h.refreshes).toHaveLength(0);
  });

  it("leaves an address unchanged when its owner pin cannot be read", async () => {
    await pin_own(ME, previous_own.publicKey);
    h.owner_pin_unreadable = true;

    await expect_unchanged(ME);
  });
});

describe("own bundle handling for an own address", () => {
  it("settles the primary address onto the current own keys", async () => {
    await pin_own(ME, previous_own.publicKey);

    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      untrusted(own.publicKey),
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(false);
    expect(settled.owner_pin).toBe("ok");
    await expect_current_own_pins(ME);
  });

  it("settles an alias and a custom domain address when no owner key comes with the bundle", async () => {
    for (const peer of [ALIAS, DOMAIN_ADDRESS]) {
      await pin_own(peer, previous_own.publicKey);

      const settled = await settle_own_bundle(
        peer,
        OWN_BUNDLE,
        untrusted(null),
        own_vault(),
      );

      expect(is_bundle_untrusted(settled)).toBe(false);
      expect(settled.owner_pin).toBe("ok");
      await expect_current_own_pins(peer);
    }
  });

  it("settles a catch-all address and an alias made on another device", async () => {
    for (const peer of [CATCH_ALL_ADDRESS, OTHER_DEVICE_ALIAS]) {
      for (const owner_key of [own.publicKey, null]) {
        await pin_own(peer, previous_own.publicKey);

        const settled = await settle_own_bundle(
          peer,
          OWN_BUNDLE,
          untrusted(owner_key),
          own_vault(),
        );

        expect(is_bundle_untrusted(settled)).toBe(false);
        await expect_current_own_pins(peer);
      }
    }
  });

  it("clears a warning on an address already pinned to the current own key", async () => {
    await pin_own(ME, own.publicKey);
    await flag_recipient_untrusted(ME);

    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      { ...untrusted(own.publicKey, "tampered"), flagged_untrusted: true },
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(false);
    expect(settled.accepted_by_user).toBe(true);
    await expect_current_own_pins(ME);
  });

  it("accepts the current own key for an own address without a saved pin", async () => {
    await pins_of(ME);

    const saved = stored();
    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      untrusted(own.publicKey, "tampered"),
      own_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(false);
    expect(stored()).toBe(saved);
    expect(h.refreshes).toHaveLength(0);
  });

  it("settles onto an own key that a refresh of the saved keys brings", async () => {
    await pin_own(ME, previous_own.publicKey);
    h.refresh = async () => {
      h.memory = own_vault();

      return true;
    };

    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      untrusted(own.publicKey),
      first_key_vault(),
    );

    expect(is_bundle_untrusted(settled)).toBe(false);
    expect(h.refreshes).toHaveLength(1);
    await expect_current_own_pins(ME);
  });

  it("stays untrusted when a refresh does not bring the served key", async () => {
    await pin_own(ME, previous_own.publicKey);

    const before = await pins_of(ME);

    for (const refresh of [
      async () => false,
      async () => {
        h.memory = first_key_vault();

        return true;
      },
      async () => {
        h.memory = { ...own_vault(), ratchet_identity_public: STALE_IDENTITY };

        return true;
      },
    ]) {
      h.memory = null;
      h.refresh = refresh;

      const verification = untrusted(own.publicKey);

      expect(
        await settle_own_bundle(
          ME,
          OWN_BUNDLE,
          verification,
          first_key_vault(),
        ),
      ).toBe(verification);
    }

    expect(await pins_of(ME)).toEqual(before);
  });

  it("never pins an owner key other than the current own key", async () => {
    await pin_own(ME, previous_own.publicKey);

    const before = await pins_of(ME);
    const saved = stored();

    for (const owner_key of [foreign_public, previous_own.publicKey]) {
      const verification = untrusted(owner_key);
      const settled = await settle_own_bundle(
        ME,
        OWN_BUNDLE,
        verification,
        own_vault(),
      );

      expect(settled).toBe(verification);
    }

    expect(await pins_of(ME)).toEqual(before);
    expect(stored()).toBe(saved);
  });

  it("leaves an address pinned to an own key the vault no longer holds", async () => {
    await pin_own(ME, dropped_own.publicKey);

    await expect_unchanged(ME);
  });

  it("leaves an address unchanged when its saved ratchet keys disagree", async () => {
    await pin_own(ME, own.publicKey);
    h.store.set(
      await scoped_storage_name(
        IDENTITY_PIN_PREFIX,
        "acct-1",
        "m.e@astermail.org",
      ),
      {
        fingerprint: await identity_fingerprint(CONTACT_IDENTITY),
        verified: false,
        pinned_at: 1,
      },
    );
    forget_stored_names();

    expect((await read_recipient_pins(ME)).health).toBe("conflict");
    expect(await lookup_owner_key_pin(ME)).toEqual({
      fingerprint: await owner_key_fingerprint(own.publicKey),
      conflict: false,
      late: true,
    });
    await expect_unchanged(ME);
  });

  it("changes nothing when the vault holds no readable own key", async () => {
    await pin_own(ME, previous_own.publicKey);

    const saved = stored();
    const verification = untrusted(null);
    const settled = await settle_own_bundle(ME, OWN_BUNDLE, verification, {
      ...own_vault(),
      identity_key: "not a key",
    });

    expect(settled).toBe(verification);
    expect(stored()).toBe(saved);
  });

  it("writes nothing when asked not to commit", async () => {
    await pin_own(ME, previous_own.publicKey);

    const saved = stored();
    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      untrusted(null),
      own_vault(),
      false,
    );

    expect(is_bundle_untrusted(settled)).toBe(false);
    expect(stored()).toBe(saved);
  });

  it("returns a trusted result untouched", async () => {
    await pin_own(ME, previous_own.publicKey);

    const saved = stored();
    const verification = { ...untrusted(own.publicKey), owner_pin: "ok" };
    const settled = await settle_own_bundle(
      ME,
      OWN_BUNDLE,
      verification as BundleVerification,
      own_vault(),
    );

    expect(settled).toBe(verification);
    expect(stored()).toBe(saved);
  });
});
