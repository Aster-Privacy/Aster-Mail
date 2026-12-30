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

import {
  describe,
  it,
  expect,
  afterEach,
  beforeAll,
  beforeEach,
  vi,
} from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  address_bundle: null as unknown,
  owner: "",
  own_public_key: "",
  store: new Map<string, unknown>(),
  offline: false,
  unopenable: new Set<string>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async () => ({
    data: { public_key: h.owner, internal: true },
  }),
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({
    user: { email: "sender@astermail.org", username: "sender" },
  }),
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
    h.store.has(key) && !h.unopenable.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.unopenable.delete(key);
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/encryption/pgp-key")) {
        return { data: { public_key_armored: h.own_public_key } };
      }
      if (h.offline) return { code: "NETWORK_ERROR" };

      const published =
        (url.includes("scope=address") && h.address_bundle) || h.bundle;

      if (url.includes("prekey-bundle")) return { data: published };
      if (!url.includes("/identity/") || !published) {
        return { code: "NOT_FOUND" };
      }

      const {
        one_time_prekey: _one_time,
        pq_prekey: _pq,
        ...identity
      } = published as Record<string, unknown>;

      return { data: identity };
    }),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { address_owner_binding_text } from "@/services/crypto/address_entry_owner_binding";
import { sign_address_entry } from "@/services/crypto/address_identity_entry";
import {
  sign_cleartext,
  sign_ratchet_prekey_bundle,
} from "@/services/crypto/key_manager_pgp_signing";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_manager";
import {
  clear_safety_number_verification,
  load_safety_number,
  mark_safety_number_verified,
  read_safety_number_state,
} from "@/services/crypto/safety_number_status";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  IDENTITY_PIN_PREFIX,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import {
  ensure_post_quantum_consent,
  set_key_check_prompt_handler,
  type KeyCheckAnswer,
} from "@/services/post_quantum_consent";
import { check_and_pin_identity } from "@/services/crypto/ratchet_identity_pin";
import { get_recipient_identity_status } from "@/services/crypto/recipient_identity_check";
import { get_active_translations } from "@/lib/i18n/translations";
import { encrypt_for_recipients } from "@/services/send_queue_body_encryption";

const SENDER = "sender@astermail.org";
const CONTACT = "contact@astermail.org";
const PASSPHRASE = "test passphrase";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;
type OwnerKey = { privateKey: string; publicKey: string };

let sender_vault: EncryptedVault;
let first_owner: OwnerKey;
let first_keys: Keys;
let later_keys: Keys;
let later_owner: OwnerKey;
let own_owner: OwnerKey;

async function make_owner(): Promise<OwnerKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: CONTACT }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
}

function advance_clock(): void {
  vi.setSystemTime(Date.now() + 2000);
}

async function publish(owner: OwnerKey, keys: Keys): Promise<void> {
  advance_clock();
  h.owner = owner.publicKey;
  h.bundle = {
    kem_identity_key: keys.identity_public,
    signed_prekey: keys.signed_prekey_public,
    signed_prekey_signature: await sign_ratchet_prekey_bundle(
      owner.privateKey,
      PASSPHRASE,
      keys.identity_public,
      keys.signed_prekey_public,
      keys.pq_identity_public,
    ),
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: keys.pq_identity_public,
  };
}

