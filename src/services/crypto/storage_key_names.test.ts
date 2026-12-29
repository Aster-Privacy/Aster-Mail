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
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  create_transactional_indexed_db,
  type TransactionalIndexedDb,
} from "@/tests/fixtures/transactional_indexed_db";

const ACCOUNT = "11111111-2222-4333-8444-555555555555";
const OTHER_ACCOUNT = "99999999-8888-4777-8666-555555555555";
const PEER = "alice@example.org";
const CONVERSATION = "c0ffee00c0ffee00c0ffee00c0ffee00";
const MESSAGE = "message-4711";
const STORE = "encrypted_data";

const { vault } = vi.hoisted(() => ({
  vault: {
    key: new Uint8Array(32).fill(7) as Uint8Array | null,
    uid: "11111111-2222-4333-8444-555555555555" as string | null,
    others: [] as string[],
    owner: undefined as string | null | undefined,
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => (vault.key ? vault.key.slice() : null),
  get_vault_from_memory: () =>
    vault.key ? { data_kek: Buffer.from(vault.key).toString("base64") } : null,
  has_vault_in_memory: () => vault.key !== null,
  get_vault_owner_id: () =>
    vault.owner === undefined ? vault.uid : vault.owner,
  on_vault_cleared: () => () => undefined,
  on_keys_ready: () => () => undefined,
}));
vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: (
    key: CryptoKey,
    ciphertext: BufferSource,
    iv: BufferSource,
  ) => crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext),
  decrypt_with_legacy_derived_keys: async () => null,
}));
vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => vault.uid,
  get_all_accounts: async () =>
    [vault.uid, ...vault.others].filter(Boolean).map((id) => ({ id })),
  accounts_storage_unreadable: () => false,
}));
vi.mock("@/services/crypto/double_ratchet", () => ({
  DoubleRatchet: {
    deserialize: (state: unknown) => ({ serialize: async () => state, state }),
  },
}));
vi.mock("@/services/crypto/ratchet_verification_status", () => ({
  mark_unauthenticated_plaintext: () => undefined,
  mark_unconfirmed_sender_plaintext: () => undefined,
}));

interface Tab {
  storage: typeof import("./encrypted_storage");
  owner: typeof import("./vault_owner_note");
  names: typeof import("./storage_key_names");
  states: typeof import("./ratchet_state_store");
  plaintexts: typeof import("./ratchet_plaintext_cache");
}

const master = {} as CryptoKey;
let db: TransactionalIndexedDb;

async function open_tab(): Promise<Tab> {
  vi.resetModules();

  return {
    storage: await import("./encrypted_storage"),
    owner: await import("./vault_owner_note"),
    names: await import("./storage_key_names"),
    states: await import("./ratchet_state_store"),
    plaintexts: await import("./ratchet_plaintext_cache"),
  };
}

function ratchet_state(marker: string) {
  return {
    conversation_id: CONVERSATION,
    state: { dh_keypair: { public_key: marker }, root_key: marker },
  };
}

const CACHED_AT = Date.now();
const CACHED_TEXT = {
  plaintext: "hello",
  stored_at: CACHED_AT,
  first_seen: CACHED_AT,
};

const PLAIN_ENTRIES: [string, unknown][] = [
  [`ratchet_sender_identity_history_${ACCOUNT}_${PEER}`, ["identity-a"]],
  [`ratchet_identity_pin_${ACCOUNT}_${PEER}`, { fingerprint: "pin-a" }],
  [`ratchet_identity_change_${ACCOUNT}_${PEER}`, { fingerprint: "change-a" }],
  [`ratchet_owner_key_pin_${ACCOUNT}_${PEER}`, { fingerprint: "owner-a" }],
  [`ratchet_identity_untrusted_${ACCOUNT}_${PEER}`, { flagged_at: 5 }],
  [`ratchet_state_${ACCOUNT}_${CONVERSATION}`, ratchet_state("live")],
  [`ratchet_state_${ACCOUNT}_${CONVERSATION}_archive`, [ratchet_state("old")]],
  [`ratchet_plaintext_${ACCOUNT}_${MESSAGE}`, CACHED_TEXT],
];

const SCOPED_LOOKUPS: [string, string, unknown][] = [
  ["ratchet_sender_identity_history_", PEER, ["identity-a"]],
  ["ratchet_identity_pin_", PEER, { fingerprint: "pin-a" }],
  ["ratchet_identity_change_", PEER, { fingerprint: "change-a" }],
  ["ratchet_owner_key_pin_", PEER, { fingerprint: "owner-a" }],
  ["ratchet_identity_untrusted_", PEER, { flagged_at: 5 }],
  ["ratchet_state_", CONVERSATION, ratchet_state("live")],
  ["ratchet_state_", `${CONVERSATION}_archive`, [ratchet_state("old")]],
  ["ratchet_plaintext_", MESSAGE, CACHED_TEXT],
];

