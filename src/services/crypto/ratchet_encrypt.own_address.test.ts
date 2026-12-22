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

import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const h = vi.hoisted(() => ({
  vault: null as unknown,
  store: new Map<string, unknown>(),
  bundles: new Map<string, unknown>(),
  owner_keys: new Map<string, string>(),
  refresh: async (_served: string): Promise<boolean> => false,
  refreshes: [] as string[],
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: "verified",
    format: "v2",
    strict: true,
  }),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) => ({
    data: { public_key: h.owner_keys.get(username) ?? "" },
  }),
}));

vi.mock("@/services/crypto/own_key_refresh", () => ({
  refresh_own_keys_once: async (served: string) => {
    h.refreshes.push(served);

    return h.refresh(served);
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      const username = decodeURIComponent(
        url.split("prekey-bundle/")[1]?.split("?")[0] ?? "",
      );
      const bundle = h.bundles.get(username);

      return bundle
        ? { data: bundle }
        : { error: "not found", code: "NOT_FOUND" };
    }),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import {
  encrypt_for_ratchet_recipient,
  generate_ratchet_keys,
  recipient_post_quantum_status,
} from "@/services/crypto/ratchet_manager";
import {
  KeyPinUnavailableError,
  RecipientKeyUntrustedError,
} from "@/services/crypto/ratchet_types";
import {
  describe_recipient_identity_change,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  is_recipient_flagged_untrusted,
  lookup_owner_key_pin,
  owner_key_fingerprint,
} from "@/services/crypto/ratchet_identity_pin";
import { own_address_stub } from "@/tests/own_address_lookup_stub";

interface TestKey {
  privateKey: string;
  publicKey: string;
}

const ME = "me@astermail.org";
const CONTACT = "contact@astermail.org";

let first_key: TestKey;
let renewed_key: TestKey;
let contact_key: TestKey;

async function make_key(email: string, date: Date): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
    date,
  });
}

async function make_vault(identity_key: string): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

  return {
    identity_key,
    previous_keys: [],
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_public: btoa(
      String.fromCharCode(...ml_kem768.keygen().publicKey),
    ),
  } as unknown as EncryptedVault;
}

function bundle_of(vault: EncryptedVault) {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: vault.ratchet_pq_identity_public,
  };
}

function send(to: string, vault: EncryptedVault) {
  return encrypt_for_ratchet_recipient(
    ME,
    to,
    to.split("@")[0],
    "hello",
    vault,
  );
}

async function own_address_pinned_to_first_key(): Promise<EncryptedVault> {
  const vault = await make_vault(first_key.privateKey);

  h.vault = vault;
  h.bundles.set("me", bundle_of(vault));
  h.bundles.set("contact", bundle_of(await make_vault(contact_key.privateKey)));
  h.owner_keys.set("me", renewed_key.publicKey);
  h.owner_keys.set("contact", contact_key.publicKey);

  await check_and_pin_identity(ME, vault.ratchet_identity_public!);
  await check_owner_key_pin(ME, first_key.publicKey);

  return vault;
}

beforeAll(async () => {
  first_key = await make_key(ME, new Date("2024-01-01T00:00:00.000Z"));
  renewed_key = await make_key(ME, new Date("2025-01-01T00:00:00.000Z"));
  contact_key = await make_key(CONTACT, new Date("2024-06-01T00:00:00.000Z"));
}, 30000);

beforeEach(() => {
  h.vault = null;
  h.store.clear();
  h.bundles.clear();
  h.owner_keys.clear();
  h.refresh = async () => false;
  h.refreshes = [];
  own_address_stub.fails = false;
  own_address_stub.own = [];
  own_address_stub.unknown = [];
});

