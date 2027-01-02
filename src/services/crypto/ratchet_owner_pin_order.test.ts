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
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async () => ({ data: { public_key: h.owner } }),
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
    get: vi.fn(async (url: string) =>
      url.includes("prekey-bundle") || url.includes("/identity/")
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

import {
  reset_contact_entry_state,
  with_contact_lock,
  write_contact_entry,
} from "@/services/crypto/contact_entries";
import { vouch_owner_pin_in_lock } from "@/services/crypto/owner_pin_order";
import {
  load_owner_pin,
  merge_owner_pins,
  type StoredOwnerKeyPin,
} from "@/services/crypto/ratchet_pin_records";
import { address_owner_binding_text } from "@/services/crypto/address_entry_owner_binding";
import { resolve_recipient_bundle } from "@/services/crypto/address_identity_directory";
import { sign_address_entry } from "@/services/crypto/address_identity_entry";
import { compute_hash } from "@/services/crypto/key_manager_core";
import { base64_to_array } from "@/services/crypto/base64";
import {
  sign_cleartext,
  sign_ratchet_prekey_bundle,
} from "@/services/crypto/key_manager_pgp_signing";
import { is_owner_pin_satisfied } from "@/services/crypto/owner_pin_gate";
import { SAFETY_NUMBER_VERIFIED_PREFIX } from "@/services/crypto/storage_entry_owner";
import { read_verification } from "@/services/crypto/safety_number_record";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  open_pin_contact,
  owner_key_fingerprint,
  replace_owner_key_pin,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { assert_owner_key_confirmed } from "@/services/send_queue_recipients";
import { attachment_first_contacts } from "@/services/unconfirmed_recipient_keys";
import {
  describe_recipient_identity_change,
  get_recipient_identity_status,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";
import {
  encrypt_for_ratchet_recipient,
  generate_ratchet_keys,
} from "@/services/crypto/ratchet_manager";
import { RecipientKeyUntrustedError } from "@/services/crypto/ratchet_types";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
import { settle_sender_verification } from "@/services/crypto/sender_verification";
import {
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
  SAFETY_NUMBER_VERIFIED_PREFIX,
  SENDER_HISTORY_PREFIX,
  canonical_storage_name,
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

async function settle_mail_signed_by(owner: OwnerKey) {
  return settle_sender_verification(
    CONTACT,
    [owner.publicKey],
    "verified",
    async () => false,
  );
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
}, 30000);

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  h.vault = sender_vault;
  h.bundle = null;
  h.address_bundle = null;
  h.owner = "";
  h.store.clear();
  reset_storage_name_state();
  reset_contact_entry_state();
  clear_ratchet_verification_status();
});

