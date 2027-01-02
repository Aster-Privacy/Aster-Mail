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
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async () => ({
    data: {
      public_key: h.owner,
      internal: true,
    },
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
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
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

import {
  open_contact,
  reset_contact_entry_state,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import { address_owner_binding_text } from "@/services/crypto/address_entry_owner_binding";
import { resolve_recipient_bundle } from "@/services/crypto/address_identity_directory";
import { sign_address_entry } from "@/services/crypto/address_identity_entry";
import { note_owner_key_evidence } from "@/services/crypto/owner_key_evidence";
import { file_key_review } from "@/services/account_key_standing";
import { compute_hash } from "@/services/crypto/key_manager_core";
import { base64_to_array } from "@/services/crypto/base64";
import {
  sign_cleartext,
  sign_ratchet_prekey_bundle,
} from "@/services/crypto/key_manager_pgp_signing";
import {
  check_and_pin_identity,
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  owner_key_fingerprint,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  RecipientKeysChangedError,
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
import {
  RecipientKeyUncheckedError,
  RecipientKeyUntrustedError,
  RecipientVerificationUnreadableError,
} from "@/services/crypto/ratchet_types";
import { encrypted_get } from "@/services/crypto/encrypted_storage";
import { RatchetLookupUnavailableError } from "@/services/crypto/ratchet_lookup_outcome";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import {
  SAFETY_NUMBER_VERIFIED_PREFIX,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";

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

async function send_once(text: string, allowed_identity: string) {
  return encrypt_for_ratchet_recipient(
    SENDER,
    CONTACT,
    "contact",
    text,
    sender_vault,
    undefined,
    undefined,
    undefined,
    undefined,
    allowed_identity,
  );
}

async function expect_comparison_needed(text: string): Promise<void> {
  await expect(send(text)).rejects.toBeInstanceOf(RecipientKeyUncheckedError);
}

async function accept_offered_key() {
  const change = await describe_recipient_identity_change(CONTACT);

  expect(await trust_recipient_identity(CONTACT, change.keys)).toBe("trusted");

  return change;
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

describe("contact published with an address entry", () => {
  it("saves both keys on first contact and follows the owner key later", async () => {
    const first = await publish_address_entry(first_owner, first_keys);

    expect(await send("one")).not.toBeNull();
    expect(await saved_identity()).toBe(await fingerprint_of(first));
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");

    const later = await publish_address_entry(first_owner, later_keys, [
      first_keys,
    ]);

    expect(await resolve_recipient_bundle("contact", CONTACT)).toMatchObject({
      scoped: true,
      trust: "entry",
      owner_pin: "ok",
    });
    expect(await send("two")).not.toBeNull();
    expect(await saved_identity()).toBe(await fingerprint_of(later));
  });

  it("keeps the saved identity when no owner key is saved", async () => {
    await check_and_pin_identity(CONTACT, first_keys.identity_public);
    await publish_address_entry(later_owner, later_keys);

    await expect_refused("one");
    expect(await saved_identity()).toBe(
      await fingerprint_of(first_keys.identity_public),
    );
  });

  it("keeps the saved identity when the owner key was saved late", async () => {
    await check_and_pin_identity(CONTACT, first_keys.identity_public);
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    await publish_address_entry(later_owner, later_keys);
    await expect_refused("two");
    expect(await saved_identity()).toBe(
      await fingerprint_of(first_keys.identity_public),
    );
  });

  it("keeps a saved address identity when the owner key was saved late", async () => {
    const first = await publish_address_entry(later_owner, first_keys);

    await check_and_pin_identity(CONTACT, first, false, true, true);
    expect(await send("one")).not.toBeNull();
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });

    await publish_address_entry(later_owner, later_keys);
    await expect_refused("two");
    expect(await saved_identity()).toBe(await fingerprint_of(first));
  });

  it("sends again after the changed address entry is accepted", async () => {
    const first = await publish_address_entry(later_owner, first_keys);

    await check_and_pin_identity(CONTACT, first, false, true, true);
    expect(await send("one")).not.toBeNull();

    await publish_address_entry(later_owner, later_keys);
    await expect_refused("two");
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );
    expect(await send("two")).not.toBeNull();
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
  });
});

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

async function publish_unsigned_entry(keys: Keys): Promise<string> {
  const contact_bundle = h.bundle;
  const contact_owner = h.owner;
  const identity = await publish_address_entry(first_owner, keys);
  const { owner_signature: _signature, ...unsigned } =
    h.address_bundle as Record<string, unknown>;

  h.address_bundle = unsigned;
  h.bundle = contact_bundle;
  h.owner = contact_owner;

  return identity;
}

async function accept_as_earlier_release(identity_key: string): Promise<void> {
  await trust_recipient_keys(
    CONTACT,
    identity_key,
    first_owner.publicKey,
    null,
    true,
  );
}

function forget_signature_check(value: unknown): void {
  if (!value || typeof value !== "object") return;

  delete (value as Record<string, unknown>).signed_pin_fingerprint;
  Object.values(value).forEach(forget_signature_check);
}

function record_names(): string[] {
  return [...h.store.keys()].filter((name) =>
    name.startsWith("safety_number_verified_"),
  );
}

describe("a key compared with the contact", () => {
  it("is reviewed for files once more for each other key a message names", async () => {
    const identity = await publish_address_entry(first_owner, first_keys);

    expect(await send("one")).not.toBeNull();
    await verify_contact();
    for (const named of ["ab", "cd"]) {
      await note_owner_key_evidence(CONTACT, identity, named.repeat(20));
      expect(await file_key_review(CONTACT)).toBe("unconfirmed");
      advance_clock();
      await verify_contact();
      expect(await file_key_review(CONTACT)).toBe("none");
      advance_clock();
    }
  });
});

describe("saved verification that cannot be read", () => {
  beforeEach(async () => {
    h.offline = false;
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    expect(record_names()).toHaveLength(1);
  });

  async function expect_stopped_until_removed(): Promise<void> {
    h.vault = sender_vault;
    await expect(send("two")).rejects.toBeInstanceOf(
      RecipientVerificationUnreadableError,
    );
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("unreadable");
    expect(record_names().length).toBeGreaterThan(0);

    await clear_safety_number_verification(CONTACT);

    expect(await read_safety_number_state(CONTACT)).toBe("unverified");
    h.vault = sender_vault;
    expect(await send("two")).not.toBeNull();
  }

  it("stops an unopenable record until the user removes it", async () => {
    const readable = vi.mocked(encrypted_get).getMockImplementation()!;

    onTestFinished(() => {
      vi.mocked(encrypted_get).mockImplementation(readable);
    });
    vi.mocked(encrypted_get).mockImplementation(async (key: string) =>
      !key.startsWith("safety_number_verified_") && h.store.has(key)
        ? JSON.parse(JSON.stringify(h.store.get(key)))
        : null,
    );

    await expect_stopped_until_removed();
  });

  it("stops a conflicting record until the user removes it", async () => {
    const [name] = record_names();
    const record = h.store.get(name) as Record<string, unknown>;

    h.store.set(`safety_number_verified_${CONTACT}`, {
      ...record,
      contact_fingerprint: "another",
    });
    reset_storage_name_state();

    await expect_stopped_until_removed();
  });
});

describe("verified contact whose identity key is replaced", () => {
  beforeEach(() => {
    h.offline = false;
  });

  it("sends after a signed rotation on a record saved by an earlier release", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    h.store.forEach(forget_signature_check);

    const rotated = await publish_address_entry(first_owner, later_keys, [
      first_keys,
    ]);

    expect(await send("two")).not.toBeNull();
    expect(await saved_identity()).toBe(await fingerprint_of(rotated));

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("verified");
  });

  it("does not use an old session for an unsigned key once another is published", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    await accept_as_earlier_release(await publish_unsigned_entry(later_keys));
    await publish_unsigned_entry(third_keys);

    await expect_refused("two");
  });

  it("fails as retryable and claims no change when the key cannot be fetched", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    h.store.forEach(forget_signature_check);
    h.offline = true;

    await expect(send("two")).rejects.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );
    sign_in();
    expect(await read_safety_number_state(CONTACT)).not.toBe("changed");

    h.offline = false;
    h.vault = sender_vault;
    expect(await send("two")).not.toBeNull();
  });

  it("sends after one confirmation when an unsigned key arrives signed", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    await accept_as_earlier_release(await publish_unsigned_entry(later_keys));
    await expect_refused("two");
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");

    h.vault = sender_vault;
    await publish_address_entry(first_owner, later_keys, [first_keys]);

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("verified");
    h.vault = sender_vault;
    await expect_refused("two");
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );
    expect(await send("two")).not.toBeNull();
  });

  it("claims nothing when the lookup fails after an unsigned answer", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    await accept_as_earlier_release(await publish_unsigned_entry(later_keys));
    await expect_refused("two");

    h.offline = true;

    await expect(send("two")).rejects.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBeNull();
  });

  it("reads as changed after an unsigned replacement is trusted", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();

    const replacement = await publish_unsigned_entry(later_keys);

    await expect_refused("two");
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );
    expect(await saved_identity()).toBe(await fingerprint_of(replacement));

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
    expect((await load_safety_number(CONTACT))?.state).toBe("changed");
    h.vault = sender_vault;
    await expect_comparison_needed("two");
  });

  it("stops sending to an unsigned key an earlier release accepted", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();

    const replacement = await publish_unsigned_entry(later_keys);

    await accept_as_earlier_release(replacement);

    await expect_refused("two");
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
    h.vault = sender_vault;
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );
    await expect_comparison_needed("two");
  });

  it("never reads as verified for an unsigned key accepted before the update", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();
    await accept_as_earlier_release(await publish_unsigned_entry(later_keys));
    h.store.forEach(forget_signature_check);

    sign_in();
    h.offline = true;
    expect(await read_safety_number_state(CONTACT)).toBeNull();

    h.offline = false;
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
  });

  it("does not prompt for a contact that was never verified", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    const replacement = await publish_unsigned_entry(later_keys);

    await accept_as_earlier_release(replacement);

    expect(await send("two")).not.toBeNull();
  });

  it("stays verified when the compared key signed the replacement", async () => {
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await verify_contact();

    const rotated = await publish_address_entry(first_owner, later_keys, [
      first_keys,
    ]);

    expect(await send("two")).not.toBeNull();
    expect(await saved_identity()).toBe(await fingerprint_of(rotated));

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("verified");
    expect((await load_safety_number(CONTACT))?.state).toBe("verified");
  });
});

