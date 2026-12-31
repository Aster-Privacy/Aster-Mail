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

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

const session = vi.hoisted(() => ({ account: "" }));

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
  load_account_keys_for_session: async () => undefined,
}));

const { decrypt_vault, encrypt_vault } =
  await import("./key_manager_pgp_vault");
const {
  clear_vault_from_memory,
  get_vault_from_memory,
  store_vault_in_memory,
} = await import("./memory_key_store");
const { is_rolled_back_vault, vault_owner_proven } =
  await import("./vault_generation");
const { notify_account_keys_added } = await import("./account_key_events");
const storage = await import("./encrypted_storage");
const names = await import("./storage_key_names");
const pins = await import("./ratchet_identity_pin");
const { read_safety_number_state } = await import("./safety_number_status");
const kept = await import("./kept_contact_keys");
const { has_kept_contact_keys, kept_contact_keys_proven } =
  await import("./kept_contact_key_marker");
const { wipe_all_storage } = await import("./secure_storage");

const FIRST = "11111111-2222-4333-8444-555555555555";
const SECOND = "66666666-7777-4888-8999-aaaaaaaaaaaa";
const PEER = "peer@astermail.org";
const NEW_PEER = "new@astermail.org";
const STORE = "encrypted_data";
const FIRST_KEM = btoa("a".repeat(32));
const OTHER_KEM = btoa("b".repeat(32));

let db: ReturnType<typeof create_transactional_indexed_db>;
let genuine_key = "";
let other_key = "";
let stop_watching: () => void = () => undefined;

function vault(id: string, kek: number): EncryptedVault {
  return {
    identity_key: `identity-${id}`,
    previous_keys: [],
    signed_prekey: "p",
    signed_prekey_private: "s",
    recovery_codes: [],
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(kek))),
    data_kek_random: true,
    vault_format: 2,
  } as unknown as EncryptedVault;
}

function password_only_vault(id: string): EncryptedVault {
  return {
    identity_key: `identity-${id}`,
    previous_keys: [],
    signed_prekey: "p",
    signed_prekey_private: "s",
    recovery_codes: [],
    vault_format: 1,
  } as unknown as EncryptedVault;
}

async function seal(source: EncryptedVault, password: string) {
  const sealed = await encrypt_vault(source, password);

  return () =>
    decrypt_vault(sealed.encrypted_vault, sealed.vault_nonce, password);
}

async function sign_in(
  account: string,
  open: () => Promise<EncryptedVault>,
  password: string,
): Promise<void> {
  session.account = account;
  await store_vault_in_memory(await open(), password, account);
}

function reload_page(): void {
  clear_vault_from_memory();
  storage.close_database();
  names.reset_storage_name_state();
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

async function pin_peer(): Promise<void> {
  expect(await pins.check_and_pin_identity(PEER, FIRST_KEM)).toBe("first");
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("first");
}

async function saved_entries(
  account: string,
): Promise<Record<string, unknown>> {
  await db.idle();

  return Object.fromEntries(
    db
      .keys(STORE)
      .filter((key) => key.includes(account))
      .sort()
      .map((key) => [key, db.entry(STORE, key)]),
  );
}

async function expect_prompt(): Promise<void> {
  await vi.waitFor(() =>
    expect(kept.are_kept_contact_keys_waiting()).toBe(true),
  );
}

async function expect_no_prompt(): Promise<void> {
  for (let turn = 0; turn < 10; turn += 1) {
    await db.idle();
    await new Promise((resolve) => setTimeout(resolve, 5));
  }

  expect(kept.are_kept_contact_keys_waiting()).toBe(false);
}

async function expect_contacts_closed(): Promise<void> {
  expect(await pins.lookup_owner_key_pin(PEER)).toBe("unreadable");
  expect(await pins.lookup_identity_pin_record(PEER)).toBe("unreadable");
  expect(await read_safety_number_state(PEER)).toBeNull();

  for (const contact of [PEER, NEW_PEER]) {
    expect(await pins.check_and_pin_identity(contact, OTHER_KEM)).toBe(
      "unknown",
    );
    await expect(
      pins.check_owner_key_pin(contact, other_key),
    ).rejects.toThrow();
    expect((await pins.read_recipient_pins(contact)).health).toBe("unreadable");
  }
}

type SignIn = () => Promise<void>;

const UNOPENED: [string, () => Promise<[SignIn, SignIn]>, boolean][] = [
  [
    "another account's vault under this account's id",
    async () => {
      const own = await seal(vault("a", 1), "password-a");
      const foreign = await seal(vault("b", 2), "password-b");

      return [
        () => sign_in(FIRST, own, "password-a"),
        () => sign_in(FIRST, foreign, "password-b"),
      ];
    },
    false,
  ],
  [
    "an older vault with the same password",
    async () => {
      const older = await seal(vault("old", 3), "same");
      const current = await seal(vault("new", 1), "same");

      return [
        () => sign_in(FIRST, current, "same"),
        () => sign_in(FIRST, older, "same"),
      ];
    },
    false,
  ],
  [
    "the same identity with a new storage key",
    async () => {
      const before = await seal(vault("a", 1), "password-a");
      const after = await seal(vault("a", 4), "password-a");

      return [
        () => sign_in(FIRST, before, "password-a"),
        () => sign_in(FIRST, after, "password-a"),
      ];
    },
    true,
  ],
];

function history_snapshot(account: string): Record<string, string | null> {
  const snapshot: Record<string, string | null> = {};

  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);

    if (key && key.endsWith(account) && !key.startsWith("astermail_kept_")) {
      snapshot[key] = localStorage.getItem(key);
    }
  }

  return snapshot;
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
  stop_watching = kept.watch_kept_contact_keys();
});

