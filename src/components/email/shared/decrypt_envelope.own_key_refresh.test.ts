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

import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  published: new Map<string, { current: string; previous: string[] }>(),
  answer: null as unknown,
  requests: 0,
  user: "",
  email: "",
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

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_current_account_id: async () => h.user,
  get_current_account: async () => ({
    user: { id: h.user, email: h.email },
  }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/auth/vault")) {
        h.requests++;

        return h.answer
          ? { data: h.answer }
          : { error: "not found", code: "NOT_FOUND" };
      }

      return { error: "not found", code: "NOT_FOUND" };
    }),
    post: vi.fn(async () => ({ data: {} })),
    put: vi.fn(async () => ({ data: {} })),
    delete: vi.fn(async () => ({ data: {} })),
  },
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => ({
    data: {
      public_key: h.published.get(email)?.current ?? "",
      previous_public_keys: h.published.get(email)?.previous ?? [],
    },
  })),
}));

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { array_to_base64 } from "@/services/crypto/envelope";
import { encrypt_vault } from "@/services/crypto/key_manager";
import {
  get_vault_from_memory,
  store_vault_in_memory,
} from "@/services/crypto/memory_key_store";
import { reset_own_key_refresh_state } from "@/services/crypto/own_key_refresh";
import {
  check_owner_key_pin,
  lookup_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { accept_recovered_vault } from "@/services/crypto/vault_generation";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";

const PASSPHRASE = "test passphrase";

interface TestKey {
  private_key: string;
  public_key: string;
}

let first_key: TestKey;
let renewed_key: TestKey;
let other_key: TestKey;
let run = 0;
let me = "";

async function make_key(date: string): Promise<TestKey> {
  const { privateKey, publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    passphrase: PASSPHRASE,
    format: "armored",
    date: new Date(date),
  });

  return { private_key: privateKey, public_key: publicKey };
}

function make_vault(
  identity: TestKey,
  previous: TestKey[],
  ratchet: string,
  generation: number,
): EncryptedVault {
  return {
    identity_key: identity.private_key,
    previous_keys: previous.map((key) => key.private_key),
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
    vault_generation: generation,
    vault_generation_ready: true,
    ratchet_identity_public: ratchet,
    ratchet_identity_key: ratchet,
  } as unknown as EncryptedVault;
}

async function sealed_mail(
  from: string,
  to_key: TestKey,
  signer: TestKey,
): Promise<string> {
  const text = JSON.stringify({
    version: 1,
    subject: "Sealed",
    body_text: "x",
    body_html: "<p>x</p>",
    from: { name: "", email: from },
    to: [{ name: "", email: from }],
    cc: [],
    bcc: [],
    sent_at: "2026-09-19T10:00:00.000Z",
  });
  const armored = (await openpgp.encrypt({
    message: await openpgp.createMessage({ text }),
    encryptionKeys: await openpgp.readKey({ armoredKey: to_key.public_key }),
    signingKeys: await openpgp.decryptKey({
      privateKey: await openpgp.readPrivateKey({
        armoredKey: signer.private_key,
      }),
      passphrase: PASSPHRASE,
    }),
    format: "armored",
  })) as string;

  return array_to_base64(new TextEncoder().encode(armored));
}

function open(sealed: string) {
  return decrypt_mail_envelope<{
    subject?: string;
    sender_verification?: string;
  }>(sealed, "");
}

function publish(email: string, current: TestKey, previous: TestKey[] = []) {
  h.published.set(email, {
    current: current.public_key,
    previous: previous.map((key) => key.public_key),
  });
}

async function serve(vault: EncryptedVault, recovered_write_count?: number) {
  const sealed = await encrypt_vault(vault, PASSPHRASE);

  h.answer = {
    encrypted_vault: sealed.encrypted_vault,
    vault_nonce: sealed.vault_nonce,
    vault_recovered_write_count: recovered_write_count,
  };
}

async function device_after_a_renewal(): Promise<EncryptedVault> {
  const older = make_vault(first_key, [], "ratchet-one", 4);

  await store_vault_in_memory(older, PASSPHRASE, h.user);
  accept_recovered_vault(h.user, older, 0);
  await store_vault_in_memory(
    make_vault(renewed_key, [first_key], "ratchet-two", 5),
    PASSPHRASE,
    h.user,
  );
  await check_owner_key_pin(me, renewed_key.public_key);

  return older;
}

async function device_before_a_renewal(): Promise<void> {
  await store_vault_in_memory(
    make_vault(first_key, [], "ratchet-one", 4),
    PASSPHRASE,
    h.user,
  );
  await check_owner_key_pin(me, first_key.public_key);
  publish(me, renewed_key, [first_key]);
}

beforeAll(async () => {
  first_key = await make_key("2024-01-01T00:00:00Z");
  renewed_key = await make_key("2025-01-01T00:00:00Z");
  other_key = await make_key("2025-06-01T00:00:00Z");
}, 60000);

beforeEach(() => {
  run++;
  me = `me${run}@astermail.org`;
  h.user = `user-${run}`;
  h.email = me;
  h.store.clear();
  h.published.clear();
  h.answer = null;
  h.requests = 0;
  localStorage.clear();
  reset_vault_refresh_state();
  reset_own_key_refresh_state();
});