describe("sending to an own address after a key renewal elsewhere", () => {
  it("sends to the own address and to a contact once the saved keys hold the renewed key", async () => {
    const vault = await own_address_pinned_to_first_key();

    h.refresh = async () => {
      h.vault = { ...vault, previous_keys: [renewed_key.privateKey] };

      return true;
    };

    expect(await send(ME, vault)).not.toBeNull();
    expect(await send(CONTACT, vault)).not.toBeNull();
    expect(h.refreshes).toEqual([
      await owner_key_fingerprint(renewed_key.publicKey),
    ]);
    expect(await lookup_owner_key_pin(ME)).toMatchObject({
      fingerprint: await owner_key_fingerprint(renewed_key.publicKey),
      conflict: false,
    });
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({
      fingerprint: await owner_key_fingerprint(contact_key.publicKey),
    });
  });

  it("refuses the own address when the saved keys never hold the served key", async () => {
    const vault = await own_address_pinned_to_first_key();

    h.refresh = async () => true;

    await expect(send(ME, vault)).rejects.toBeInstanceOf(
      RecipientKeyUntrustedError,
    );
    expect(await send(CONTACT, vault)).not.toBeNull();
    expect(await lookup_owner_key_pin(ME)).toMatchObject({
      fingerprint: await owner_key_fingerprint(first_key.publicKey),
    });
  });

  it("refuses a pinned contact that is served the own keys", async () => {
    const vault = await own_address_pinned_to_first_key();

    expect(await send(CONTACT, vault)).not.toBeNull();

    h.bundles.set("contact", bundle_of(vault));
    h.owner_keys.set("contact", first_key.publicKey);
    h.refresh = async () => true;

    await expect(send(CONTACT, vault)).rejects.toBeInstanceOf(
      RecipientKeyUntrustedError,
    );
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({
      fingerprint: await owner_key_fingerprint(contact_key.publicKey),
    });
    expect(h.refreshes).toHaveLength(0);
  });
});

describe("an own address saved with a key that is not an own key", () => {
  async function own_address_saved_with(saved: TestKey) {
    const vault = await make_vault(renewed_key.privateKey);

    h.vault = vault;
    h.bundles.set("me", bundle_of(vault));
    h.owner_keys.set("me", renewed_key.publicKey);
    await check_owner_key_pin(ME, saved.publicKey);

    return vault;
  }

  for (const saved of ["an earlier own key", "the key of a contact"]) {
    it(`refuses the own address saved with ${saved} until the shown keys are accepted`, async () => {
      const vault = await own_address_saved_with(
        saved === "an earlier own key" ? first_key : contact_key,
      );

      await expect(send(ME, vault)).rejects.toBeInstanceOf(
        RecipientKeyUntrustedError,
      );

      await trust_recipient_identity(ME, (await describe_recipient_identity_change(ME)).keys);

      expect(await send(ME, vault)).not.toBeNull();
      expect(await lookup_owner_key_pin(ME)).toMatchObject({
        fingerprint: await owner_key_fingerprint(renewed_key.publicKey),
      });
    });
  }

  it("sends to the own address saved with the current own key", async () => {
    const vault = await own_address_saved_with(renewed_key);

    expect(await send(ME, vault)).not.toBeNull();
  });
});

describe("an own address served keys the vault does not hold", () => {
  it("stops the send and the compose check without marking the address", async () => {
    const vault = await make_vault(first_key.privateKey);

    h.vault = vault;
    own_address_stub.own = [ME];
    h.bundles.set("me", bundle_of(await make_vault(contact_key.privateKey)));
    h.owner_keys.set("me", contact_key.publicKey);

    await expect(send(ME, vault)).rejects.toBeInstanceOf(
      KeyPinUnavailableError,
    );
    await expect(
      recipient_post_quantum_status(ME, ME, "me"),
    ).rejects.toBeInstanceOf(KeyPinUnavailableError);
    expect(await is_recipient_flagged_untrusted(ME)).toBe(false);
  });
});

describe("sending while the own address lookup fails", () => {
  it("sends to a contact and leaves no mark on the contact", async () => {
    const vault = await own_address_pinned_to_first_key();

    own_address_stub.fails = true;

    expect(await send(CONTACT, vault)).not.toBeNull();
    expect(await is_recipient_flagged_untrusted(CONTACT)).toBe(false);
  });

  it("runs the compose check for a contact", async () => {
    await own_address_pinned_to_first_key();

    own_address_stub.fails = true;

    expect(
      await recipient_post_quantum_status(ME, CONTACT, "contact"),
    ).not.toBe("untrusted");
    expect(await is_recipient_flagged_untrusted(CONTACT)).toBe(false);
  });
});

describe("an own address the lists show but cannot prove", () => {
  it("stops the send without a mark while the vault never holds the served key", async () => {
    const vault = await make_vault(first_key.privateKey);

    h.vault = vault;
    own_address_stub.unknown = [CONTACT];
    h.bundles.set(
      "contact",
      bundle_of(await make_vault(contact_key.privateKey)),
    );
    h.owner_keys.set("contact", contact_key.publicKey);
    h.refresh = async () => true;

    await expect(send(CONTACT, vault)).rejects.toBeInstanceOf(
      KeyPinUnavailableError,
    );
    expect(await is_recipient_flagged_untrusted(CONTACT)).toBe(false);
  });
});