afterEach(async () => {
  clear_vault_from_memory();
  stop_watching();
  await db.idle();
  vi.restoreAllMocks();
});

describe("a session that ends without the user's choice", () => {
  it("reports a changed key after the same user signs in again", async () => {
    const own = await seal(vault("a", 1), "password-a");

    await sign_in(FIRST, own, "password-a");
    await pin_peer();
    clear_vault_from_memory();
    await names.delete_account_storage(FIRST);
    await sign_in(FIRST, own, "password-a");

    expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
    expect(await pins.check_and_pin_identity(PEER, OTHER_KEM)).not.toBe(
      "first",
    );
    await expect_no_prompt();
  });

  it("starts fresh after the user signs out", async () => {
    const own = await seal(vault("a", 1), "password-a");

    await sign_in(FIRST, own, "password-a");
    await pin_peer();
    clear_vault_from_memory();
    await names.delete_account_storage(FIRST, { erase_contact_keys: true });

    expect(await saved_entries(FIRST)).toEqual({});

    await sign_in(FIRST, own, "password-a");

    expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("first");
    await expect_no_prompt();
  });
});

const INVOLUNTARY_SIGN_OUTS: [string, () => Promise<void>][] = [
  [
    "the session ends for every account on this device",
    () =>
      wipe_all_storage({
        keep_encrypted_entry: names.is_contact_key_entry,
        keep_vault_history: true,
      }),
  ],
  [
    "this account is signed out and the others stay",
    async () => {
      await names.delete_account_storage(FIRST);
    },
  ],
];

function stored_values_naming(address: string): string[] {
  const found: string[] = [];

  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index) ?? "";
    const value = localStorage.getItem(key) ?? "";

    if (`${key}\n${value}`.toLowerCase().includes(address)) found.push(key);
  }

  return found;
}

describe.each(INVOLUNTARY_SIGN_OUTS)(
  "when %s without the user's choice",
  (_name, sign_out) => {
    it("leaves no email address in local storage and keeps the saved keys", async () => {
      const own = await seal(vault("a", 1), "password-a");

      await sign_in(FIRST, own, "password-a");
      await pin_peer();
      await expect_no_prompt();
      expect(kept_contact_keys_proven(FIRST)).toBe(true);

      clear_vault_from_memory();
      await sign_out();
      await db.idle();

      expect(stored_values_naming("first@astermail.org")).toEqual([]);
      expect(has_kept_contact_keys(FIRST)).toBe(true);

      reload_page();
      await sign_in(FIRST, own, "password-a");

      expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
      await expect_no_prompt();
    });
  },
);