async function seed_plain_entries(tab: Tab): Promise<void> {
  for (const [name, value] of PLAIN_ENTRIES) {
    await tab.storage.encrypted_set(name, value);
  }
}

async function expect_every_entry_readable(tab: Tab): Promise<void> {
  for (const [prefix, rest, value] of SCOPED_LOOKUPS) {
    const found = await tab.names.scoped_get(prefix, ACCOUNT, rest, master);

    expect(
      prefix.startsWith("ratchet_plaintext") && found
        ? { ...(found as object), item_id: undefined }
        : found,
      `${prefix}${rest}`,
    ).toEqual(value);
  }
}

async function stored_names(): Promise<string[]> {
  await db.idle();

  return db.keys(STORE);
}

async function leaking_names(): Promise<string[]> {
  return (await stored_names()).filter(
    (name) =>
      name.includes(PEER) ||
      name.includes(CONVERSATION) ||
      name.includes(MESSAGE),
  );
}

function install_database(): void {
  db = create_transactional_indexed_db();
  Object.assign(globalThis.indexedDB, {
    open: db.factory.open,
    deleteDatabase: db.factory.deleteDatabase,
  });
}

const pause = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

beforeEach(() => {
  install_database();
  vault.key = new Uint8Array(32).fill(7);
  vault.uid = ACCOUNT;
  vault.owner = undefined;
  vault.others = [];
});

describe("encrypted_move", () => {
  it("re-encrypts the value under the new name and removes the old one", async () => {
    const tab = await open_tab();

    await tab.storage.encrypted_set("from_name", { n: 1 });

    expect(
      await tab.storage.encrypted_move("from_name", "to_name"),
    ).toBe("moved");
    expect(await stored_names()).toEqual(["to_name"]);
    expect(await tab.storage.encrypted_get("to_name")).toEqual({
      n: 1,
    });
  });

  it("leaves the old entry untouched when the transaction dies", async () => {
    const tab = await open_tab();

    await tab.storage.encrypted_set("from_name", { n: 1 });
    db.abort_next_write();

    await expect(
      tab.storage.encrypted_move("from_name", "to_name"),
    ).rejects.toThrow();
    expect(await stored_names()).toEqual(["from_name"]);
    expect(await tab.storage.encrypted_get("from_name")).toEqual({
      n: 1,
    });

    expect(
      await tab.storage.encrypted_move("from_name", "to_name"),
    ).toBe("moved");
    expect(await stored_names()).toEqual(["to_name"]);
  });

  it("keeps a newer value that already sits under the new name", async () => {
    const tab = await open_tab();

    await tab.storage.encrypted_set("from_name", { n: "stale" });
    await pause(5);
    await tab.storage.encrypted_set("to_name", { n: "fresh" });

    expect(
      await tab.storage.encrypted_move("from_name", "to_name"),
    ).toBe("kept_existing");
    expect(await stored_names()).toEqual(["to_name"]);
    expect(await tab.storage.encrypted_get("to_name")).toEqual({
      n: "fresh",
    });
  });

  it("does not move an entry it cannot decrypt", async () => {
    const tab = await open_tab();

    await tab.storage.encrypted_set("from_name", { n: 1 });
    vault.key = new Uint8Array(32).fill(9);

    expect(
      await tab.storage.encrypted_move("from_name", "to_name"),
    ).toBe("unreadable");
    expect(await stored_names()).toEqual(["from_name"]);
  });
});