describe("contact with both keys saved in one first send", () => {
  it("follows a new identity signed by the saved owner key", async () => {
    await publish(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    await publish(first_owner, later_keys);
    expect(await send("two")).not.toBeNull();
  });

  it("refuses a new identity signed by another owner key", async () => {
    await publish(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    await publish(later_owner, later_keys);
    await expect_refused("two");
  });
});

describe("contact whose identity was saved before any owner key", () => {
  beforeEach(async () => {
    await check_and_pin_identity(CONTACT, first_keys.identity_public);
    expect(await lookup_owner_key_pin(CONTACT)).toBeNull();
  });

  it("stays possible to write to", async () => {
    await publish(first_owner, first_keys);

    expect(await send("one")).not.toBeNull();
    expect(await send("two")).not.toBeNull();
  });

  it("refuses a new identity straight away", async () => {
    await publish(later_owner, later_keys);
    await expect_refused("one");
  });

  it("does not show mail as verified on an owner key nothing here confirms", async () => {
    expect(await settle_mail_signed_by(later_owner)).toBe("no_keys");
  });

  it("refuses a new identity after mail signed by the same owner key", async () => {
    await settle_mail_signed_by(later_owner);
    await publish(later_owner, later_keys);

    await expect_refused("one");
  });

  it("refuses a new identity after a send that saved its owner key", async () => {
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({
      fingerprint: await owner_key_fingerprint(later_owner.publicKey),
    });

    await publish(later_owner, later_keys);
    await expect_refused("two");
  });

  it("does not admit a sender identity other than the saved one", async () => {
    await publish(later_owner, later_keys);

    expect(
      await is_owner_pin_satisfied(CONTACT, later_keys.identity_public),
    ).toBe(false);
  });
});

describe("contact known only from received mail", () => {
  beforeEach(async () => {
    await write_contact_entry(
      SENDER_HISTORY_PREFIX,
      (await open_pin_contact(CONTACT))!,
      [first_keys.identity_public],
    );
  });

  it("refuses a different identity after mail signed by its owner key", async () => {
    await settle_mail_signed_by(later_owner);
    await publish(later_owner, later_keys);

    await expect_refused("one");
    expect(await lookup_identity_pin_record(CONTACT)).toBeNull();
  });

  it("refuses a different identity after the safety number view saved the owner key", async () => {
    await check_owner_key_pin(CONTACT, later_owner.publicKey);
    await publish(later_owner, later_keys);

    await expect_refused("one");
  });

  it("asks before a new identity after a first send under an unconfirmed owner key", async () => {
    await settle_mail_signed_by(later_owner);
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    await publish(later_owner, later_keys);
    await expect_refused("two");
    expect(await saved_identity()).toBe(
      await fingerprint_of(first_keys.identity_public),
    );
  });

  it("keeps sending and verifying mail for the received identity", async () => {
    expect(await settle_mail_signed_by(first_owner)).toBe("verified");
    await publish(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    expect(await send("two")).not.toBeNull();
    expect(await settle_mail_signed_by(first_owner)).toBe("verified");
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
  });

  it("asks before attachments and keeps text open to that contact", async () => {
    await settle_mail_signed_by(first_owner);
    await publish(first_owner, first_keys);
    h.bundle = { ...(h.bundle as object), x3dh_max_version: 3 };
    expect(await send("one")).not.toBeNull();

    await expect(
      attachment_first_contacts([CONTACT], SENDER),
    ).rejects.toThrow();
    await expect(assert_owner_key_confirmed(CONTACT)).resolves.toBeUndefined();
    expect(await send("two")).not.toBeNull();
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
  });

  it("does not bind another sender identity to the held owner key", async () => {
    await settle_mail_signed_by(later_owner);
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await publish(later_owner, later_keys);

    expect(
      await is_owner_pin_satisfied(CONTACT, later_keys.identity_public),
    ).toBe(false);
  });

  it("follows the changed identity once it is accepted", async () => {
    await settle_mail_signed_by(later_owner);
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await publish(later_owner, later_keys);
    await expect_refused("two");
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );

    expect(await send("two")).not.toBeNull();
    await publish(later_owner, third_keys);
    expect(await send("three")).not.toBeNull();
  });

  it("marks a compared contact when another owner key is confirmed", async () => {
    const slot = (await open_pin_contact(CONTACT))!;
    const compared = await owner_key_fingerprint(first_owner.publicKey);
    const accepted = await owner_key_fingerprint(later_owner.publicKey);

    await write_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot, {
      own_fingerprint: "own",
      contact_fingerprint: compared,
      verified_at: 1,
    });
    await replace_owner_key_pin(CONTACT, first_owner.publicKey);
    expect(await read_verification(slot)).not.toHaveProperty(
      "unsigned_pin_fingerprint",
    );
    await replace_owner_key_pin(CONTACT, later_owner.publicKey);
    expect(await read_verification(slot)).toMatchObject({
      contact_fingerprint: compared,
      unsigned_pin_fingerprint: accepted,
    });
  });

  it("follows a confirmed owner key after the first send", async () => {
    await replace_owner_key_pin(CONTACT, first_owner.publicKey);
    await publish(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    await publish(first_owner, later_keys);
    expect(await send("two")).not.toBeNull();
  });

  it("follows an endorsed rotation after the first send", async () => {
    vi.stubEnv("VITE_ADDRESS_IDENTITY_MODE", "1");

    const first = await publish_address_entry(first_owner, first_keys);

    await write_contact_entry(
      SENDER_HISTORY_PREFIX,
      (await open_pin_contact(CONTACT))!,
      [first],
    );
    await settle_mail_signed_by(first_owner);
    expect(await send("one")).not.toBeNull();

    const later = await publish_address_entry(first_owner, later_keys, [
      first_keys,
    ]);

    expect(await send("two")).not.toBeNull();
    expect(await saved_identity()).toBe(await fingerprint_of(later));
  });

  it("follows an owner key the user confirmed", async () => {
    await replace_owner_key_pin(CONTACT, later_owner.publicKey);
    await publish(later_owner, later_keys);

    expect(await send("one")).not.toBeNull();
  });

  it("follows an owner key the user compared by hand", async () => {
    await settle_mail_signed_by(later_owner);
    await write_contact_entry(
      SAFETY_NUMBER_VERIFIED_PREFIX,
      (await open_pin_contact(CONTACT))!,
      {
        contact_fingerprint: await owner_key_fingerprint(later_owner.publicKey),
      },
    );
    await publish(later_owner, later_keys);

    expect(await send("one")).not.toBeNull();
  });

  it("sends after the changed identity is accepted", async () => {
    await settle_mail_signed_by(later_owner);
    await publish(later_owner, later_keys);
    await expect_refused("one");
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );

    expect(await send("one")).not.toBeNull();
  });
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

const SAVED_AT = 1_700_000_000_000;

async function place_earlier_pins(gap_ms: number): Promise<void> {
  const slot = (await open_pin_contact(CONTACT))!;

  await check_and_pin_identity(CONTACT, first_keys.identity_public);
  const saved = [...h.store.entries()].find(([name]) =>
    name.startsWith(IDENTITY_PIN_PREFIX),
  )![1] as Record<string, unknown>;

  await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
    ...saved,
    pinned_at: SAVED_AT,
  });
  await write_contact_entry(OWNER_KEY_PIN_PREFIX, slot, {
    fingerprint: await owner_key_fingerprint(later_owner.publicKey),
    pinned_at: SAVED_AT + gap_ms,
  });
}

async function stored_owner_pin(): Promise<StoredOwnerKeyPin | null> {
  const read = await load_owner_pin((await open_pin_contact(CONTACT))!);

  return read.state === "found" ? read.value : null;
}

describe("pins saved by an earlier version", () => {
  it.each([-5_000, 0, 60_000])(
    "keeps following the owner key saved %i ms after the identity",
    async (gap_ms) => {
      await place_earlier_pins(gap_ms);
      await publish(later_owner, later_keys);

      expect(await send("one")).not.toBeNull();
      expect((await stored_owner_pin())?.saved_late).toBe(false);

      await publish(later_owner, third_keys);
      expect(await send("two")).not.toBeNull();
    },
  );

  it.each([60_001, -60_001, -3_600_000])(
    "asks about a new identity when the owner key was saved %i ms after it",
    async (gap_ms) => {
      await place_earlier_pins(gap_ms);
      await publish(later_owner, first_keys);
      expect(await send("one")).not.toBeNull();

      await publish(later_owner, later_keys);
      await expect_refused("two");
      expect(await settle_mail_signed_by(later_owner)).toBe("no_keys");
    },
  );

  it("keeps following an owner key compared by hand", async () => {
    await place_earlier_pins(3_600_000);
    await write_contact_entry(
      SAFETY_NUMBER_VERIFIED_PREFIX,
      (await open_pin_contact(CONTACT))!,
      {
        contact_fingerprint: await owner_key_fingerprint(later_owner.publicKey),
      },
    );
    await publish(later_owner, later_keys);

    expect(await send("one")).not.toBeNull();
  });

  it("keeps the late mark when only the identity is confirmed", async () => {
    await place_earlier_pins(3_600_000);
    await trust_recipient_keys(CONTACT, later_keys.identity_public, null);

    expect((await stored_owner_pin())?.saved_late).toBe(true);
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });
  });
});