describe.each(UNOPENED)("saved keys and %s", (_name, prepare, offered) => {
  let first: SignIn;
  let second: SignIn;

  beforeEach(async () => {
    [first, second] = await prepare();
    await first();
    await pin_peer();
  });

  it("leaves every saved entry as it was and asks the user", async () => {
    const before = await saved_entries(FIRST);

    expect(Object.keys(before)).toContain(`storage_name_key_${FIRST}`);
    expect(Object.keys(before).length).toBeGreaterThan(2);

    clear_vault_from_memory();
    await second();
    await expect_prompt();
    await expect_contacts_closed();

    expect(await saved_entries(FIRST)).toEqual(before);

    kept.keep_saved_contact_keys();

    expect(kept.are_kept_contact_keys_waiting()).toBe(false);
    notify_account_keys_added();
    await expect_no_prompt();
    await expect_contacts_closed();
    expect(await saved_entries(FIRST)).toEqual(before);
  });

  it("drops an unfinished erase once the person chooses to keep", async () => {
    const cleanup = await import("./pending_contact_cleanup");

    clear_vault_from_memory();
    await second();
    await expect_prompt();
    cleanup.note_pending_contact_cleanup(session.account, true);
    kept.keep_saved_contact_keys();

    expect(cleanup.read_pending_contact_cleanup()).toEqual({});
  });

  it("opens the saved entries again with the right vault", async () => {
    clear_vault_from_memory();
    await second();
    await expect_prompt();
    kept.keep_saved_contact_keys();
    clear_vault_from_memory();
    await first();

    expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
    expect(await pins.check_owner_key_pin(PEER, genuine_key)).not.toBe(
      "changed",
    );
    expect(await pins.lookup_owner_key_pin(PEER)).toEqual(
      expect.objectContaining({ fingerprint: expect.any(String) }),
    );
    await expect_no_prompt();
  });

  it.each([
    ["missing", null],
    ["empty", "[]"],
    ["unreadable", "{not json"],
  ])("never clears with a %s fingerprint list", async (_state, stored) => {
    const before = await saved_entries(FIRST);
    const list = `astermail_vault_lineage_${FIRST}`;

    clear_vault_from_memory();
    if (stored === null) localStorage.removeItem(list);
    else localStorage.setItem(list, stored);
    await second();
    await expect_prompt();

    expect(await saved_entries(FIRST)).toEqual(before);
  });

  it("deletes only this account's entries when the user starts over", async () => {
    const other = await seal(vault("c", 7), "password-c");

    clear_vault_from_memory();
    await sign_in(SECOND, other, "password-c");
    await pin_peer();

    const untouched = await saved_entries(SECOND);

    clear_vault_from_memory();
    await second();
    await expect_prompt();

    if (!offered) {
      const kept_entries = await saved_entries(FIRST);

      expect(kept.kept_contact_keys_offer_start_over()).toBe(false);
      expect(await kept.start_over_contact_keys()).toBe(false);
      expect(kept.are_kept_contact_keys_waiting()).toBe(true);
      expect(await saved_entries(FIRST)).toEqual(kept_entries);
      expect(await saved_entries(SECOND)).toEqual(untouched);

      return;
    }

    expect(kept.kept_contact_keys_offer_start_over()).toBe(true);
    expect(await kept.start_over_contact_keys()).toBe(true);
    expect(kept.are_kept_contact_keys_waiting()).toBe(false);
    expect(await saved_entries(SECOND)).toEqual(untouched);
    expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("first");
    await expect_no_prompt();
  });

  it("still signs in and keeps the vault open while the question waits", async () => {
    clear_vault_from_memory();
    await second();
    await expect_prompt();

    expect(get_vault_from_memory()).not.toBeNull();
    expect(kept.kept_contact_keys_owner_address()).toBe("first@astermail.org");
  });

  it.runIf(!offered)(
    "leaves the account's history alone so the right vault still opens",
    async () => {
      const history = history_snapshot(FIRST);

      expect(Object.keys(history).length).toBeGreaterThan(0);

      clear_vault_from_memory();
      await second();
      await expect_prompt();

      expect(history_snapshot(FIRST)).toEqual(history);

      kept.keep_saved_contact_keys();
      clear_vault_from_memory();
      await first();

      await expect_no_prompt();
      expect(vault_owner_proven(FIRST)).toBe(true);
      expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
    },
  );
});