describe("own mail while an older vault is served", () => {
  for (const count of [undefined, 1]) {
    it(`keeps the newest own key, recovered write count ${count}`, async () => {
      await serve(await device_after_a_renewal(), count);
      publish(me, other_key, [first_key]);

      const opened = await open(await sealed_mail(me, first_key, first_key));

      expect(opened?.subject).toBe("Sealed");
      expect(opened?.sender_verification).not.toBe("verified");
      expect(h.requests).toBe(1);
      expect(get_vault_from_memory()?.identity_key).toBe(
        renewed_key.private_key,
      );
    }, 60000);
  }

  it("still opens mail sealed to the newest key afterwards", async () => {
    await serve(await device_after_a_renewal(), 1);
    publish(me, other_key, [first_key]);
    await open(await sealed_mail(me, first_key, first_key));

    const opened = await open(
      await sealed_mail(me, renewed_key, renewed_key),
    ).catch(() => null);

    expect(opened?.subject).toBe("Sealed");
  }, 60000);

  it("verifies own mail signed by a held key that is published again", async () => {
    await serve(await device_after_a_renewal(), 1);
    publish(me, first_key);

    const opened = await open(await sealed_mail(me, first_key, first_key));

    expect(opened?.sender_verification).toBe("verified");
    expect(h.requests).toBe(0);
    expect(get_vault_from_memory()?.identity_key).toBe(renewed_key.private_key);
  }, 60000);
});

describe("own mail after a key renewal on another device", () => {
  it("verifies older own mail once the served vault adds the renewed key", async () => {
    await device_before_a_renewal();
    await serve(make_vault(renewed_key, [first_key], "ratchet-two", 5));

    const opened = await open(await sealed_mail(me, first_key, first_key));

    expect(opened?.sender_verification).toBe("verified");
    expect(h.requests).toBe(1);
    expect(get_vault_from_memory()?.identity_key).toBe(renewed_key.private_key);
    expect(localStorage.getItem(`astermail_encrypted_vault_${h.user}`)).toBe(
      (h.answer as { encrypted_vault: string }).encrypted_vault,
    );
  }, 60000);

  it("keeps the vault when the served vault dropped the key in memory", async () => {
    await device_before_a_renewal();
    await serve(make_vault(renewed_key, [], "ratchet-two", 5));

    const opened = await open(await sealed_mail(me, first_key, first_key));

    expect(opened?.sender_verification).not.toBe("verified");
    expect(get_vault_from_memory()?.identity_key).toBe(first_key.private_key);
  }, 60000);

  it("keeps the vault when the served vault adds no key", async () => {
    await device_before_a_renewal();
    await serve(make_vault(first_key, [], "ratchet-two", 5));

    const opened = await open(await sealed_mail(me, first_key, first_key));

    expect(opened?.sender_verification).not.toBe("verified");
    expect(get_vault_from_memory()?.ratchet_identity_public).toBe(
      "ratchet-one",
    );
  }, 60000);

  it("keeps the vault when no vault is served", async () => {
    await device_before_a_renewal();

    const opened = await open(await sealed_mail(me, first_key, first_key));

    expect(opened?.sender_verification).not.toBe("verified");
    expect(h.requests).toBe(1);
    expect(get_vault_from_memory()?.identity_key).toBe(first_key.private_key);
  }, 60000);
});

describe("mail from an own address that has no saved key", () => {
  beforeEach(async () => {
    await store_vault_in_memory(
      make_vault(renewed_key, [first_key], "ratchet-two", 5),
      PASSPHRASE,
      h.user,
    );
  });

  it("stays unverified and saves nothing when the published key is not an own key", async () => {
    publish(me, other_key);

    const opened = await open(await sealed_mail(me, renewed_key, other_key));

    expect(opened?.subject).toBe("Sealed");
    expect(opened?.sender_verification).not.toBe("verified");
    expect(await lookup_owner_key_pin(me)).toBeNull();
  }, 60000);

  it("is verified when the published key is the own key", async () => {
    publish(me, renewed_key);

    const opened = await open(await sealed_mail(me, renewed_key, renewed_key));

    expect(opened?.sender_verification).toBe("verified");
  }, 60000);

  it("stays unverified for an address that is not an own address", async () => {
    const stranger = `stranger${run}@astermail.org`;

    publish(stranger, renewed_key);
    await check_owner_key_pin(stranger, other_key.public_key);

    const opened = await open(
      await sealed_mail(stranger, renewed_key, renewed_key),
    );

    expect(opened?.sender_verification).not.toBe("verified");
  }, 60000);
});

describe("mail from a contact", () => {
  it("is verified with the published key and saves it", async () => {
    const contact = `contact${run}@astermail.org`;

    await store_vault_in_memory(
      make_vault(renewed_key, [], "ratchet-two", 5),
      PASSPHRASE,
      h.user,
    );
    publish(contact, other_key);

    const opened = await open(
      await sealed_mail(contact, renewed_key, other_key),
    );

    expect(opened?.sender_verification).toBe("verified");
    expect(await lookup_owner_key_pin(contact)).not.toBeNull();
  }, 60000);
});

describe("mail from an own address saved with an own key", () => {
  it("stays unverified when the published key is not an own key", async () => {
    await store_vault_in_memory(
      make_vault(renewed_key, [first_key], "ratchet-two", 5),
      PASSPHRASE,
      h.user,
    );
    await check_owner_key_pin(me, renewed_key.public_key);
    publish(me, other_key);

    const opened = await open(await sealed_mail(me, renewed_key, other_key));

    expect(opened?.subject).toBe("Sealed");
    expect(opened?.sender_verification).not.toBe("verified");
  }, 60000);
});
