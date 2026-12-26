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
import type { RatchetSessionPlaintext } from "./ratchet_session_plaintext";
import type { SessionOpeningRecord } from "./session_opening_history";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

const session = vi.hoisted(() => ({
  account: "",
  key_load: null as Promise<void> | null,
  contact_state_unknown: false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => session.account,
  get_all_accounts: async () => [
    {
      id: "11111111-2222-4333-8444-555555555555",
      user: { email: "first@astermail.org" },
    },
    {
      id: "66666666-7777-4888-8999-aaaaaaaaaaaa",
      user: { email: "second@astermail.org" },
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
    read_contact_entry: (
      ...args: Parameters<typeof original.read_contact_entry>
    ) =>
      session.contact_state_unknown
        ? Promise.resolve({ state: "unknown" as const })
        : original.read_contact_entry(...args),
  };
});

const { array_to_base64 } = await import("./base64");
const { delivery_key } = await import("./delivery_log");
const { decrypt_vault, encrypt_vault } =
  await import("./key_manager_pgp_vault");
const kept = await import("./kept_contact_keys");
const { MAX_LANE_REPLAY_ENTRIES, lane_replay_message } =
  await import("./lane_replay");
const { serialize_kek_for_vault } = await import("./legacy_keks");
const {
  clear_vault_from_memory,
  store_vault_in_memory,
  wait_for_account_key_load,
} = await import("./memory_key_store");
const { mark_keks_for_retirement, retire_swept_keks } =
  await import("./retired_storage_keks");
const { cap_opening_record, merge_opening_records, was_opened_before } =
  await import("./session_opening_history");
const {
  clear_held_openings,
  is_repeated_opening,
  open_as_one_item,
  settle_opening,
} = await import("./session_opening_record");
const { trust_recipient_keys } = await import("./ratchet_identity_pin");
const storage = await import("./encrypted_storage");
const names = await import("./storage_key_names");
const {
  collect_prior_storage_keys,
  derive_password_storage_keys,
  install_random_storage_key,
} = await import("./storage_write_key");
const { upgrade_vault_to_master_key } =
  await import("./vault_master_key_upgrade");

const FIRST = "11111111-2222-4333-8444-555555555555";
const SECOND = "66666666-7777-4888-8999-aaaaaaaaaaaa";
const PEER = "peer@astermail.org";
const STORE = "encrypted_data";
const NAME_KEY_PREFIX = "storage_name_key_";
const KEY_LOAD_WAIT_MS = 10_000;
const LONG_TEST = { timeout: 120_000 };
const SHOWN_KEY = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");

const CURRENT = { current_session: true };
const NEW_SESSION = { starts_session: true };
const ARCHIVED = { archived: true };

interface Login {
  vault: EncryptedVault;
  password: string;
}

interface KeyMove {
  before: Login;
  during: Login;
  after: Login;
}

let db: ReturnType<typeof create_transactional_indexed_db>;
let stop_watching: () => void = () => undefined;

function random_text(length: number): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(length)));
}

function password_vault(id: string): EncryptedVault {
  return {
    identity_key: `identity-${id}`,
    previous_keys: [],
    signed_prekey: "p",
    signed_prekey_private: "s",
    recovery_codes: [],
    vault_format: 1,
  } as unknown as EncryptedVault;
}

function master_key_vault(id: string): EncryptedVault {
  return {
    ...password_vault(id),
    data_kek: random_text(32),
    data_kek_random: true,
    vault_format: 2,
  } as unknown as EncryptedVault;
}

function retired(vault: EncryptedVault): EncryptedVault {
  const next = retire_swept_keks(vault, vault.pending_retire_kek_ids ?? []);

  if (!next) throw new Error("no storage key was ready to retire");

  const settled = { ...next };

  delete settled.storage_rekey;

  return settled;
}