describe("confirming a contact whose owner key was saved late", () => {
  beforeEach(async () => {
    await check_and_pin_identity(CONTACT, first_keys.identity_public);
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });
  });

  it("sends again after the changed keys are accepted", async () => {
    await publish(later_owner, later_keys);
    await expect_refused("two");
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );

    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
    expect(await send("two")).not.toBeNull();
    expect(await settle_mail_signed_by(later_owner)).toBe("verified");
  });

  it("shows the owner key as not confirmed next to the changed identity", async () => {
    await publish(later_owner, later_keys);
    await expect_refused("two");

    expect(
      (await describe_recipient_identity_change(CONTACT)).fingerprints,
    ).toMatchObject([
      {
        kind: "account",
        prior_fingerprint: "",
        new_fingerprint: await owner_key_fingerprint(later_owner.publicKey),
      },
      { kind: "identity" },
    ]);
  });

  it("clears the mark when the owner key is replaced by the user", async () => {
    await replace_owner_key_pin(CONTACT, later_owner.publicKey);

    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
  });

  it("clears the mark when the owner key is compared by hand", async () => {
    const slot = (await open_pin_contact(CONTACT))!;
    const other = await owner_key_fingerprint(first_owner.publicKey);
    const saved = await owner_key_fingerprint(later_owner.publicKey);

    await with_contact_lock(slot, () => vouch_owner_pin_in_lock(slot, other));
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });

    await with_contact_lock(slot, () => vouch_owner_pin_in_lock(slot, saved));
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
  });

  it("keeps the mark through more mail and more sends", async () => {
    expect(await settle_mail_signed_by(later_owner)).toBe("no_keys");
    expect(await send("two")).not.toBeNull();
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });
  });
});