describe("storage name migration", () => {
  it("writes no correspondent address, conversation id, or message id into a key name", async () => {
    const tab = await open_tab();

    await tab.names.scoped_set(
      "ratchet_identity_pin_",
      ACCOUNT,
      PEER,
      1,
      master,
    );
    await tab.states.save_ratchet_state({
      serialize: async () => ratchet_state("live"),
    } as never);
    await tab.states.archive_ratchet_state(ratchet_state("old") as never);
    await tab.plaintexts.set_cached_ratchet_plaintext(MESSAGE, "hello");

    expect((await stored_names()).length).toBeGreaterThanOrEqual(5);
    expect(await leaking_names()).toEqual([]);
  });

  it("renames every existing entry and keeps its value", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);
    expect(await leaking_names()).toHaveLength(PLAIN_ENTRIES.length);

    const result = await tab.names.migrate_storage_names(ACCOUNT);

    expect(result).toEqual({ moved: PLAIN_ENTRIES.length, unreadable: 0 });
    expect(await leaking_names()).toEqual([]);
    await expect_every_entry_readable(tab);

    const loaded = await tab.states.load_ratchet_state(CONVERSATION);
    const archived =
      await tab.states.load_archived_ratchet_states(CONVERSATION);

    expect((loaded as unknown as { state: unknown }).state).toEqual(
      ratchet_state("live"),
    );
    expect(archived).toHaveLength(1);
    expect(await tab.plaintexts.get_cached_ratchet_plaintext(MESSAGE)).toBe(
      "hello",
    );
  });

  it("finds an entry under its old name before the sweep has run", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);

    const loaded = await tab.states.load_ratchet_state(CONVERSATION);

    expect((loaded as unknown as { state: unknown }).state).toEqual(
      ratchet_state("live"),
    );
    expect(
      (await stored_names()).includes(
        `ratchet_state_${ACCOUNT}_${CONVERSATION}`,
      ),
    ).toBe(false);
    await expect_every_entry_readable(tab);
    expect(await leaking_names()).toEqual([]);
  });

  it("adopts entries written before accounts had their own namespace", async () => {
    const tab = await open_tab();

    await tab.storage.encrypted_set(
      `ratchet_state_${CONVERSATION}`,
      ratchet_state("live"),
    );
    await tab.storage.encrypted_set(
      `ratchet_identity_pin_${PEER}`,
      { fingerprint: "pin-a" },
    );

    await tab.names.migrate_storage_names(ACCOUNT);

    expect(await leaking_names()).toEqual([]);
    expect(
      await tab.names.scoped_get(
        "ratchet_state_",
        ACCOUNT,
        CONVERSATION,
        master,
      ),
    ).toEqual(ratchet_state("live"));
    expect(
      await tab.names.scoped_get(
        "ratchet_identity_pin_",
        ACCOUNT,
        PEER,
        master,
      ),
    ).toEqual({ fingerprint: "pin-a" });
  });

  it("converges after being interrupted at every possible write", async () => {
    for (let cut = 0; cut < PLAIN_ENTRIES.length; cut++) {
      install_database();

      const first = await open_tab();

      await seed_plain_entries(first);
      await first.names.scoped_storage_name("ratchet_state_", ACCOUNT, "x");

      await db.idle();

      const commits_before = db.write_commits();
      const running = first.names.migrate_storage_names(ACCOUNT);

      while (db.write_commits() < commits_before + cut) await pause(0);
      db.abort_next_write();

      await expect(running).rejects.toThrow();
      expect(
        (await stored_names()).filter((n) => !n.startsWith("storage_name_key")),
      ).toHaveLength(PLAIN_ENTRIES.length);

      const reopened = await open_tab();

      await reopened.names.migrate_storage_names(ACCOUNT);

      expect(await leaking_names(), `cut ${cut}`).toEqual([]);
      await expect_every_entry_readable(reopened);
    }
  });

  it("loses nothing when two tabs migrate at the same time", async () => {
    const seeder = await open_tab();

    await seed_plain_entries(seeder);

    const first = await open_tab();
    const second = await open_tab();

    await Promise.all([
      first.names.migrate_storage_names(ACCOUNT),
      second.names.migrate_storage_names(ACCOUNT),
      second.states.load_ratchet_state(CONVERSATION),
      first.plaintexts.get_cached_ratchet_plaintext(MESSAGE),
    ]);

    expect(await leaking_names()).toEqual([]);
    expect(
      (await stored_names()).filter((n) => !n.startsWith("storage_name_key"))
        .length,
    ).toBeGreaterThanOrEqual(PLAIN_ENTRIES.length);
    await expect_every_entry_readable(first);
    await expect_every_entry_readable(second);
  });

  it("finds an entry another tab renames between its two lookups", async () => {
    const first = await open_tab();

    await seed_plain_entries(first);

    const sweeper = await open_tab();
    const reader = await open_tab();
    const read = reader.storage.encrypted_get;
    let renamed_meanwhile = false;

    vi.spyOn(reader.storage, "encrypted_get").mockImplementation(
      async (name) => {
        const value = await read(name);

        if (
          !renamed_meanwhile &&
          value === null &&
          name.startsWith("ratchet_state_")
        ) {
          renamed_meanwhile = true;
          await sweeper.names.migrate_storage_names(ACCOUNT);
        }

        return value;
      },
    );

    expect(
      await reader.names.scoped_get(
        "ratchet_state_",
        ACCOUNT,
        CONVERSATION,
        master,
      ),
    ).toEqual(ratchet_state("live"));
    expect(renamed_meanwhile).toBe(true);
  });

  it("gives two tabs that start together the same name key", async () => {
    const first = await open_tab();
    const second = await open_tab();

    const [a, b] = await Promise.all([
      first.names.scoped_storage_name("ratchet_state_", ACCOUNT, CONVERSATION),
      second.names.scoped_storage_name("ratchet_state_", ACCOUNT, CONVERSATION),
    ]);

    expect(a).toBe(b);
    expect(a).toMatch(
      new RegExp(`^ratchet_state_${ACCOUNT}_h1_[A-Za-z0-9_-]{43}$`),
    );
  });

  it("does not let a stale old-name entry overwrite ratchet state another tab advanced", async () => {
    const seeder = await open_tab();

    await seed_plain_entries(seeder);
    await pause(5);

    const advanced = await open_tab();

    await advanced.states.save_ratchet_state({
      serialize: async () => ratchet_state("advanced"),
    } as never);

    const sweeper = await open_tab();

    await sweeper.names.migrate_storage_names(ACCOUNT);

    const loaded = await sweeper.states.load_ratchet_state(CONVERSATION);

    expect((loaded as unknown as { state: unknown }).state).toEqual(
      ratchet_state("advanced"),
    );
    expect(await leaking_names()).toEqual([]);
  });

  it("keeps looking at earlier names while an entry stays unreadable", async () => {
    const tab = await open_tab();
    const locked = `ratchet_identity_pin_${ACCOUNT}_bob@example.org`;

    await seed_plain_entries(tab);
    vault.key = new Uint8Array(32).fill(9);
    await tab.storage.encrypted_set(locked, { fingerprint: "b" });
    vault.key = new Uint8Array(32).fill(7);

    expect(await tab.names.migrate_storage_names(ACCOUNT)).toEqual({
      moved: PLAIN_ENTRIES.length,
      unreadable: 1,
    });

    await tab.storage.encrypted_set(
      `ratchet_identity_pin_carol@example.org`,
      { fingerprint: "c" },
    );

    expect(
      await tab.names.scoped_get(
        "ratchet_identity_pin_",
        ACCOUNT,
        "carol@example.org",
        master,
      ),
    ).toEqual({ fingerprint: "c" });
    expect(await stored_names()).toContain(locked);
  });

  it("retries only the unreadable entries on the next run", async () => {
    const tab = await open_tab();
    const locked = `ratchet_identity_pin_${ACCOUNT}_bob@example.org`;
    const late = `ratchet_identity_pin_${ACCOUNT}_dave@example.org`;

    await seed_plain_entries(tab);
    vault.key = new Uint8Array(32).fill(9);
    await tab.storage.encrypted_set(locked, { fingerprint: "b" });
    vault.key = new Uint8Array(32).fill(7);

    await tab.names.migrate_storage_names(ACCOUNT);
    await tab.storage.encrypted_set(late, { fingerprint: "d" });

    expect(await tab.names.migrate_storage_names(ACCOUNT)).toEqual({
      moved: 0,
      unreadable: 1,
    });
    expect(await stored_names()).toContain(late);

    vault.key = new Uint8Array(32).fill(9);

    expect(await tab.names.migrate_storage_names(ACCOUNT)).toEqual({
      moved: 1,
      unreadable: 0,
    });
    expect(await stored_names()).not.toContain(locked);

    vault.key = new Uint8Array(32).fill(7);

    expect(await tab.names.migrate_storage_names(ACCOUNT)).toEqual({
      moved: 1,
      unreadable: 0,
    });
    expect(await stored_names()).not.toContain(late);
  });

  it("finds ratchet state an older build writes under the old name after the sweep", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);
    await tab.names.migrate_storage_names(ACCOUNT);
    await pause(5);
    await tab.storage.encrypted_set(
      `ratchet_state_${ACCOUNT}_${CONVERSATION}`,
      ratchet_state("older-build"),
    );

    const loaded = await tab.states.load_ratchet_state(CONVERSATION);

    expect((loaded as unknown as { state: unknown }).state).toEqual(
      ratchet_state("older-build"),
    );
    expect(await leaking_names()).toEqual([]);
  });

  it("keeps newer ratchet state over an old-name entry written before it", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);
    await tab.names.migrate_storage_names(ACCOUNT);
    await tab.storage.encrypted_set(
      `ratchet_state_${ACCOUNT}_${CONVERSATION}`,
      ratchet_state("older-build"),
    );
    await pause(5);
    await tab.names.scoped_set(
      "ratchet_state_",
      ACCOUNT,
      CONVERSATION,
      ratchet_state("advanced"),
      master,
    );

    const loaded = await tab.states.load_ratchet_state(CONVERSATION);

    expect((loaded as unknown as { state: unknown }).state).toEqual(
      ratchet_state("advanced"),
    );
    expect(await leaking_names()).toEqual([]);
  });

  it("leaves another account's entries alone", async () => {
    const tab = await open_tab();
    const foreign = `ratchet_identity_pin_${OTHER_ACCOUNT}_${PEER}`;

    await tab.storage.encrypted_set(foreign, { fingerprint: "b" });
    await seed_plain_entries(tab);
    vault.others = [OTHER_ACCOUNT];

    await tab.names.migrate_storage_names(ACCOUNT, []);

    expect(await stored_names()).toContain(foreign);
  });

  it("gives each account a different name for the same correspondent", async () => {
    const tab = await open_tab();

    const mine = await tab.names.scoped_storage_name(
      "ratchet_identity_pin_",
      ACCOUNT,
      PEER,
    );
    vault.owner = OTHER_ACCOUNT;
    const theirs = await tab.names.scoped_storage_name(
      "ratchet_identity_pin_",
      OTHER_ACCOUNT,
      PEER,
    );

    expect(mine.split("_h1_")[1]).not.toBe(theirs.split("_h1_")[1]);
  });

  it("keeps names stable across a reload", async () => {
    const before = await (
      await open_tab()
    ).names.scoped_storage_name("ratchet_state_", ACCOUNT, CONVERSATION);
    const after = await (
      await open_tab()
    ).names.scoped_storage_name("ratchet_state_", ACCOUNT, CONVERSATION);

    expect(after).toBe(before);
  });

  it("refuses to mint a new name key when the stored one cannot be read", async () => {
    const tab = await open_tab();

    await tab.names.scoped_set(
      "ratchet_state_",
      ACCOUNT,
      CONVERSATION,
      ratchet_state("live"),
      master,
    );

    vault.key = new Uint8Array(32).fill(9);

    const locked_out = await open_tab();

    await expect(
      locked_out.names.scoped_storage_name(
        "ratchet_state_",
        ACCOUNT,
        CONVERSATION,
      ),
    ).rejects.toThrow("storage names unavailable");
    expect(
      (await stored_names()).filter((n) => n.startsWith("storage_name_key")),
    ).toHaveLength(1);
  });

  it("creates no name key while another account's vault is open", async () => {
    const tab = await open_tab();
    const name_state = () =>
      tab.names.scoped_storage_name("ratchet_state_", ACCOUNT, CONVERSATION);

    vault.owner = OTHER_ACCOUNT;

    await expect(name_state()).rejects.toThrow("storage names unavailable");
    expect(
      (await stored_names()).filter((n) => n.startsWith("storage_name_key")),
    ).toHaveLength(0);

    vault.owner = ACCOUNT;

    await expect(name_state()).resolves.toBeTruthy();
  });

  it("creates no name key for an account while another account's vault is open", async () => {
    const tab = await open_tab();

    vault.key = new Uint8Array(32).fill(9);
    tab.owner.note_vault_owner(OTHER_ACCOUNT);

    await expect(
      tab.names.scoped_storage_name("ratchet_identity_pin_", ACCOUNT, PEER),
    ).rejects.toThrow("storage names unavailable");
    expect(
      (await stored_names()).filter((n) => n.startsWith("storage_name_key")),
    ).toEqual([]);

    vault.key = new Uint8Array(32).fill(7);
    tab.owner.note_vault_owner(ACCOUNT);

    await tab.names.scoped_storage_name("ratchet_identity_pin_", ACCOUNT, PEER);
    expect(await tab.names.contact_key_state(ACCOUNT)).toBe("readable");
  });

  it("stores no name key when the vault owner changes while it is being made", async () => {
    const tab = await open_tab();

    tab.owner.note_vault_owner(ACCOUNT);

    const pending = tab.names.scoped_storage_name(
      "ratchet_identity_pin_",
      ACCOUNT,
      PEER,
    );

    vault.key = new Uint8Array(32).fill(9);
    tab.owner.note_vault_owner(OTHER_ACCOUNT);

    await expect(pending).rejects.toThrow("storage names unavailable");
    expect(
      (await stored_names()).filter((n) => n.startsWith("storage_name_key")),
    ).toEqual([]);
    expect(tab.names.name_key_created_here(ACCOUNT)).toBe(false);
  });

  it("leaves plain entries alone while another account's vault is open", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);
    const before = (await stored_names()).sort();

    vault.key = new Uint8Array(32).fill(9);
    tab.owner.note_vault_owner(OTHER_ACCOUNT);
    tab.names.schedule_storage_name_migration();
    await pause(50);

    expect((await stored_names()).sort()).toEqual(before);

    vault.key = new Uint8Array(32).fill(7);
    tab.owner.note_vault_owner(ACCOUNT);
    await expect_every_entry_readable(tab);
  });
});