async function change_password_without_master_key(): Promise<KeyMove> {
  const before = { vault: password_vault("a"), password: random_text(12) };
  const password = random_text(12);
  const old_keys = await derive_password_storage_keys(
    before.vault,
    before.password,
  );
  const vault: EncryptedVault = {
    ...before.vault,
    legacy_keks: old_keys.map((raw) => serialize_kek_for_vault(raw)),
    pending_retire_kek_ids: mark_keks_for_retirement(undefined, old_keys),
  };

  return {
    before,
    during: { vault, password },
    after: { vault: retired(vault), password },
  };
}

async function move_to_data_kek(): Promise<KeyMove> {
  const before = { vault: password_vault("a"), password: random_text(12) };
  const vault: EncryptedVault = { ...before.vault };

  await upgrade_vault_to_master_key(vault, before.password);

  return {
    before,
    during: { vault, password: before.password },
    after: { vault: retired(vault), password: before.password },
  };
}

async function replace_storage_key(
  before: Login,
  next: EncryptedVault,
  password: string,
): Promise<KeyMove> {
  const prior_keys = await collect_prior_storage_keys(
    before.vault,
    before.password,
  );

  install_random_storage_key(next, prior_keys);
  next.pending_retire_kek_ids = mark_keks_for_retirement(
    next.pending_retire_kek_ids,
    prior_keys,
    next.data_kek,
  );

  return {
    before,
    during: { vault: next, password },
    after: { vault: retired(next), password },
  };
}

function recover_account(): Promise<KeyMove> {
  const before = { vault: password_vault("a"), password: random_text(12) };

  return replace_storage_key(
    before,
    {
      ...password_vault("recovered"),
      previous_keys: [before.vault.identity_key],
    },
    random_text(12),
  );
}

function rotate_data_kek(): Promise<KeyMove> {
  const before = { vault: master_key_vault("a"), password: random_text(12) };

  return replace_storage_key(before, { ...before.vault }, before.password);
}

const KEY_MOVES: Array<[string, () => Promise<KeyMove>]> = [
  [
    "a password change without a master key",
    change_password_without_master_key,
  ],
  ["a move from the password key to a stored key", move_to_data_kek],
  ["an account recovery", recover_account],
  ["a rotation of the stored key", rotate_data_kek],
];

async function sign_in(account: string, login: Login): Promise<void> {
  const sealed = await encrypt_vault(login.vault, login.password);

  session.account = account;
  await store_vault_in_memory(
    await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      login.password,
    ),
    login.password,
    account,
  );
}

function reload_page(): void {
  clear_vault_from_memory();
  storage.close_database();
  names.reset_storage_name_state();
  clear_held_openings();
}

async function restart(login: Login, account = FIRST): Promise<void> {
  reload_page();
  await sign_in(account, login);
  await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
}

function make_message() {
  return {
    nonce: random_text(12),
    ciphertext: random_text(48),
    header: { dh_public: random_text(32), message_number: 0 },
  };
}

function open_message(
  sealed: ReturnType<typeof make_message>,
  id: string,
  kind: Partial<RatchetSessionPlaintext>,
): Promise<RatchetSessionPlaintext | null> {
  return open_as_one_item(PEER, sealed, id, async () => ({
    plaintext: `text of ${id}`,
    sender_identity_key: "sender",
    archived: false,
    weak_bootstrap: false,
    account_unbound: false,
    first_contact: false,
    ...kind,
  }));
}

function trust_shown_key(): Promise<string> {
  return trust_recipient_keys(PEER, SHOWN_KEY, null, null, false, true);
}

function expect_normal(opened: RatchetSessionPlaintext | null): void {
  expect(opened?.sender_identity_key).toBe("sender");
  expect(opened?.unauthenticated).toBeUndefined();
  expect(opened?.unsettled).toBeUndefined();
}

function expect_unverified(opened: RatchetSessionPlaintext | null): void {
  expect(opened?.plaintext).toBeTruthy();
  expect(opened?.unauthenticated).toBe(true);
  expect(opened?.sender_identity_key).toBeNull();
}

