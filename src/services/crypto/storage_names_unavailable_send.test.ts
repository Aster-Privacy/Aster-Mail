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
  onTestFinished,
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
    get: vi.fn(async (url: string) =>
      h.offline && !url.includes("/encryption/pgp-key")
        ? { code: "NETWORK_ERROR" }
        : url.includes("/encryption/pgp-key")
        ? { data: { public_key_armored: h.own_public_key } }
        : url.includes("prekey-bundle") || url.includes("/identity/")
        ? {
            data:
              (url.includes("scope=address") && h.address_bundle) || h.bundle,
          }
        : { code: "NOT_FOUND" },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import { address_owner_binding_text } from "@/services/crypto/address_entry_owner_binding";
import { sign_address_entry } from "@/services/crypto/address_identity_entry";
import { compute_hash } from "@/services/crypto/key_manager_core";
import { base64_to_array } from "@/services/crypto/base64";
import {
  sign_cleartext,
  sign_ratchet_prekey_bundle,
} from "@/services/crypto/key_manager_pgp_signing";
import {
  check_and_pin_identity,
  lookup_identity_pin_record,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  describe_recipient_identity_change,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import {
  encrypt_for_ratchet_recipient,
  generate_ratchet_keys,
} from "@/services/crypto/ratchet_manager";
import {
  clear_safety_number_verification,
  load_safety_number,
  mark_safety_number_verified,
  read_safety_number_state,
} from "@/services/crypto/safety_number_status";
import { RecipientKeyUntrustedError } from "@/services/crypto/ratchet_types";
import { encrypted_get } from "@/services/crypto/encrypted_storage";
import { RatchetLookupUnavailableError } from "@/services/crypto/ratchet_lookup_outcome";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  RATCHET_STATE_PREFIX,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";

const EXPECTED = "not sealed";
const SENDER = "sender@astermail.org";
const CONTACT = "contact@astermail.org";
const PASSPHRASE = "test passphrase";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;
type OwnerKey = { privateKey: string; publicKey: string };

let sender_vault: EncryptedVault;
let first_owner: OwnerKey;
let later_owner: OwnerKey;
let first_keys: Keys;
let later_keys: Keys;
let third_keys: Keys;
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

async function send(text: string) {
  return encrypt_for_ratchet_recipient(
    SENDER,
    CONTACT,
    "contact",
    text,
    sender_vault,
  );
}

async function expect_refused(text: string): Promise<void> {
  await expect(send(text)).rejects.toBeInstanceOf(RecipientKeyUntrustedError);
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
  third_keys = (await generate_ratchet_keys())!;
  first_owner = await make_owner();
  later_owner = await make_owner();
  own_owner = await make_owner();
}, 30000);

afterEach(() => {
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

async function saved_identity(): Promise<string | null> {
  const pin = await lookup_identity_pin_record(CONTACT);

  return pin && pin !== "unreadable" ? pin.fingerprint : null;
}

async function fingerprint_of(identity_key: string): Promise<string> {
  return compute_hash(base64_to_array(identity_key));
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

function reset_without_recovery(): void {
  h.unopenable = new Set(h.store.keys());
  reset_storage_name_state();
  reset_contact_entry_state();
  h.vault = sender_vault;
}

function start_over(): void {
  h.unopenable.forEach((key) => h.store.delete(key));
  h.unopenable = new Set();
  reset_storage_name_state();
  reset_contact_entry_state();
  h.vault = sender_vault;
}

async function outcome_of(text: string): Promise<string> {
  return send(text).then(
    (sealed) => (sealed ? "sealed" : "not sealed"),
    (error: Error) => `${error.name}: ${error.message}`,
  );
}

describe("sending while saved contact keys cannot be opened", () => {
  beforeEach(async () => {
    h.unopenable = new Set();
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
  });

  it("treats a never verified contact as it did before", async () => {
    reset_without_recovery();

    expect(await outcome_of("two")).toBe(EXPECTED);
  });

  it("does not send on a kept session to a verified contact", async () => {
    await verify_contact();
    h.unopenable = new Set(
      [...h.store.keys()].filter(
        (key) => !key.startsWith(RATCHET_STATE_PREFIX),
      ),
    );
    reset_storage_name_state();
    reset_contact_entry_state();

    expect(await outcome_of("two")).toBe(EXPECTED);
  });

  it("sends again after starting over and reads unverified", async () => {
    await verify_contact();
    reset_without_recovery();

    expect(await outcome_of("two")).toBe(EXPECTED);

    start_over();

    expect(await outcome_of("three")).toBe("sealed");
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("unverified");
  });
});