describe("names of contact entries", () => {
  const PIN_PREFIX = "ratchet_identity_pin_";

  it("gives the current entry a name no earlier format shares", async () => {
    const tab = await open_tab();
    const current = await tab.names.canonical_storage_name(
      PIN_PREFIX,
      ACCOUNT,
      PEER,
    );
    const earlier = await tab.names.legacy_storage_names(
      PIN_PREFIX,
      ACCOUNT,
      PEER,
      master,
    );

    expect(current.startsWith(`${PIN_PREFIX}${ACCOUNT}_h2_`)).toBe(true);
    expect(current.includes(PEER)).toBe(false);
    expect(earlier).not.toContain(current);
    expect(
      await tab.names.canonical_storage_name(PIN_PREFIX, ACCOUNT, PEER),
    ).toBe(current);
    vault.owner = OTHER_ACCOUNT;
    expect(
      await tab.names.canonical_storage_name(PIN_PREFIX, OTHER_ACCOUNT, PEER),
    ).not.toBe(current);
  });

  it("lists every earlier name format of one spelling", async () => {
    const tab = await open_tab();
    const unscoped = await tab.names.scoped_storage_name(
      PIN_PREFIX,
      null,
      PEER,
    );

    await tab.storage.encrypted_set(unscoped, { fingerprint: "old" });

    expect(
      await tab.names.legacy_storage_names(PIN_PREFIX, ACCOUNT, PEER, master),
    ).toEqual([
      await tab.names.scoped_storage_name(PIN_PREFIX, ACCOUNT, PEER),
      `${PIN_PREFIX}${ACCOUNT}_${PEER}`,
      `${PIN_PREFIX}${PEER}`,
      unscoped,
    ]);
    expect(
      await tab.names.legacy_opaque_starts(PIN_PREFIX, ACCOUNT, master),
    ).toEqual([`${PIN_PREFIX}${ACCOUNT}_h1_`, `${PIN_PREFIX}h1_`]);
  });

  it("leaves out the unscoped opaque name when no earlier name key exists", async () => {
    const tab = await open_tab();

    expect(
      await tab.names.unscoped_storage_name(PIN_PREFIX, ACCOUNT, PEER, master),
    ).toBeNull();
    expect(
      await tab.names.legacy_storage_names(PIN_PREFIX, ACCOUNT, PEER, master),
    ).toHaveLength(3);
    expect(
      await tab.names.legacy_opaque_starts(PIN_PREFIX, ACCOUNT, master),
    ).toEqual([`${PIN_PREFIX}${ACCOUNT}_h1_`]);
  });

  it("recovers the address only from a readable name", async () => {
    const tab = await open_tab();
    const opaque = await tab.names.scoped_storage_name(
      PIN_PREFIX,
      ACCOUNT,
      PEER,
    );
    const current = await tab.names.canonical_storage_name(
      PIN_PREFIX,
      ACCOUNT,
      PEER,
    );

    expect(
      tab.names.plain_rest_of(
        PIN_PREFIX,
        ACCOUNT,
        `${PIN_PREFIX}${ACCOUNT}_${PEER}`,
      ),
    ).toBe(PEER);
    expect(
      tab.names.plain_rest_of(PIN_PREFIX, ACCOUNT, `${PIN_PREFIX}${PEER}`),
    ).toBe(PEER);
    expect(tab.names.plain_rest_of(PIN_PREFIX, ACCOUNT, opaque)).toBeNull();
    expect(tab.names.plain_rest_of(PIN_PREFIX, ACCOUNT, current)).toBeNull();
    expect(
      tab.names.plain_rest_of(
        PIN_PREFIX,
        ACCOUNT,
        `${PIN_PREFIX}${OTHER_ACCOUNT}_${PEER}`,
      ),
    ).toBeNull();
  });

  it("tells an entry it cannot decrypt from one that is not there", async () => {
    const tab = await open_tab();
    const name = await tab.names.canonical_storage_name(
      PIN_PREFIX,
      ACCOUNT,
      PEER,
    );

    expect(await tab.names.stored_read(name, master)).toEqual({
      state: "absent",
    });

    await tab.names.stored_write(name, { fingerprint: "pin-a" }, master);

    expect(await tab.names.stored_read(name, master)).toEqual({
      state: "found",
      value: { fingerprint: "pin-a" },
    });

    vault.key = new Uint8Array(32).fill(9);
    await tab.storage.encrypted_set(name, { fingerprint: "pin-b" });
    vault.key = new Uint8Array(32).fill(7);

    expect(await tab.names.stored_read(name, master)).toEqual({
      state: "unreadable",
    });
  });

  it("lists the store once and keeps the listing current across writes", async () => {
    const tab = await open_tab();
    const name = await tab.names.canonical_storage_name(
      PIN_PREFIX,
      ACCOUNT,
      PEER,
    );
    const first = await tab.names.stored_names();

    expect(first.has(name)).toBe(false);

    await tab.names.stored_write(name, { fingerprint: "pin-a" }, master);

    expect(await tab.names.stored_names()).toBe(first);
    expect(first.has(name)).toBe(true);

    await tab.names.stored_remove(name);

    expect(first.has(name)).toBe(false);
  });
});

