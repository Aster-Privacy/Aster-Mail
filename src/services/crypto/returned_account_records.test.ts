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

const session = vi.hoisted(() => ({ account: "" }));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => session.account,
  get_all_accounts: async () => [
    { id: session.account, user: { email: "first@astermail.org" } },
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

const FIRST = "11111111-2222-4333-8444-555555555555";
const SECOND = "66666666-7777-4888-8999-aaaaaaaaaaaa";
const PEER = "peer@astermail.org";
const PASSWORD = "password-a";
const STORE = "encrypted_data";
const FIRST_KEM = btoa("a".repeat(32));
const PIN_PREFIXES = [OWNER_KEY_PIN_PREFIX, IDENTITY_PIN_PREFIX];

let db: ReturnType<typeof create_transactional_indexed_db>;
let genuine_key = "";
let other_key = "";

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
  storage.close_database();
  names.reset_storage_name_state();
  db = create_transactional_indexed_db();
  vi.spyOn(indexedDB, "open").mockImplementation((...args) =>
    db.factory.open(...args),
  );
});

afterEach(async () => {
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

  it("leaves the first id's records in place while the second id is used", async () => {
    const own = await seal(source());

    await sign_in(FIRST, own);
    await pin_peer();
    const saved = await first_account_records();

    await end_session();
    await sign_in(SECOND, own);
    await pins.check_owner_key_pin(PEER, genuine_key);
    await storage.rewrap_legacy_entries();
    await db.idle();

    expect(await first_account_records()).toEqual(saved);
    expect(
      db.keys(STORE).filter((key) => key.includes(SECOND)).length,
    ).toBeGreaterThan(0);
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

it("records what a second id reads today", async () => {
  const older = await seal(random_key_vault(1, 2));
  const newest = await seal(random_key_vault(1, 5));

  await sign_in(FIRST, newest);
  await pin_peer();
  expect(is_rolled_back_vault(FIRST, await older())).toBe(true);
  await end_session();
  await sign_in(SECOND, older);

  expect(is_rolled_back_vault(SECOND, await older())).toBe(false);
  expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("first");
});