function expect_unconfirmed(opened: RatchetSessionPlaintext | null): void {
  expect(opened?.plaintext).toBeTruthy();
  expect(opened?.unsettled).toBe(true);
}

function entry_names(prefix: string): string[] {
  return db.keys(STORE).filter((key) => key.startsWith(prefix));
}

async function record_name(): Promise<string> {
  await db.idle();

  const found = entry_names(names.SESSION_OPENED_PREFIX);

  expect(found).toHaveLength(1);

  return found[0];
}

async function stored_bytes(name: string): Promise<unknown> {
  await db.idle();

  return db.entry(STORE, name);
}

async function put_entry(name: string, entry: unknown): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const request = db.factory.open(STORE);

    request.onerror = () => reject(new Error("the test database is closed"));
    request.onsuccess = () => {
      request.result
        .transaction(STORE, "readwrite")
        .objectStore(STORE)
        .put(entry, name);
      resolve();
    };
  });
  await db.idle();
}

async function write_first_record(login: Login): Promise<string> {
  await sign_in(FIRST, login);
  await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
  expect_normal(await open_message(make_message(), "before", CURRENT));

  return record_name();
}

async function leave_record_under_old_key({
  before,
  during,
}: KeyMove): Promise<{ name: string; bytes: unknown }> {
  const name = await write_first_record(before);
  const bytes = await stored_bytes(name);

  await restart(during);
  await storage.rewrap_legacy_entries();
  expect(await stored_bytes(name)).not.toEqual(bytes);
  reload_page();
  await put_entry(name, bytes);

  return { name, bytes };
}

beforeEach(() => {
  localStorage.clear();
  session.account = "";
  session.key_load = null;
  session.contact_state_unknown = false;
  storage.close_database();
  names.reset_storage_name_state();
  clear_held_openings();
  db = create_transactional_indexed_db();
  vi.spyOn(indexedDB, "open").mockImplementation((...args) =>
    db.factory.open(...args),
  );
  stop_watching = kept.watch_kept_contact_keys();
});

afterEach(async () => {
  clear_vault_from_memory();
  stop_watching();
  await db.idle();
  vi.restoreAllMocks();
});

describe.each(KEY_MOVES)(
  "a device that was closed during %s",
  (_name, move) => {
    it(
      "keeps its opening record and asks about the saved contact keys",
      LONG_TEST,
      async () => {
        const { before, after } = await move();
        const name = await write_first_record(before);
        const bytes = await stored_bytes(name);

        await restart(after);
        await vi.waitFor(() =>
          expect(kept.are_kept_contact_keys_waiting()).toBe(true),
        );

        const message = make_message();

        expect_unconfirmed(await open_message(message, "after", CURRENT));
        expect(await settle_opening(PEER, message, "after")).toBe("pending");
        expect(await stored_bytes(name)).toEqual(bytes);
      },
    );

    it(
      "never replaces an opening record on its own and shows new openings",
      LONG_TEST,
      async () => {
        const key_move = await move();
        const { name, bytes } = await leave_record_under_old_key(key_move);
        const message = make_message();
        const delayed = make_message();

        await restart(key_move.after);
        expect_normal(await open_message(message, "current", CURRENT));
        expect_normal(await open_message(make_message(), "new", NEW_SESSION));
        expect_unverified(await open_message(delayed, "delayed", ARCHIVED));
        expect(await is_repeated_opening(PEER, message, "current")).toBe(false);
        expect(await is_repeated_opening(PEER, message, "copy")).toBe(true);
        expect(await stored_bytes(name)).toEqual(bytes);

        await restart(key_move.after);
        expect_unverified(await open_message(delayed, "delayed", ARCHIVED));
        expect_normal(await open_message(make_message(), "next", CURRENT));
        expect(await stored_bytes(name)).toEqual(bytes);
      },
    );

    it(
      "records new openings again once the user trusts the new key",
      LONG_TEST,
      async () => {
        const key_move = await move();
        const { name } = await leave_record_under_old_key(key_move);
        const message = make_message();

        await restart(key_move.after);
        expect(await trust_shown_key()).toBe("trusted");
        expect(await storage.encrypted_get(name)).toEqual({ f: 1, e: [] });

        expect_normal(await open_message(message, "new", CURRENT));
        await restart(key_move.after);
        expect(await settle_opening(PEER, message, "new")).toBe("settled");
        expect(await settle_opening(PEER, message, "copy")).toBe("repeated");
      },
    );
  },
);