describe("contact entries without their name key", () => {
  it("reports them as unreadable and never makes a new name key", async () => {
    const tab = await open_tab();

    await tab.names.scoped_set(
      "ratchet_identity_pin_",
      ACCOUNT,
      PEER,
      { fingerprint: "pin-a" },
      master,
    );
    await tab.storage.encrypted_delete(`storage_name_key_${ACCOUNT}`);

    const before = await stored_names();
    const reopened = await open_tab();

    expect(await reopened.names.contact_keys_unreadable(ACCOUNT)).toBe(true);
    await expect(
      reopened.names.scoped_storage_name(
        "ratchet_identity_pin_",
        ACCOUNT,
        PEER,
      ),
    ).rejects.toThrow("storage names unavailable");
    expect(await stored_names()).toEqual(before);
    expect(before).not.toContain(`storage_name_key_${ACCOUNT}`);
  });
});

describe("a delete that fails", () => {
  it("is noted and finished at the next start", async () => {
    const tab = await open_tab();
    const cleanup = await import("./pending_contact_cleanup");

    await seed_plain_entries(tab);
    await tab.names.migrate_storage_names(ACCOUNT);
    localStorage.removeItem(cleanup.PENDING_CONTACT_CLEANUP_KEY);
    db.abort_next_write();

    await expect(
      tab.names.delete_account_storage(ACCOUNT, { erase_contact_keys: true }),
    ).rejects.toThrow();
    expect(cleanup.read_pending_contact_cleanup()).toEqual({ [ACCOUNT]: true });

    const restarted = await import("./pending_contact_cleanup");

    vault.uid = null;

    expect(await restarted.retry_pending_contact_cleanup()).toBe(0);
    expect(restarted.read_pending_contact_cleanup()).toEqual({});
    expect(
      (await stored_names()).filter((name) => name.includes(ACCOUNT)),
    ).toEqual([]);
  });
});

