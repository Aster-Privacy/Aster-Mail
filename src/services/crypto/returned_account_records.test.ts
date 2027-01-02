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
import type { EncryptedVault } from "./key_manager_core";

import * as openpgp from "openpgp";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  IDENTITY_PIN_PREFIX,
  OWNER_KEY_PIN_PREFIX,
} from "./storage_entry_owner";

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

const session = vi.hoisted(() => ({
  account: "",
  address: "first@astermail.org",
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => session.account,
  get_all_accounts: async () => [
    { id: session.account, user: { email: session.address } },
  ],
  accounts_storage_unreadable: () => false,
}));
vi.mock("./account_key_loader", () => ({
  load_account_keys_for_session: async () => undefined,
}));

const { decrypt_vault, encrypt_vault } =
  await import("./key_manager_pgp_vault");
const { clear_vault_from_memory, store_vault_in_memory } =
  await import("./memory_key_store");
const { is_rolled_back_vault } = await import("./vault_generation");
const { resolve_pin_contact } = await import("./pin_identity");
const storage = await import("./encrypted_storage");
const names = await import("./storage_key_names");
const pins = await import("./ratchet_identity_pin");
const { wipe_all_storage } = await import("./secure_storage");
const { watch_kept_contact_keys } = await import("./kept_contact_keys");
const { matches_return_address } = await import("./return_address_note");
const { link_earlier_id, read_earlier_ids } =
  await import("./earlier_account_ids");
const { accept_external_route, is_external_route_accepted } =
  await import("./hosted_contact_route");
const { earlier_accounts_to_erase } = await import("./account_contact_history");
const { note_own_vault_opened, raise_vault_open_floor } =
  await import("./vault_binding");
const { hold_vault_open_floor } = await import("./vault_open_floor_check");
const { is_account_key_unproven } = await import("../account_key_standing");
const { open_contact, write_contact_entry } = await import("./contact_entries");
const { base64_to_array, compute_hash } = await import("./key_manager_core");
const { is_owner_key_proven, note_owner_key_evidence } =
  await import("./owner_key_evidence");
const { check_sender_key_trust } = await import("./sender_verification");

const FIRST = "11111111-2222-4333-8444-555555555555";
const SECOND = "66666666-7777-4888-8999-aaaaaaaaaaaa";
const THIRD = "bbbbbbbb-cccc-4ddd-8eee-ffffffffffff";
const ADDRESS = "first@astermail.org";
const PEER = "peer@astermail.org";
const PASSWORD = "password-a";
const FIRST_KEM = btoa("a".repeat(32));
const OTHER_KEM = btoa("b".repeat(32));
const PIN_PREFIXES = [OWNER_KEY_PIN_PREFIX, IDENTITY_PIN_PREFIX];

let db: ReturnType<typeof create_transactional_indexed_db>;
let genuine_key = "";
let other_key = "";
let stop_watching = () => {};

function password_vault(generation = 0): EncryptedVault {
  return {
    identity_key: "identity-a",
    previous_keys: [],
    signed_prekey: "p",
    signed_prekey_private: "s",
    recovery_codes: [],
    vault_format: 1,
    ...(generation ? { vault_generation: generation } : {}),
  } as unknown as EncryptedVault;
}

function random_key_vault(kek: number, generation = 0): EncryptedVault {
  return {
    ...password_vault(generation),
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(kek))),
    data_kek_random: true,
    vault_format: 2,
  } as unknown as EncryptedVault;
}

async function seal(source: EncryptedVault, password = PASSWORD) {
  const sealed = await encrypt_vault(source, password);

  return () =>
    decrypt_vault(sealed.encrypted_vault, sealed.vault_nonce, password);
}

async function sign_in(
  account: string,
  open: () => Promise<EncryptedVault>,
  password = PASSWORD,
): Promise<void> {
  session.account = account;
  await store_vault_in_memory(await open(), password, account);
}