describe("accepting a key the known account key did not sign", () => {
  beforeEach(async () => {
    h.offline = false;
    await publish_address_entry(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
  });

  it("asks a verified contact's sender to compare again", async () => {
    await verify_contact();
    const replacement = await publish_unsigned_entry(later_keys);

    await expect_refused("two");
    const change = await accept_offered_key();

    expect(change.unsigned).toBe(true);
    await expect_comparison_needed("two");
    await expect_comparison_needed("three");

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
    expect(
      await mark_safety_number_verified((await load_safety_number(CONTACT))!),
    ).toBe("unbound");

    h.vault = sender_vault;
    expect(
      await send_once("two", await fingerprint_of(replacement)),
    ).not.toBeNull();
    await expect_comparison_needed("three");

    expect(await clear_safety_number_verification(CONTACT)).toBe(true);
    expect(await send("three")).not.toBeNull();
  });

  it("keeps sending to a verified contact whose key was accepted before the update", async () => {
    await verify_contact();
    const replacement = await publish_unsigned_entry(later_keys);

    await expect_refused("two");
    await trust_recipient_keys(
      CONTACT,
      replacement,
      first_owner.publicKey,
      null,
      true,
      true,
    );

    expect(await send("two")).not.toBeNull();
    expect(await send("three")).not.toBeNull();
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
  });

  it("sends after one confirmation when the contact was never verified", async () => {
    await publish_unsigned_entry(later_keys);
    await expect_refused("two");

    expect((await accept_offered_key()).unsigned).toBe(true);
    expect(await send("two")).not.toBeNull();
    expect(await send("three")).not.toBeNull();
  });

  it("verifies again after a reset that replaced both keys", async () => {
    await verify_contact();
    await publish_address_entry(later_owner, later_keys);
    await expect_refused("two");

    expect((await accept_offered_key()).unsigned).toBe(true);
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
    h.vault = sender_vault;
    await expect_comparison_needed("two");

    await verify_contact();
    expect(await send("two")).not.toBeNull();
  });

  it("sends again once the known account key signs the accepted key", async () => {
    await verify_contact();
    await publish_unsigned_entry(later_keys);
    await expect_refused("two");
    await accept_offered_key();
    await expect_comparison_needed("two");

    await publish_address_entry(first_owner, later_keys, [first_keys]);

    expect(await send("two")).not.toBeNull();
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("verified");
  });

  it("asks to compare again when only the account key changed", async () => {
    await verify_contact();
    await publish_address_entry(later_owner, first_keys);

    expect((await accept_offered_key()).unsigned).toBe(true);
    await expect_comparison_needed("two");
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");

    await verify_contact();
    expect(await send("two")).not.toBeNull();
  });

  it("asks to compare again when the keys change one after the other", async () => {
    await verify_contact();
    await publish_address_entry(later_owner, first_keys);
    await accept_offered_key();

    await publish_address_entry(later_owner, later_keys);
    await expect(send("three")).rejects.toThrow();
    await accept_offered_key();
    await expect_comparison_needed("three");

    await verify_contact();
    expect(await send("three")).not.toBeNull();
  });

  it("asks to compare when a later key follows an account key accepted before the update", async () => {
    await verify_contact();
    await trust_recipient_keys(
      CONTACT,
      await publish_address_entry(later_owner, first_keys),
      later_owner.publicKey,
      null,
      true,
      true,
    );
    expect(await send("two")).not.toBeNull();
    expect(await send("three")).not.toBeNull();

    await publish_address_entry(later_owner, later_keys);
    await expect(send("four")).rejects.toThrow();
    await accept_offered_key();
    await expect_comparison_needed("four");

    await verify_contact();
    expect(await send("four")).not.toBeNull();
  });

  it("asks to compare when the account key changed while no encryption key was published", async () => {
    await verify_contact();
    h.owner = later_owner.publicKey;
    h.bundle = null;
    h.address_bundle = null;
    expect((await accept_offered_key()).unsigned).toBe(true);

    await publish_address_entry(later_owner, later_keys);
    await expect(send("two")).rejects.toThrow();
    await accept_offered_key();
    await expect_comparison_needed("two");
  });

  it("keeps sending after a reset that version 1.5.9 accepted, until a key changes again", async () => {
    const compared = await saved_identity();

    await verify_contact();
    await trust_recipient_keys(
      CONTACT,
      await publish_address_entry(later_owner, later_keys),
      later_owner.publicKey,
      null,
      true,
    );
    await write_contact_entry(
      SAFETY_NUMBER_VERIFIED_PREFIX,
      (await open_contact(CONTACT))!,
      {
        own_fingerprint: await owner_key_fingerprint(own_owner.publicKey),
        contact_fingerprint: await owner_key_fingerprint(first_owner.publicKey),
        verified_at: Date.now(),
        pin_fingerprint: compared,
      },
    );

    expect(await send("two")).not.toBeNull();
    expect(await send("three")).not.toBeNull();
    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
    h.vault = sender_vault;

    await publish_address_entry(later_owner, third_keys);
    await expect(send("four")).rejects.toThrow();
    await accept_offered_key();
    await expect_comparison_needed("four");
  });

  it("sends after one confirmation when the account key of an unverified contact changed", async () => {
    await publish_address_entry(later_owner, first_keys);

    expect((await accept_offered_key()).unsigned).toBe(true);
    expect(await send("two")).not.toBeNull();
    expect(await send("three")).not.toBeNull();
  });

  it("says nothing when the same key is published without a signature", async () => {
    await publish_unsigned_entry(first_keys);

    expect(
      (await describe_recipient_identity_change(CONTACT)).unsigned,
    ).toBeUndefined();
  });

  it("says nothing when the known account key signed the new key", async () => {
    await publish_address_entry(first_owner, later_keys);

    expect(
      (await describe_recipient_identity_change(CONTACT)).unsigned,
    ).toBeUndefined();
  });

  it("does not save an unsigned key that was shown as signed", async () => {
    await publish_address_entry(first_owner, later_keys);
    const shown = await describe_recipient_identity_change(CONTACT);

    h.address_bundle = {
      ...(h.address_bundle as Record<string, unknown>),
      owner_signature: null,
    };

    await expect(
      trust_recipient_identity(CONTACT, shown.keys),
    ).rejects.toBeInstanceOf(RecipientKeysChangedError);
  });
});

describe("contact that publishes no account signature", () => {
  it("keeps sending without a prompt while the key stays the same", async () => {
    const identity = await publish_unsigned_entry(first_keys);

    h.owner = first_owner.publicKey;
    await check_and_pin_identity(CONTACT, identity, false, true, true);

    expect(await send("one")).not.toBeNull();
    expect(await send("two")).not.toBeNull();
  });

  it("says nothing more when no account key is saved", async () => {
    const identity = await publish_unsigned_entry(first_keys);

    h.owner = first_owner.publicKey;
    await check_and_pin_identity(CONTACT, identity, false, true, true);
    expect(
      (await describe_recipient_identity_change(CONTACT)).unsigned,
    ).toBeUndefined();

    await publish_unsigned_entry(later_keys);
    expect(
      (await describe_recipient_identity_change(CONTACT)).unsigned,
    ).toBeUndefined();
  });

  it("says nothing on first contact with an address or an account", async () => {
    await publish_unsigned_entry(first_keys);
    h.owner = first_owner.publicKey;
    expect(
      (await describe_recipient_identity_change(CONTACT)).unsigned,
    ).toBeUndefined();

    await publish(first_owner, first_keys);
    h.address_bundle = null;
    expect(
      (await describe_recipient_identity_change(CONTACT)).unsigned,
    ).toBeUndefined();
    expect(await send("one")).not.toBeNull();
  });
});

describe("contact verified before any identity key was saved", () => {
  beforeEach(async () => {
    await publish_address_entry(first_owner, first_keys);
    await verify_contact();
    expect(await saved_identity()).toBeNull();
  });

  it("reads as changed when an unsigned key is saved later", async () => {
    await check_and_pin_identity(
      CONTACT,
      await publish_unsigned_entry(later_keys),
    );

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("changed");
  });

  it("stays verified when the saved key was signed by the compared key", async () => {
    expect(await send("one")).not.toBeNull();

    sign_in();
    expect(await read_safety_number_state(CONTACT)).toBe("verified");
  });
});