describe("contact cleanup around a new sign-in", () => {
  async function open_noted_tab() {
    const tab = await open_tab();
    const cleanup = await import("./pending_contact_cleanup");

    await seed_plain_entries(tab);
    await tab.names.migrate_storage_names(ACCOUNT);
    localStorage.removeItem(cleanup.PENDING_CONTACT_CLEANUP_KEY);
    cleanup.note_pending_contact_cleanup(ACCOUNT, true);

    return { tab, cleanup };
  }

  it("keeps the contact entries of an account that is signed in", async () => {
    const { tab, cleanup } = await open_noted_tab();

    expect(await cleanup.retry_pending_contact_cleanup()).toBe(1);
    await expect_every_entry_readable(tab);
  });

  it("finishes the cleanup before the account signs in again", async () => {
    const { cleanup } = await open_noted_tab();

    vault.uid = null;
    await cleanup.finish_contact_cleanup_before_sign_in(ACCOUNT);

    expect(cleanup.read_pending_contact_cleanup()).toEqual({});
    expect(
      (await stored_names()).filter((name) => name.includes(ACCOUNT)),
    ).toEqual([]);
  });

  it("drops the note without a delete when the account is already signed in", async () => {
    const { tab, cleanup } = await open_noted_tab();

    await cleanup.finish_contact_cleanup_before_sign_in(ACCOUNT);

    expect(cleanup.read_pending_contact_cleanup()).toEqual({});
    await expect_every_entry_readable(tab);
  });
});

