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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

const session = vi.hoisted(() => ({
  key_load: null as Promise<void> | null,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "11111111-2222-4333-8444-555555555555",
  get_all_accounts: async () => [
    {
      id: "11111111-2222-4333-8444-555555555555",
      user: { email: "first@astermail.org" },
    },
  ],
  accounts_storage_unreadable: () => false,
}));
vi.mock("./account_key_loader", () => ({
  load_account_keys_for_session: async () => {
    await session.key_load;
  },
}));

const { array_to_base64, base64_to_array } = await import("./base64");
const { compute_hash } = await import("./key_manager_core");
const { decrypt_vault, encrypt_vault } =
  await import("./key_manager_pgp_vault");
const {
  clear_vault_from_memory,
  store_vault_in_memory,
  wait_for_account_key_load,
} = await import("./memory_key_store");
const { lookup_identity_pin_record, trust_recipient_keys } =
  await import("./ratchet_identity_pin");
const storage = await import("./encrypted_storage");
const names = await import("./storage_key_names");

const ACCOUNT = "11111111-2222-4333-8444-555555555555";
const PEER = "peer@astermail.org";
const STORE = "encrypted_data";
const KEY_LOAD_WAIT_MS = 10_000;
const LONG_TEST = { timeout: 120_000 };
const SAVED_KEY = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const SHOWN_KEY = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");

let db: ReturnType<typeof create_transactional_indexed_db>;
let vault: EncryptedVault;
let password: string;

function random_text(length: number): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(length)));
}

async function start_sign_in(): Promise<void> {
  const sealed = await encrypt_vault(vault, password);

  await store_vault_in_memory(
    await decrypt_vault(sealed.encrypted_vault, sealed.vault_nonce, password),
    password,
    ACCOUNT,
  );
}

async function sign_in(): Promise<void> {
  await start_sign_in();
  await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
}

function reload_page(): void {
  clear_vault_from_memory();
  storage.close_database();
  names.reset_storage_name_state();
}

function trust_shown_key(confirmed_by_user = true): Promise<string> {
  return trust_recipient_keys(
    PEER,
    SHOWN_KEY,
    null,
    null,
    false,
    confirmed_by_user,
  ).catch(() => "failed");
}

async function saved_entry(name: string): Promise<unknown> {
  await db.idle();

  return db.entry(STORE, name);
}

async function save_first_key(): Promise<string> {
  await sign_in();
  await trust_recipient_keys(PEER, SAVED_KEY, null, null, false, true);
  await db.idle();

  const saved = db
    .keys(STORE)
    .filter((name) => name.startsWith(names.IDENTITY_PIN_PREFIX));

  expect(saved).toHaveLength(1);

  return saved[0];
}

async function make_unopenable(name: string): Promise<unknown> {
  const entry = (await saved_entry(name)) as { ciphertext: Uint8Array };
  const ciphertext = new Uint8Array(entry.ciphertext);

  ciphertext[0] ^= 1;
  await new Promise<void>((resolve, reject) => {
    const request = db.factory.open(STORE);

    request.onerror = () => reject(new Error("the test database is closed"));
    request.onsuccess = () => {
      request.result
        .transaction(STORE, "readwrite")
        .objectStore(STORE)
        .put({ ...entry, ciphertext }, name);
      resolve();
    };
  });

  return saved_entry(name);
}

beforeEach(() => {
  localStorage.clear();
  session.key_load = null;
  password = random_text(12);
  vault = {
    identity_key: "identity",
    previous_keys: [],
    signed_prekey: "p",
    signed_prekey_private: "s",
    recovery_codes: [],
    data_kek: random_text(32),
    data_kek_random: true,
    vault_format: 2,
  } as unknown as EncryptedVault;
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

describe("trusting a key over a saved entry that cannot be opened", () => {
  it(
    "saves the key the user confirmed, also when accepted twice",
    LONG_TEST,
    async () => {
      await make_unopenable(await save_first_key());
      reload_page();
      await sign_in();
      expect(await lookup_identity_pin_record(PEER)).toBe("unreadable");

      expect(await Promise.all([trust_shown_key(), trust_shown_key()])).toEqual(
        ["trusted", "trusted"],
      );
      expect(await lookup_identity_pin_record(PEER)).toMatchObject({
        fingerprint: await compute_hash(base64_to_array(SHOWN_KEY)),
        verified: false,
        conflict: false,
      });
    },
  );

  it("is refused without the user's confirmation", LONG_TEST, async () => {
    const name = await save_first_key();
    const entry = await make_unopenable(name);

    reload_page();
    await sign_in();
    expect(await trust_shown_key(false)).toBe("unreadable");
    expect(await saved_entry(name)).toEqual(entry);
  });

  it("is refused while the vault is locked", LONG_TEST, async () => {
    const name = await save_first_key();
    const entry = await make_unopenable(name);

    reload_page();
    expect(await trust_shown_key()).not.toBe("trusted");
    expect(await saved_entry(name)).toEqual(entry);
  });

  it("is refused until every key is loaded", LONG_TEST, async () => {
    const name = await save_first_key();
    const entry = await make_unopenable(name);
    let finish_load: () => void = () => undefined;

    reload_page();
    session.key_load = new Promise((resolve) => {
      finish_load = resolve;
    });
    await start_sign_in();
    expect(await trust_shown_key()).toBe("unreadable");
    expect(await saved_entry(name)).toEqual(entry);

    finish_load();
    await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
    expect(await trust_shown_key()).toBe("trusted");
  });

  it(
    "is refused and keeps a good entry when the storage fails",
    LONG_TEST,
    async () => {
      const name = await save_first_key();
      const entry = await saved_entry(name);

      storage.close_database();
      vi.mocked(indexedDB.open).mockImplementation(() => {
        throw new Error("storage is not available");
      });
      expect(await trust_shown_key()).not.toBe("trusted");
      expect(await saved_entry(name)).toEqual(entry);
    },
  );
});
