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
  after_read: null as ((prefix: string) => Promise<void>) | null,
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
vi.mock("./contact_entries", async (import_original) => {
  const original = await import_original<typeof import("./contact_entries")>();

  return {
    ...original,
    read_contact_entry: async (
      ...args: Parameters<typeof original.read_contact_entry>
    ) => {
      const read = await original.read_contact_entry(...args);

      await session.after_read?.(args[0]);

      return read;
    },
  };
});

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readKey: async ({ armoredKey }: { armoredKey: string }) => ({
      getFingerprint: () => `fp_${armoredKey}`,
    }),
  }),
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
const {
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  trust_recipient_keys,
} = await import("./ratchet_identity_pin");
const storage = await import("./encrypted_storage");
const names = await import("./storage_key_names");

const ACCOUNT = "11111111-2222-4333-8444-555555555555";
const PEER = "peer@astermail.org";
const STORE = "encrypted_data";
const KEY_LOAD_WAIT_MS = 10_000;
const LONG_TEST = { timeout: 120_000 };
const SAVED_KEY = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const SHOWN_KEY = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const NEXT_KEY = btoa("identity-key-cccccccccccccccccccccccc");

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

function trust_shown_key(
  confirmed_by_user = true,
  owner_key: string | null = null,
): Promise<string> {
  return trust_recipient_keys(
    PEER,
    SHOWN_KEY,
    owner_key,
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

function open_test_database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = db.factory.open(STORE);

    request.onerror = () => reject(new Error("the test database is closed"));
    request.onsuccess = () => resolve(request.result);
  });
}

async function change_store(
  change: (store: IDBObjectStore) => void,
): Promise<void> {
  const database = await open_test_database();

  change(database.transaction(STORE, "readwrite").objectStore(STORE));
  await db.idle();
}

async function make_unopenable(name: string, target = name): Promise<unknown> {
  const entry = (await saved_entry(name)) as { ciphertext: Uint8Array };
  const ciphertext = new Uint8Array(entry.ciphertext);

  ciphertext[0] ^= 1;
  await change_store((store) => store.put({ ...entry, ciphertext }, target));

  return saved_entry(target);
}

async function fail_writes_under(prefix: string): Promise<() => void> {
  const database = await open_test_database();
  const open_transaction = database.transaction;
  const spy = vi
    .spyOn(database, "transaction")
    .mockImplementation((stores, mode) => {
      const transaction = open_transaction(stores, mode);
      const open_store = transaction.objectStore;

      transaction.objectStore = (store_name) => {
        const store = open_store(store_name);

        return {
          ...store,
          put: (value: unknown, key: string) => {
            if (key.startsWith(prefix)) {
              throw new Error("storage is not available");
            }

            return store.put(value, key);
          },
        } as IDBObjectStore;
      };

      return transaction;
    });

  return () => spy.mockRestore();
}

function older_name(prefix: string): string {
  return `${prefix}${ACCOUNT}_${PEER}`;
}

function current_name(prefix: string): Promise<string> {
  return names.canonical_storage_name(prefix, ACCOUNT, PEER);
}