describe("delete_account_storage", () => {
  it("removes one account's entries without the vault", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);
    await tab.names.migrate_storage_names(ACCOUNT);
    await tab.storage.encrypted_set(
      `ratchet_identity_pin_${ACCOUNT}_${PEER}`,
      { fingerprint: "late" },
    );
    await tab.storage.encrypted_set(
      `ratchet_conversation_index_${ACCOUNT}`,
      [CONVERSATION],
    );
    vault.owner = OTHER_ACCOUNT;
    await tab.names.scoped_set(
      "ratchet_identity_pin_",
      OTHER_ACCOUNT,
      PEER,
      { fingerprint: "b" },
      master,
    );
    vault.owner = ACCOUNT;

    const kept = (await stored_names()).filter((name) =>
      name.includes(OTHER_ACCOUNT),
    );

    vault.key = null;

    await tab.names.delete_account_storage(ACCOUNT, {
      erase_contact_keys: true,
    });

    expect((await stored_names()).sort()).toEqual(kept.sort());
    expect(kept).toHaveLength(2);
  });

  it("keeps one account's contact keys unless told to erase them", async () => {
    const tab = await open_tab();

    await seed_plain_entries(tab);
    await tab.names.migrate_storage_names(ACCOUNT);
    await tab.storage.encrypted_set(
      `ratchet_conversation_index_${ACCOUNT}`,
      [CONVERSATION],
    );

    const before = await stored_names();

    vault.key = null;
    await tab.names.delete_account_storage(ACCOUNT);

    const after = await stored_names();

    expect(after).toEqual(before.filter(tab.names.is_contact_key_entry));
    expect(after).toContain(`storage_name_key_${ACCOUNT}`);
    expect(after).toHaveLength(6);
  });

  it("deletes the mailing list links of only the removed account", async () => {
    const tab = await open_tab();
    const facts = { version: 1, entries: [] };

    await tab.storage.encrypted_set(`unsubscribe_index_${ACCOUNT}`, facts);
    await tab.storage.encrypted_set(
      `unsubscribe_index_${OTHER_ACCOUNT}`,
      facts,
    );

    await tab.names.delete_account_storage(ACCOUNT);

    const after = await stored_names();

    expect(after).not.toContain(`unsubscribe_index_${ACCOUNT}`);
    expect(after).toContain(`unsubscribe_index_${OTHER_ACCOUNT}`);
  });

  it("deletes the draft options record of only the removed account", async () => {
    const tab = await open_tab();
    const record = { version: 1, entries: [] };

    await tab.storage.encrypted_set(`draft_options_index_${ACCOUNT}`, record);
    await tab.storage.encrypted_set(
      `draft_options_index_${OTHER_ACCOUNT}`,
      record,
    );

    await tab.names.delete_account_storage(ACCOUNT);

    const after = await stored_names();

    expect(after).not.toContain(`draft_options_index_${ACCOUNT}`);
    expect(after).toContain(`draft_options_index_${OTHER_ACCOUNT}`);
  });

  it("puts every account entry in one group", async () => {
    const { names } = await open_tab();
    const groups = [
      ...names.CONTACT_KEY_PREFIXES,
      ...names.SESSION_DATA_PREFIXES,
    ];
    const declared = Object.entries(names)
      .filter(([name]) => name.endsWith("_PREFIX"))
      .map(([, value]) => value as string);

    expect(new Set(groups).size).toBe(groups.length);
    expect([...groups].sort()).toEqual(declared.sort());
    for (const prefix of names.CONTACT_KEY_PREFIXES) {
      expect(names.is_contact_key_entry(`${prefix}${ACCOUNT}_h2_a`)).toBe(true);
      expect(names.is_contact_key_entry(`${prefix}${PEER}`)).toBe(true);
    }
    for (const prefix of names.SESSION_DATA_PREFIXES) {
      expect(names.is_contact_key_entry(`${prefix}${ACCOUNT}_h1_a`)).toBe(
        false,
      );
    }
  });

  it("clears ratchet state for a signed-out account after the vault is gone", async () => {
    const tab = await open_tab();

    await tab.states.save_ratchet_state({
      serialize: async () => ratchet_state("live"),
    } as never);
    await tab.plaintexts.set_cached_ratchet_plaintext(MESSAGE, "hello");

    vault.key = null;

    await tab.states.clear_all_ratchet_states(ACCOUNT);
    await tab.plaintexts.clear_account_plaintext_cache(ACCOUNT);

    expect(
      db
        .keys(STORE)
        .filter(
          (name) =>
            name.startsWith("ratchet_state_") ||
            name.startsWith("ratchet_plaintext_") ||
            name.startsWith("ratchet_conversation_index"),
        ),
    ).toEqual([]);
  });
});