describe("compose status of a saved owner key", () => {
  it.each([
    [0, false],
    [60_000, false],
    [3_600_000, true],
  ])(
    "sends to a contact whose earlier keys were saved %i ms apart",
    async (gap_ms, late) => {
      await place_earlier_pins(gap_ms);
      await publish(later_owner, first_keys);

      expect((await stored_owner_pin())?.saved_late).toBeUndefined();
      expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");

      const saved = await lookup_owner_key_pin(CONTACT);

      if (late) expect(saved).toMatchObject({ late: true });
      else expect(saved).not.toHaveProperty("late");
      expect(await send("one")).not.toBeNull();
    },
  );

  it("does not ask again after the shown key is accepted", async () => {
    await place_earlier_pins(3_600_000);
    await publish(later_owner, first_keys);
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );

    expect((await stored_owner_pin())?.saved_late).toBe(false);
    expect(await send("one")).not.toBeNull();
    reset_storage_name_state();
    reset_contact_entry_state();
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
    expect(await get_recipient_identity_status(CONTACT)).toBe("unchanged");
  });
});

describe("details shown before a contact is accepted", () => {
  it("lists the account key when two different ones are saved", async () => {
    await publish(later_owner, first_keys);
    expect(await send("one")).not.toBeNull();
    await trust_recipient_identity(
      CONTACT,
      (await describe_recipient_identity_change(CONTACT)).keys,
    );

    const slot = (await open_pin_contact(CONTACT))!;

    h.store.set(
      await canonical_storage_name(
        OWNER_KEY_PIN_PREFIX,
        slot.uid,
        `${CONTACT}.`,
      ),
      {
        fingerprint: await owner_key_fingerprint(first_owner.publicKey),
        pinned_at: Date.now(),
      },
    );
    reset_storage_name_state();
    reset_contact_entry_state();
    expect(await load_owner_pin(slot)).toMatchObject({ conflict: true });
    await expect_refused("two");

    const details = await describe_recipient_identity_change(CONTACT);

    expect(details.fingerprints).toEqual([
      {
        kind: "account",
        prior_fingerprint: "",
        new_fingerprint: await owner_key_fingerprint(later_owner.publicKey),
      },
    ]);

    await trust_recipient_identity(CONTACT, details.keys);
    expect(await load_owner_pin(slot)).toMatchObject({ conflict: false });
    expect(await send("two")).not.toBeNull();
  });

  it("lists saved keys nobody has confirmed until they are accepted", async () => {
    await publish(first_owner, first_keys);
    expect(await send("one")).not.toBeNull();

    const details = await describe_recipient_identity_change(CONTACT);

    expect(details.fingerprints).toMatchObject([
      { kind: "account", prior_fingerprint: "" },
      { kind: "identity", prior_fingerprint: "" },
    ]);

    await trust_recipient_identity(CONTACT, details.keys);
    expect(
      (await describe_recipient_identity_change(CONTACT)).fingerprints,
    ).toEqual([]);
  });
});