beforeEach(() => {
  localStorage.clear();
  session.key_load = null;
  session.after_read = null;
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
    "keeps an entry whose keys finish loading during the trust",
    LONG_TEST,
    async () => {
      const name = await save_first_key();

      expect(await trust_shown_key()).toBe("trusted");

      const good_entry = await saved_entry(name);
      let finish_load: () => void = () => undefined;

      await make_unopenable(name);
      reload_page();
      session.key_load = new Promise((resolve) => {
        finish_load = resolve;
      });
      await start_sign_in();
      session.after_read = async (prefix) => {
        if (prefix !== names.IDENTITY_PIN_PREFIX) return;

        session.after_read = null;
        await change_store((store) => store.put(good_entry, name));
        finish_load();
        await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
      };

      expect(
        await trust_recipient_keys(PEER, NEXT_KEY, null, null, false, true),
      ).toBe("unreadable");
      expect(session.after_read).toBeNull();
      expect(await saved_entry(name)).toEqual(good_entry);
      expect(
        await trust_recipient_keys(PEER, SAVED_KEY, null, null, false, true),
      ).toBe("retired");
    },
  );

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

  it(
    "saves the confirmed key when only an older name holds the entry",
    LONG_TEST,
    async () => {
      const name = await save_first_key();
      const older = older_name(names.IDENTITY_PIN_PREFIX);

      await make_unopenable(name, older);
      await change_store((store) => store.delete(name));
      reload_page();
      await sign_in();
      expect(await trust_shown_key(false)).toBe("unreadable");

      expect(await trust_shown_key()).toBe("trusted");
      expect(await lookup_identity_pin_record(PEER)).toMatchObject({
        fingerprint: await compute_hash(base64_to_array(SHOWN_KEY)),
        conflict: false,
      });
      expect(await saved_entry(older)).toBeUndefined();
    },
  );

  it(
    "remembers the readable key saved beside the older entry",
    LONG_TEST,
    async () => {
      await make_unopenable(
        await save_first_key(),
        older_name(names.IDENTITY_PIN_PREFIX),
      );
      reload_page();
      await sign_in();

      expect(await trust_shown_key()).toBe("trusted");
      expect(
        await trust_recipient_keys(PEER, SAVED_KEY, null, null, false, true),
      ).toBe("retired");
    },
  );

  it(
    "remembers the readable older entry beside one that cannot be opened",
    LONG_TEST,
    async () => {
      const name = await save_first_key();
      const good_entry = await saved_entry(name);

      await change_store((store) =>
        store.put(good_entry, older_name(names.IDENTITY_PIN_PREFIX)),
      );
      await make_unopenable(name);
      reload_page();
      await sign_in();

      expect(await trust_shown_key()).toBe("trusted");
      expect(
        await trust_recipient_keys(PEER, SAVED_KEY, null, null, false, true),
      ).toBe("retired");
    },
  );

  it(
    "accepts the confirmed key again after a later step failed",
    LONG_TEST,
    async () => {
      const name = await save_first_key();
      const saved = await saved_entry(name);
      const change = await current_name(names.IDENTITY_CHANGE_PREFIX);
      const broken_change = await make_unopenable(name, change);

      reload_page();
      await sign_in();

      const allow_writes = await fail_writes_under(names.IDENTITY_PIN_PREFIX);

      expect(await trust_shown_key()).toBe("failed");
      expect(await saved_entry(name)).toEqual(saved);
      expect(await saved_entry(change)).not.toEqual(broken_change);

      allow_writes();
      expect(await trust_shown_key()).toBe("trusted");
      expect(await lookup_identity_pin_record(PEER)).toMatchObject({
        fingerprint: await compute_hash(base64_to_array(SHOWN_KEY)),
      });
      expect(await saved_entry(change)).toBeUndefined();
      expect(
        await trust_recipient_keys(PEER, SAVED_KEY, null, null, false, true),
      ).toBe("retired");
    },
  );
});

describe.each([
  ["current", current_name],
  ["older", async (prefix: string) => older_name(prefix)],
])("an account key entry that cannot be opened, %s name", (_label, name_of) => {
  async function save_unopenable_owner_entry(): Promise<{
    name: string;
    entry: unknown;
  }> {
    const first_key = await save_first_key();
    const name = await name_of(names.OWNER_KEY_PIN_PREFIX);
    const entry = await make_unopenable(first_key, name);

    reload_page();

    return { name, entry };
  }

  it(
    "is replaced by the account key the user confirmed",
    LONG_TEST,
    async () => {
      await save_unopenable_owner_entry();
      await sign_in();
      expect(await lookup_owner_key_pin(PEER)).toBe("unreadable");

      expect(await trust_shown_key(true, "next")).toBe("trusted");
      expect(await lookup_owner_key_pin(PEER)).toMatchObject({
        fingerprint: "fp_next",
      });
    },
  );

  it(
    "is cleared only once the user confirms when no account key is offered",
    LONG_TEST,
    async () => {
      const { name, entry } = await save_unopenable_owner_entry();

      await sign_in();
      expect(await trust_shown_key(false)).toBe("unreadable");
      expect(await saved_entry(name)).toEqual(entry);

      expect(await trust_shown_key()).toBe("trusted");
      expect(await saved_entry(name)).toBeUndefined();
    },
  );

  it("is kept until every key is loaded", LONG_TEST, async () => {
    const { name, entry } = await save_unopenable_owner_entry();
    let finish_load: () => void = () => undefined;

    session.key_load = new Promise((resolve) => {
      finish_load = resolve;
    });
    await start_sign_in();
    expect(await trust_shown_key()).toBe("unreadable");
    expect(await saved_entry(name)).toEqual(entry);

    finish_load();
    await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
    expect(await trust_shown_key()).toBe("trusted");
    expect(await saved_entry(name)).toBeUndefined();
  });
});