async function end_session(): Promise<void> {
  clear_vault_from_memory();
  await wipe_all_storage({
    keep_encrypted_entry: names.is_contact_key_entry,
    keep_vault_history: true,
  });
  storage.close_database();
  names.reset_storage_name_state();
}

async function pin_peer(): Promise<void> {
  expect(await pins.check_and_pin_identity(PEER, FIRST_KEM)).toBe("first");
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("first");
}

async function record_tag(
  encoded_key: string,
  prefix: string,
  rest: string,
): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(atob(encoded_key), (char) => char.charCodeAt(0)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${prefix}\u0001${rest}`),
  );

  return btoa(String.fromCharCode(...new Uint8Array(mac)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function first_account_records(): Promise<unknown[] | null> {
  const name_key = await storage.encrypted_get<string>(
    `storage_name_key_${FIRST}`,
  );

  if (typeof name_key !== "string") return null;
  const contact = await resolve_pin_contact(PEER);

  return Promise.all(
    PIN_PREFIXES.map(async (prefix) =>
      storage.encrypted_get(
        `${prefix}${FIRST}_h2_${await record_tag(name_key, prefix, contact!.id)}`,
      ),
    ),
  );
}

async function make_public_key(): Promise<string> {
  const { publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: PEER }],
    format: "armored",
  });

  return publicKey;
}

beforeAll(async () => {
  genuine_key = await make_public_key();
  other_key = await make_public_key();
});

beforeEach(() => {
  localStorage.clear();
  session.address = ADDRESS;
  stop_watching = watch_kept_contact_keys();
  storage.close_database();
  names.reset_storage_name_state();
  db = create_transactional_indexed_db();
  vi.spyOn(indexedDB, "open").mockImplementation((...args) =>
    db.factory.open(...args),
  );
});

afterEach(async () => {
  stop_watching();
  clear_vault_from_memory();
  await db.idle();
  vi.restoreAllMocks();
});

describe.each([
  ["a random storage key", () => random_key_vault(1)],
  ["a password storage key", () => password_vault()],
])("the same vault with %s under a second account id", (_name, source) => {
  it("opens the contact records the first id saved", async () => {
    const own = await seal(source());

    await sign_in(FIRST, own);
    await pin_peer();
    const saved = await first_account_records();

    expect(saved).toHaveLength(PIN_PREFIXES.length);
    saved!.forEach((record) => expect(record).toBeTruthy());
    await end_session();
    await sign_in(SECOND, own);

    expect(await first_account_records()).toEqual(saved);
  });

  it("keeps the saved keys of a known contact", async () => {
    const own = await seal(source());

    await sign_in(FIRST, own);
    await pin_peer();
    const under_first = await pins.check_owner_key_pin(PEER, genuine_key);
    const unproven_under_first = await is_account_key_unproven(PEER);

    await end_session();
    await sign_in(SECOND, own);

    expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
    expect(await pins.check_and_pin_identity(PEER, OTHER_KEM)).toBe("drift");
    expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe(under_first);
    expect(await is_account_key_unproven(PEER)).toBe(unproven_under_first);
    expect(await first_account_records()).toEqual([null, null]);
  });
});

it("opens the records after a password change with a random storage key", async () => {
  await sign_in(FIRST, await seal(random_key_vault(1)));
  await pin_peer();
  const saved = await first_account_records();

  await end_session();
  await sign_in(
    SECOND,
    await seal(random_key_vault(1), "password-b"),
    "password-b",
  );

  expect(await first_account_records()).toEqual(saved);
});

const CLOSED: [string, EncryptedVault, EncryptedVault, string][] = [
  [
    "a vault with another storage key",
    random_key_vault(1),
    random_key_vault(2),
    PASSWORD,
  ],
  [
    "the vault from before its random storage key",
    random_key_vault(1),
    password_vault(),
    PASSWORD,
  ],
  [
    "a password storage key after a password change",
    password_vault(),
    password_vault(),
    "password-b",
  ],
];

it.each(CLOSED)(
  "keeps the records closed but present for %s",
  async (_name, before, after, password) => {
    await sign_in(FIRST, await seal(before));
    await pin_peer();
    await end_session();
    await sign_in(SECOND, await seal(after, password), password);

    expect(await first_account_records()).toBeNull();
    expect(await storage.encrypted_has(`storage_name_key_${FIRST}`)).toBe(true);
  },
);

it("keeps a key the person confirmed, and only that key", async () => {
  const own = await seal(random_key_vault(1));

  await sign_in(FIRST, own);
  expect(await pins.replace_owner_key_pin(PEER, genuine_key)).toBe("trusted");
  await end_session();
  await sign_in(SECOND, own);

  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("ok");
  expect(await is_account_key_unproven(PEER)).toBe(false);
  expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
});

it("refuses an older vault under a second id", async () => {
  const older = await seal(random_key_vault(1, 2));

  await sign_in(FIRST, await seal(random_key_vault(1, 5)));
  await end_session();

  expect(is_rolled_back_vault(SECOND, await older())).toBe(true);
  expect(is_rolled_back_vault(SECOND, random_key_vault(1, 5))).toBe(false);
  await sign_in(SECOND, await seal(random_key_vault(1, 5)));
  expect(read_earlier_ids(SECOND)).toEqual([FIRST]);
  expect(is_rolled_back_vault(SECOND, await older())).toBe(true);
});

it("refuses a weaker vault under a second id", async () => {
  await sign_in(FIRST, await seal(random_key_vault(1)));
  raise_vault_open_floor(FIRST, { strong_kdf: false, bound: true });
  await end_session();
  note_own_vault_opened(false, 1);

  expect(() =>
    hold_vault_open_floor(SECOND, { vault: random_key_vault(1) }),
  ).toThrow();
});

it("follows the vault back to its first id", async () => {
  const own = await seal(random_key_vault(1));

  await sign_in(FIRST, own);
  await end_session();
  await sign_in(SECOND, own);
  await pin_peer();
  await end_session();
  await sign_in(FIRST, own);

  expect(read_earlier_ids(FIRST)).toEqual([SECOND]);
  expect(read_earlier_ids(SECOND)).toEqual([]);
  expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
});

it("treats different saved keys of two earlier ids as a change", async () => {
  const own = await seal(random_key_vault(1));

  await sign_in(FIRST, own);
  await pin_peer();
  await pins.replace_owner_key_pin(PEER, genuine_key);
  await end_session();
  const first_history = Object.entries({ ...localStorage });

  localStorage.clear();
  await sign_in(SECOND, own);
  expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("first");
  await pins.replace_owner_key_pin(PEER, other_key);
  await end_session();
  first_history.forEach(([key, value]) => localStorage.setItem(key, value));
  await sign_in(THIRD, own);

  expect(read_earlier_ids(THIRD).sort()).toEqual([FIRST, SECOND]);
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("changed");
  expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
});

it.each([
  ["one earlier id", false, true],
  ["several earlier ids", true, false],
])(
  "carries an accepted route over from %s: %s",
  async (_name, several, kept) => {
    const own = await seal(random_key_vault(1));

    await sign_in(FIRST, own);
    await accept_external_route(PEER);
    await end_session();
    await sign_in(SECOND, own);
    if (several) {
      link_earlier_id(SECOND, THIRD);
    }

    expect(await is_external_route_accepted(PEER)).toBe(kept);
  },
);

it("erases the earlier id with the account that took it over", async () => {
  const own = await seal(random_key_vault(1));

  await sign_in(FIRST, own);
  await end_session();
  await sign_in(SECOND, own);

  expect(earlier_accounts_to_erase(SECOND, [])).toEqual([FIRST]);
  expect(earlier_accounts_to_erase(SECOND, [FIRST])).toEqual([]);
  expect(earlier_accounts_to_erase(FIRST, [])).toEqual([]);
});

describe.each(CLOSED)("after %s", (_name, before, after, password) => {
  beforeEach(async () => {
    await sign_in(FIRST, await seal(before));
    await pin_peer();
    await vi.waitFor(() =>
      expect(matches_return_address(FIRST, ADDRESS)).toBe(true),
    );
    await end_session();
  });

  it("asks about each contact once", async () => {
    await sign_in(SECOND, await seal(after, password), password);

    for (const contact of [PEER, "other@astermail.org"]) {
      expect(await pins.check_owner_key_pin(contact, genuine_key)).toBe(
        "changed",
      );
      expect(await is_account_key_unproven(contact)).toBe(true);
      expect(await pins.check_and_pin_identity(contact, FIRST_KEM)).toBe(
        "drift",
      );
      expect(await pins.replace_owner_key_pin(contact, genuine_key)).toBe(
        "trusted",
      );
      expect(await pins.check_owner_key_pin(contact, genuine_key)).toBe("ok");
      expect(await is_account_key_unproven(contact)).toBe(false);
    }
  });

  it("never trusts received mail while a contact waits", async () => {
    await sign_in(SECOND, await seal(after, password), password);

    for (let attempt = 0; attempt < 2; attempt += 1) {
      expect(await check_sender_key_trust(PEER, [other_key])).toBe("changed");
    }
    expect(await is_account_key_unproven(PEER)).toBe(true);
  });

  it("asks nothing for an account with another address", async () => {
    session.address = "someone.else@astermail.org";
    await sign_in(
      SECOND,
      await seal({
        ...random_key_vault(9),
        identity_key: "identity-b",
      } as EncryptedVault),
    );

    expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("first");
    expect(await is_account_key_unproven(PEER)).toBe(false);
  });
});

it("asks about contacts of a new vault at the same address", async () => {
  await sign_in(FIRST, await seal(random_key_vault(1)));
  await pin_peer();
  await vi.waitFor(() =>
    expect(matches_return_address(FIRST, ADDRESS)).toBe(true),
  );
  await end_session();
  await sign_in(
    SECOND,
    await seal({
      ...random_key_vault(9),
      identity_key: "identity-b",
    } as EncryptedVault),
  );

  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("changed");
});

it("keeps the question open when received mail names the key", async () => {
  await sign_in(FIRST, await seal(random_key_vault(1)));
  await pin_peer();
  await end_session();
  await sign_in(SECOND, await seal(random_key_vault(2)));
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("changed");

  const slot = (await open_contact(PEER))!;
  const fingerprint = await pins.owner_key_fingerprint(genuine_key);

  await write_contact_entry(IDENTITY_PIN_PREFIX, slot, {
    fingerprint: await compute_hash(base64_to_array(FIRST_KEM)),
    verified: true,
    pinned_at: Date.now(),
  });
  await note_owner_key_evidence(PEER, FIRST_KEM, fingerprint);

  expect(await is_owner_key_proven(slot, fingerprint)).toBe(true);
  expect(await is_account_key_unproven(PEER)).toBe(true);
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("changed");
});

it("asks nothing about the account's own key", async () => {
  const { privateKey, publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: ADDRESS }],
    format: "armored",
  });
  const own = (kek: number) =>
    ({
      ...random_key_vault(kek),
      identity_key: privateKey,
    }) as EncryptedVault;

  await sign_in(FIRST, await seal(own(1)));
  await pin_peer();
  await end_session();
  await sign_in(SECOND, await seal(own(2)));

  expect(await pins.check_owner_key_pin(ADDRESS, publicKey)).toBe("first");
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("changed");
});

it("asks nothing for an account that never changed", async () => {
  const own = await seal(random_key_vault(1));

  await sign_in(FIRST, own);
  await end_session();
  await sign_in(FIRST, own);

  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("first");
  expect(await is_account_key_unproven(PEER)).toBe(false);
});