describe("an opening record that must stay as it is", () => {
  it("opens again after a password change with a stored key", async () => {
    const before = { vault: master_key_vault("a"), password: random_text(12) };
    const name = await write_first_record(before);
    const bytes = await stored_bytes(name);

    await restart({ vault: before.vault, password: random_text(12) });
    expect(await stored_bytes(name)).toEqual(bytes);
    expect_normal(await open_message(make_message(), "delayed", ARCHIVED));

    const record = await storage.encrypted_get<SessionOpeningRecord>(name);

    expect(record?.f).toBe(0);
    expect(record?.e).toHaveLength(2);
  });

  it("is not replaced when its state is unknown", LONG_TEST, async () => {
    const move = await rotate_data_kek();
    const { name, bytes } = await leave_record_under_old_key(move);

    await restart(move.after);
    session.contact_state_unknown = true;
    expect_unconfirmed(await open_message(make_message(), "after", CURRENT));
    expect(await stored_bytes(name)).toEqual(bytes);
  });

  it("is not replaced when the storage fails", LONG_TEST, async () => {
    const move = await rotate_data_kek();
    const { name, bytes } = await leave_record_under_old_key(move);

    await restart(move.after);
    await db.idle();
    storage.close_database();
    vi.mocked(indexedDB.open).mockImplementation(() => {
      throw new Error("storage is not available");
    });
    expect_unconfirmed(await open_message(make_message(), "after", CURRENT));
    expect(await stored_bytes(name)).toEqual(bytes);
  });

  it("is not replaced while no key is loaded", LONG_TEST, async () => {
    const move = await rotate_data_kek();
    const { name, bytes } = await leave_record_under_old_key(move);

    await restart(move.after);
    clear_vault_from_memory();
    expect_unconfirmed(await open_message(make_message(), "after", CURRENT));
    expect(await stored_bytes(name)).toEqual(bytes);
  });

  it("holds back openings until every key is loaded", LONG_TEST, async () => {
    const move = await rotate_data_kek();
    const { name, bytes } = await leave_record_under_old_key(move);
    let finish_load: () => void = () => undefined;

    session.key_load = new Promise((resolve) => {
      finish_load = resolve;
    });
    await sign_in(FIRST, move.after);
    expect_unconfirmed(await open_message(make_message(), "early", CURRENT));
    expect(await stored_bytes(name)).toEqual(bytes);

    finish_load();
    await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
    expect_normal(await open_message(make_message(), "loaded", CURRENT));
    expect(await stored_bytes(name)).toEqual(bytes);
  });

  it("waits for every key when a key is trusted", LONG_TEST, async () => {
    const move = await rotate_data_kek();
    const { name, bytes } = await leave_record_under_old_key(move);
    let finish_load: () => void = () => undefined;

    session.key_load = new Promise((resolve) => {
      finish_load = resolve;
    });
    await sign_in(FIRST, move.after);
    await trust_shown_key().catch(() => null);
    expect(await stored_bytes(name)).toEqual(bytes);

    finish_load();
    await wait_for_account_key_load(KEY_LOAD_WAIT_MS);
    expect(await trust_shown_key()).toBe("trusted");
    expect(await stored_bytes(name)).not.toEqual(bytes);
  });

  it("is not replaced once another account is open", LONG_TEST, async () => {
    const move = await rotate_data_kek();
    const { name, bytes } = await leave_record_under_old_key(move);
    const other = { vault: master_key_vault("b"), password: random_text(12) };

    await restart(move.after);
    await db.idle();

    const encrypt = crypto.subtle.encrypt.bind(crypto.subtle);
    let switched = false;

    vi.spyOn(crypto.subtle, "encrypt").mockImplementation(async (...args) => {
      const sealed = await encrypt(...args);

      if (!switched) {
        switched = true;
        await sign_in(SECOND, other);
      }

      return sealed;
    });
    await trust_shown_key().catch(() => null);
    expect(switched).toBe(true);
    expect(await stored_bytes(name)).toEqual(bytes);
  });

  it("is not replaced by an older vault", LONG_TEST, async () => {
    const { before, during } = await rotate_data_kek();
    const older = {
      ...before,
      vault: { ...before.vault, vault_generation: 1 } as EncryptedVault,
    };
    const newer = {
      ...during,
      vault: { ...during.vault, vault_generation: 2 } as EncryptedVault,
    };
    const name = await write_first_record(older);
    const [name_key] = entry_names(NAME_KEY_PREFIX);
    const name_key_bytes = await stored_bytes(name_key);

    await restart(newer);
    await storage.rewrap_legacy_entries();

    const bytes = await stored_bytes(name);

    reload_page();
    await put_entry(name_key, name_key_bytes);
    await restart(older);
    expect_unconfirmed(await open_message(make_message(), "after", CURRENT));
    expect(await stored_bytes(name)).toEqual(bytes);
  });
});

