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
import { RecipientKeyUntrustedError } from "@/services/crypto/ratchet_types";
import {
  describe_recipient_identity_change,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import {
  flag_recipient_untrusted,
  is_recipient_flagged_untrusted,
} from "@/services/crypto/ratchet_identity_pin";
import { own_address_stub } from "@/tests/own_address_lookup_stub";

interface TestKey {
  privateKey: string;
  publicKey: string;
}

const ME = "me@astermail.org";
const CONTACT = "contact@astermail.org";

let first_key: TestKey;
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

beforeAll(async () => {
  first_key = await make_key(ME, new Date("2024-01-01T00:00:00.000Z"));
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

describe("a marked recipient with a session already in place", () => {
  async function contact_with_session(): Promise<EncryptedVault> {
    const vault = await make_vault(first_key.privateKey);

    h.vault = vault;
    h.bundles.set(
      "contact",
      bundle_of(await make_vault(contact_key.privateKey)),
    );
    h.owner_keys.set("contact", contact_key.publicKey);

    expect(await send(CONTACT, vault)).not.toBeNull();

    return vault;
  }

  it("refuses the send while the mark is raised", async () => {
    const vault = await contact_with_session();

    await flag_recipient_untrusted(CONTACT);

    await expect(send(CONTACT, vault)).rejects.toBeInstanceOf(
      RecipientKeyUntrustedError,
    );
  });

  it("reports the recipient as untrusted to the compose check", async () => {
    await contact_with_session();
    await flag_recipient_untrusted(CONTACT);

    expect(await recipient_post_quantum_status(ME, CONTACT, "contact")).toBe(
      "untrusted",
    );
  });

  it("sends again once the shown keys are accepted", async () => {
    const vault = await contact_with_session();

    await flag_recipient_untrusted(CONTACT);
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );

    expect(await send(CONTACT, vault)).not.toBeNull();
  });

  it("keeps sending to a recipient without a mark", async () => {
    const vault = await contact_with_session();

    expect(await send(CONTACT, vault)).not.toBeNull();
    expect(await is_recipient_flagged_untrusted(CONTACT)).toBe(false);
  });
});