describe("first sends that overlap", () => {
  it("keeps both keys from one first contact when two sends start together", async () => {
    await publish(first_owner, first_keys);
    const sent = await Promise.allSettled([send("one"), send("two")]);

    expect(sent.some((result) => result.status === "fulfilled")).toBe(true);
    expect(await lookup_owner_key_pin(CONTACT)).toEqual({
      fingerprint: await owner_key_fingerprint(first_owner.publicKey),
      conflict: false,
    });

    await publish(first_owner, later_keys);
    expect(await send("three")).not.toBeNull();
  });

  it("keeps both keys when another tab saves the owner key in between", async () => {
    const owner_key = first_owner.publicKey;

    expect(
      await check_and_pin_identity(CONTACT, first_keys.identity_public),
    ).toBe("first");
    reset_contact_entry_state();
    reset_storage_name_state();
    expect(
      await check_owner_key_pin(CONTACT, owner_key, first_keys.identity_public),
    ).toBe("first");
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });

    expect(
      await check_owner_key_pin(
        CONTACT,
        owner_key,
        first_keys.identity_public,
        true,
        "first_contact",
      ),
    ).toBe("ok");
    expect(await lookup_owner_key_pin(CONTACT)).not.toHaveProperty("late");
  });

  it("does not join an owner key another tab saved for another identity", async () => {
    await check_and_pin_identity(CONTACT, first_keys.identity_public);
    await check_owner_key_pin(CONTACT, later_owner.publicKey);

    expect(
      await check_owner_key_pin(
        CONTACT,
        later_owner.publicKey,
        later_keys.identity_public,
        true,
        "first_contact",
      ),
    ).toBe("unknown");
    expect(await lookup_owner_key_pin(CONTACT)).toMatchObject({ late: true });
    expect(await lookup_identity_pin_record(CONTACT)).toMatchObject({
      rotated: false,
    });
  });
});

describe("copies of one owner pin", () => {
  const copy = (pinned_at: number, saved_late?: boolean) => ({
    fingerprint: "AAAA",
    pinned_at,
    ...(saved_late === undefined ? {} : { saved_late }),
  });

  it.each([
    [copy(1, true), copy(2, false), copy(1, true)],
    [copy(1, false), copy(2, true), copy(1, true)],
    [copy(1), copy(2, true), copy(1, true)],
    [copy(1, false), copy(2, false), copy(1, false)],
    [copy(5), copy(2), copy(2)],
    [copy(1, false), copy(9), copy(1, false)],
    [copy(9), copy(1, false), copy(1, false)],
  ])("keeps the stricter order of %o and %o", (left, right, expected) => {
    expect(merge_owner_pins(left, right)).toEqual(expected);
  });

  it.each([
    [copy(1, false), { ...copy(2), held_back: true }],
    [{ ...copy(2), held_back: true }, copy(1, false)],
    [copy(1, true), { ...copy(2, false), held_back: true }],
    [{ ...copy(1), held_back: true }, copy(9)],
  ])("keeps the held mark of %o and %o", (left, right) => {
    expect(merge_owner_pins(left, right)).toMatchObject({ held_back: true });
  });
});