describe("plain names that repeat the account scope", () => {
  it("never reads or deletes the account's own entry for a longer name", async () => {
    const tab = await open_tab();
    const own = `ratchet_state_${ACCOUNT}_${CONVERSATION}`;

    await tab.storage.encrypted_set(own, ratchet_state("live"));

    expect(
      await tab.names.scoped_get(
        "ratchet_state_",
        ACCOUNT,
        `${ACCOUNT}_${CONVERSATION}`,
        master,
      ),
    ).toBeNull();
    await tab.names.scoped_delete(
      "ratchet_state_",
      ACCOUNT,
      `${ACCOUNT}_${CONVERSATION}`,
      { include_unscoped: true },
    );

    expect(await stored_names()).toContain(own);
    expect(
      await tab.names.scoped_get(
        "ratchet_state_",
        ACCOUNT,
        CONVERSATION,
        master,
      ),
    ).toEqual(ratchet_state("live"));
  });

  it("lists no plain name that belongs to a different entry", async () => {
    const tab = await open_tab();
    const names = await tab.names.legacy_storage_names(
      "ratchet_identity_pin_",
      ACCOUNT,
      `${ACCOUNT}_${PEER}`,
      master,
    );

    expect(names).not.toContain(`ratchet_identity_pin_${ACCOUNT}_${PEER}`);
    expect(names).toContain(
      `ratchet_identity_pin_${ACCOUNT}_${ACCOUNT}_${PEER}`,
    );
  });
});