describe("saved contact keys that the user starts over", () => {
  it("leave no opening record from before", LONG_TEST, async () => {
    const { before, after } = await rotate_data_kek();
    const name = await write_first_record(before);

    await restart(after);
    await vi.waitFor(() =>
      expect(kept.are_kept_contact_keys_waiting()).toBe(true),
    );
    expect(await kept.start_over_contact_keys()).toBe(true);
    expect(await stored_bytes(name)).toBeUndefined();

    expect_normal(await open_message(make_message(), "after", CURRENT));

    const record = await storage.encrypted_get<SessionOpeningRecord>(
      await record_name(),
    );

    expect(record?.f).toBe(0);
    expect(record?.e).toHaveLength(1);
  });
});

describe("an incomplete opening record", () => {
  async function known_entry() {
    const key = await delivery_key(make_message());

    if (!key) throw new Error("the message has no delivery key");

    return { k: key, m: await lane_replay_message("known"), t: Date.now() };
  }

  it("keeps the known openings of a complete one it merges with", async () => {
    const known = await known_entry();
    const other = await known_entry();
    const incomplete = { f: 1, e: [] };
    const complete = { f: 0, e: [known] };

    for (const merged of [
      merge_opening_records(incomplete, complete),
      merge_opening_records(complete, incomplete),
    ]) {
      expect(merged.e).toEqual([known]);
      expect(merged).not.toHaveProperty("b");
      expect(was_opened_before(merged, other.k)).toBe(true);
    }
  });

  it("stays incomplete when old openings are trimmed", async () => {
    const entries = await Promise.all(
      Array.from({ length: MAX_LANE_REPLAY_ENTRIES + 1 }, async (_, index) => ({
        k: await lane_replay_message(`key-${index}`),
        m: await lane_replay_message(`message-${index}`),
        t: index + 1,
      })),
    );
    const trimmed = cap_opening_record({ f: 1, e: entries });
    const other = await known_entry();

    expect(trimmed.e).toHaveLength(MAX_LANE_REPLAY_ENTRIES);
    expect(trimmed).not.toHaveProperty("b");
    expect(was_opened_before(trimmed, other.k)).toBe(true);
  });
});