beforeAll(async () => {
  const keys = (await generate_ratchet_keys())!;

  sender_vault = {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
  first_keys = (await generate_ratchet_keys())!;
  later_keys = (await generate_ratchet_keys())!;
  first_owner = await make_owner();
  later_owner = await make_owner();
  own_owner = await make_owner();
}, 30000);

afterEach(() => {
  set_key_check_prompt_handler(null);
  vi.useRealTimers();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  h.vault = sender_vault;
  h.bundle = null;
  h.address_bundle = null;
  h.owner = "";
  h.own_public_key = own_owner.publicKey;
  h.store.clear();
  h.unopenable = new Set();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

async function publish_address_entry(
  owner: OwnerKey,
  keys: Keys,
  previous: Keys[] = [],
): Promise<string> {
  advance_clock();
  const entry = sign_address_entry(
    {
      identity_key: "",
      ratchet_identity_key: keys.identity_jwk,
      ratchet_identity_public: keys.identity_public,
      ratchet_signed_prekey: keys.signed_prekey_jwk,
      ratchet_signed_prekey_public: keys.signed_prekey_public,
      ratchet_pq_identity_key: keys.pq_identity_secret,
      ratchet_pq_identity_public: keys.pq_identity_public,
      ratchet_pq_identity_seed: keys.pq_identity_seed,
      ratchet_previous_keys: previous.map((earlier) => ({
        ratchet_identity_key: earlier.identity_jwk,
        ratchet_identity_public: earlier.identity_public,
        ratchet_signed_prekey: earlier.signed_prekey_jwk,
        ratchet_signed_prekey_public: earlier.signed_prekey_public,
      })),
    } as unknown as EncryptedVault,
    CONTACT,
  )!;
  const signature = await sign_cleartext(
    owner.privateKey,
    PASSPHRASE,
    address_owner_binding_text(entry.address, entry),
  );

  await publish(owner, keys);
  h.address_bundle = {
    kem_identity_key: entry.kem_identity_key,
    signed_prekey: entry.signed_prekey,
    signed_prekey_signature: entry.signed_prekey_signature,
    pq_kem_public_key: entry.pq_kem_public_key,
    one_time_prekey: null,
    pq_prekey: null,
    owner_signature: signature,
    address_scoped: true,
  };

  return entry.kem_identity_key;
}

function sign_in(): void {
  h.vault = { ...sender_vault, identity_key: own_owner.privateKey };
}

async function verify_contact(): Promise<void> {
  sign_in();
  const view = await load_safety_number(CONTACT);

  expect(view).not.toBeNull();
  expect(await mark_safety_number_verified(view!)).toBe("verified");
  expect(await read_safety_number_state(CONTACT)).toBe("verified");
  h.vault = sender_vault;
}

async function publish_unsigned_entry(
  keys: Keys,
  owner: OwnerKey = first_owner,
): Promise<string> {
  const identity = await publish_address_entry(owner, keys);
  const { owner_signature: _signature, ...unsigned } =
    h.address_bundle as Record<string, unknown>;

  h.address_bundle = unsigned;

  return identity;
}

function forget_signature_check(value: unknown): void {
  if (!value || typeof value !== "object") return;

  delete (value as Record<string, unknown>).signed_pin_fingerprint;
  Object.values(value).forEach(forget_signature_check);
}

async function send(
  text: string,
  grant?: Parameters<typeof encrypt_for_recipients>[3],
): Promise<string> {
  return encrypt_for_recipients(text, [CONTACT], SENDER, grant).then(
    (result) => (result.is_encrypted ? "sealed" : "not sealed"),
    (error: Error) => error.message,
  );
}

async function state(): Promise<string | null> {
  sign_in();
  const current = await read_safety_number_state(CONTACT);

  h.vault = sender_vault;

  return current;
}

function errors() {
  return get_active_translations().errors;
}

function answer_with(answer: KeyCheckAnswer) {
  const handler = vi.fn(async (): Promise<KeyCheckAnswer> => {
    if (answer === "compared") {
      await publish_address_entry(first_owner, first_keys);
      await verify_contact();
    }

    return answer;
  });

  set_key_check_prompt_handler(handler);

  return handler;
}

async function verified_without_checked_key(): Promise<void> {
  await publish_address_entry(first_owner, first_keys);
  expect(await send("one")).toBe("sealed");
  await verify_contact();
  h.store.forEach(forget_signature_check);
  await publish_unsigned_entry(first_keys);
}

describe("verified contact whose saved key was never checked", () => {
  it("reads as needing another check and marks nothing untrusted", async () => {
    await verified_without_checked_key();

    expect(await state()).toBe("unchecked");
    expect(await send("two")).toBe(errors().recipient_key_unchecked);
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
    expect(await state()).toBe("unchecked");
  });

  it("warns about a key change when the served key differs", async () => {
    await verified_without_checked_key();
    await publish_unsigned_entry(later_keys, later_owner);

    expect(await send("two")).toBe(errors().recipient_key_untrusted);
    expect(await state()).not.toBe("unchecked");
  });

  it("warns about a key change when the key is swapped after a prompt", async () => {
    await verified_without_checked_key();
    expect(await send("two")).toBe(errors().recipient_key_unchecked);
    await publish_unsigned_entry(later_keys, later_owner);

    expect(await send("two")).toBe(errors().recipient_key_untrusted);
  });

  it("needs a comparison when no key is saved", async () => {
    const identity = await publish_unsigned_entry(first_keys);

    await verify_contact();
    h.store.forEach(forget_signature_check);
    await check_and_pin_identity(CONTACT, identity);

    expect(await send("one")).toBe(errors().recipient_key_untrusted);
  });

  it("cannot verify an unbound key and sends after the mark is removed", async () => {
    await verified_without_checked_key();
    sign_in();
    const view = (await load_safety_number(CONTACT))!;

    expect(view.state).toBe("unchecked");
    expect(await mark_safety_number_verified(view)).toBe("unbound");
    expect(await read_safety_number_state(CONTACT)).toBe("unchecked");
    expect(await clear_safety_number_verification(CONTACT)).toBe(true);
    expect(await read_safety_number_state(CONTACT)).toBe("unverified");
    h.vault = sender_vault;

    expect(await send("two")).toBe("sealed");
  });

  it("stops the send when the saved key cannot be read", async () => {
    await verified_without_checked_key();
    h.unopenable = new Set(
      [...h.store.keys()].filter((key) => key.startsWith(IDENTITY_PIN_PREFIX)),
    );
    expect(h.unopenable.size).toBeGreaterThan(0);
    reset_contact_entry_state();

    expect(await send("two")).not.toBe("sealed");
    expect(await state()).not.toBe("unchecked");
  });

  it("asks once, then sends ten messages after a comparison", async () => {
    await verified_without_checked_key();
    const handler = answer_with("compared");

    for (let index = 0; index < 10; index++) {
      const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

      expect(consent.proceed).toBe(true);
      expect(await send(`${index}`, consent.post_quantum_grant)).toBe("sealed");
    }

    expect(handler).toHaveBeenCalledTimes(1);
    expect(await state()).toBe("verified");
  });

  it("sends one message on request without restoring verified", async () => {
    await verified_without_checked_key();
    const handler = answer_with("send_once");
    const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

    expect(consent.proceed).toBe(true);
    expect(await send("two", consent.post_quantum_grant)).toBe("sealed");
    expect(await state()).toBe("unchecked");
    expect(await send("three")).toBe(errors().recipient_key_unchecked);

    await ensure_post_quantum_consent([CONTACT], SENDER);

    expect(handler).toHaveBeenCalledTimes(2);
  });

  it("holds the message when the user cancels", async () => {
    await verified_without_checked_key();
    answer_with("cancel");

    const { check_post_quantum_status } =
      await import("@/services/send_queue_body_encryption");

    expect(await check_post_quantum_status([CONTACT], SENDER)).toEqual({});

    const consent = await ensure_post_quantum_consent([CONTACT], SENDER);

    expect(consent).toEqual({
      proceed: false,
      declined_block: "errors.recipient_key_unchecked",
    });
  });
});
