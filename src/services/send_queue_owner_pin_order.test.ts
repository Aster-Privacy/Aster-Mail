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

import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  owner: "",
  sealed_for: [] as string[][],
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) =>
    username === "contact"
      ? { data: { public_key: h.owner } }
      : { code: "NOT_FOUND", error: "not found" },
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({
    user: { email: "sender@astermail.org", username: "sender" },
  }),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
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

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => true),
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

vi.mock("@/services/crypto/key_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/crypto/key_manager")>()),
  encrypt_message_multi: vi.fn(async (_body: string, keys: string[]) => {
    h.sealed_for.push(keys);

    return "sealed";
  }),
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: vi.fn(async () => null),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      /\/(prekey-bundle|identity)\/contact(\?|$)/.test(url)
        ? { data: h.bundle }
        : { code: "NOT_FOUND" },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import {
  ensure_post_quantum_consent,
  set_post_quantum_prompt_handler,
} from "./post_quantum_consent";
import {
  set_key_trust_prompt_handler,
  confirm_internal_key_trust,
} from "./key_trust_consent";
import { check_scheduled_send } from "./scheduled_send_gate";
import { encrypt_for_recipients } from "./send_queue_body_encryption";

import { en } from "@/lib/i18n/translations/en";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { sign_ratchet_prekey_bundle } from "@/services/crypto/key_manager_pgp_signing";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";
import {
  check_and_pin_identity,
  check_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_manager";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { get_recipient_identity_status } from "@/services/crypto/recipient_identity_check";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";

const SENDER = "sender@astermail.org";
const CONTACT = "contact@astermail.org";
const PASSPHRASE = "test passphrase";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;
type OwnerKey = { privateKey: string; publicKey: string };

let sender_vault: EncryptedVault;
let owner: OwnerKey;
let keys: Keys;

async function publish(
  signature: "unsigned" | "signed",
  post_quantum: boolean,
): Promise<void> {
  h.owner = owner.publicKey;

  const pq_identity = post_quantum ? keys.pq_identity_public : null;

  h.bundle = {
    kem_identity_key: keys.identity_public,
    signed_prekey: keys.signed_prekey_public,
    signed_prekey_signature:
      signature === "unsigned"
        ? btoa("plain digest")
        : await sign_ratchet_prekey_bundle(
            owner.privateKey,
            PASSPHRASE,
            keys.identity_public,
            keys.signed_prekey_public,
            pq_identity,
          ),
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: pq_identity,
    pq_capable: true,
  };
}

function send_with_grant(): Promise<unknown> {
  return encrypt_for_recipients(
    "body",
    [CONTACT],
    SENDER,
    issue_post_quantum_grant([CONTACT], {}),
  );
}

async function compose_and_send(): Promise<unknown> {
  const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

  expect(consent.proceed).toBe(true);

  return encrypt_for_recipients(
    "body",
    [CONTACT],
    SENDER,
    consent.post_quantum_grant,
  );
}

beforeAll(async () => {
  const own = (await generate_ratchet_keys())!;

  sender_vault = {
    identity_key: "",
    ratchet_identity_key: own.identity_jwk,
    ratchet_identity_public: own.identity_public,
    ratchet_signed_prekey: own.signed_prekey_jwk,
    ratchet_signed_prekey_public: own.signed_prekey_public,
    ratchet_pq_identity_key: own.pq_identity_secret,
    ratchet_pq_identity_public: own.pq_identity_public,
    ratchet_pq_identity_seed: own.pq_identity_seed,
  } as unknown as EncryptedVault;
  keys = (await generate_ratchet_keys())!;
  owner = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: CONTACT }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
}, 30000);

beforeEach(() => {
  h.vault = sender_vault;
  h.bundle = null;
  h.owner = "";
  h.sealed_for = [];
  h.store.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
  set_post_quantum_prompt_handler(async () => true);
  set_key_trust_prompt_handler(async () => true);
});

describe("account key fallback for a contact whose identity is saved", () => {
  beforeEach(async () => {
    await check_and_pin_identity(CONTACT, keys.identity_public);
  });

  it("is refused when no owner key is saved", async () => {
    await publish("unsigned", true);

    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  });

  it("is refused when the owner key was saved after the identity", async () => {
    await publish("unsigned", true);
    await check_owner_key_pin(CONTACT, owner.publicKey);

    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);
  });

  it("goes through once the user accepts the key from the compose notice", async () => {
    await publish("unsigned", true);
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await expect(compose_and_send()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );

    expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");
    expect(await confirm_internal_key_trust([CONTACT], [], SENDER)).toBe(
      "trusted",
    );

    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });

  it("offers the key prompt after a refused send to a contact without post-quantum keys", async () => {
    await publish("signed", false);
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );
    expect(h.sealed_for).toEqual([]);

    const prompt = vi.fn(async () => true);

    set_key_trust_prompt_handler(prompt);
    expect(await get_recipient_identity_status(CONTACT)).toBe("untrusted");
    await expect(compose_and_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });
});

describe("a scheduled send to a contact whose identity is saved", () => {
  const schedule = () =>
    check_scheduled_send(
      [CONTACT],
      SENDER,
      new Date(Date.now() + 3_600_000),
      false,
    );

  it("is held until the user accepts the key, then goes through", async () => {
    await check_and_pin_identity(CONTACT, keys.identity_public);
    await publish("signed", false);
    await check_owner_key_pin(CONTACT, owner.publicKey);
    await expect(send_with_grant()).rejects.toThrow(
      en.errors.recipient_key_untrusted,
    );

    set_key_trust_prompt_handler(async () => false);
    expect(await schedule()).toMatchObject({ proceed: false });
    expect(h.sealed_for).toEqual([]);

    set_key_trust_prompt_handler(async () => true);

    const gate = await schedule();

    expect(gate.proceed).toBe(true);
    await expect(
      encrypt_for_recipients(
        "body",
        [CONTACT],
        SENDER,
        gate.proceed ? gate.post_quantum_grant : undefined,
      ),
    ).resolves.toMatchObject({ is_encrypted: true });
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });
});

describe("account key fallback for a first contact", () => {
  it("stays available", async () => {
    await publish("unsigned", true);

    await expect(send_with_grant()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.sealed_for).toEqual([[owner.publicKey]]);
  });
});