describe("the question about saved keys", () => {
  async function open_question(): Promise<void> {
    const own = await seal(vault("a", 1), "password-a");
    const changed = await seal(vault("a", 4), "password-a");

    await sign_in(FIRST, own, "password-a");
    await pin_peer();
    clear_vault_from_memory();
    await sign_in(FIRST, changed, "password-a");
    await expect_prompt();
  }

  it("stays open with the entries in place when deleting fails", async () => {
    await open_question();

    const before = await saved_entries(FIRST);

    db.abort_next_write();

    expect(await kept.start_over_contact_keys()).toBe(false);
    expect(kept.are_kept_contact_keys_waiting()).toBe(true);
    expect(await saved_entries(FIRST)).toEqual(before);
  });

  it("closes when the vault is cleared and returns at the next sign-in", async () => {
    await open_question();
    kept.keep_saved_contact_keys();
    clear_vault_from_memory();

    expect(kept.are_kept_contact_keys_waiting()).toBe(false);

    await sign_in(FIRST, await seal(vault("a", 4), "password-a"), "password-a");
    await expect_prompt();
  });

  it("deletes nothing once the vault is gone", async () => {
    await open_question();

    const before = await saved_entries(FIRST);

    clear_vault_from_memory();

    expect(await kept.start_over_contact_keys()).toBe(false);
    expect(await saved_entries(FIRST)).toEqual(before);
  });

  it("reports nothing done when the vault closes during the delete", async () => {
    await open_question();

    const remove = names.delete_account_storage;

    vi.spyOn(names, "delete_account_storage").mockImplementation(
      async (...args) => {
        const removed = await remove(...args);

        clear_vault_from_memory();

        return removed;
      },
    );

    expect(await kept.start_over_contact_keys()).toBe(false);
  });

  it("tells subscribers about each change", async () => {
    const seen: boolean[] = [];
    const unsubscribe = kept.subscribe_kept_contact_keys(() =>
      seen.push(kept.are_kept_contact_keys_waiting()),
    );

    await open_question();
    kept.keep_saved_contact_keys();
    unsubscribe();

    expect(seen).toEqual([true, false]);
  });
});

describe("a second account in the same browser", () => {
  it("neither reads nor changes the first account's saved keys", async () => {
    await sign_in(FIRST, await seal(vault("a", 1), "password-a"), "password-a");
    await pin_peer();
    clear_vault_from_memory();
    await names.delete_account_storage(FIRST);

    const before = await saved_entries(FIRST);

    expect(Object.keys(before).length).toBeGreaterThan(2);

    await sign_in(
      SECOND,
      await seal(vault("b", 2), "password-b"),
      "password-b",
    );

    expect(await pins.lookup_owner_key_pin(PEER)).toBeNull();
    expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("first");
    await names.migrate_storage_names(SECOND, [FIRST]);
    await expect_no_prompt();
    expect(await saved_entries(FIRST)).toEqual(before);

    clear_vault_from_memory();
    await names.delete_account_storage(SECOND, { erase_contact_keys: true });
    expect(await saved_entries(FIRST)).toEqual(before);
  });
});

describe("saved keys sealed with a key from the password alone", () => {
  const LINEAGE = `astermail_vault_lineage_${FIRST}`;

  it.each([
    ["before the vault moved to its own key", false],
    ["after the vault moved to its own key", true],
  ])(
    "refuse another account's vault with the same password %s",
    async (_name, upgraded) => {
      const early = await seal(password_only_vault("a"), "same");
      const own = await seal(vault("a", 1), "same");
      const foreign = await seal(vault("b", 2), "same");

      await sign_in(FIRST, early, "same");
      await pin_peer();
      await expect_no_prompt();
      if (upgraded) {
        reload_page();
        await sign_in(FIRST, own, "same");
        await expect_no_prompt();
        expect(vault_owner_proven(FIRST)).toBe(true);
      }

      const lineage = localStorage.getItem(LINEAGE);

      expect(lineage).not.toBeNull();

      reload_page();
      await sign_in(FIRST, foreign, "same");
      await expect_no_prompt();

      expect(vault_owner_proven(FIRST)).toBe(false);
      expect(localStorage.getItem(LINEAGE)).toBe(lineage);
      expect(is_rolled_back_vault(FIRST, await own())).toBe(false);

      reload_page();
      await sign_in(FIRST, own, "same");
      await expect_no_prompt();

      expect(vault_owner_proven(FIRST)).toBe(true);
      expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
    },
  );
});
