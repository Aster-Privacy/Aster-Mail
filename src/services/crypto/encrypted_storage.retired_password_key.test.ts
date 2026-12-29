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
const storage = await import("./encrypted_storage");
const names = await import("./storage_key_names");
const pins = await import("./ratchet_identity_pin");
const { upgrade_vault_to_master_key } =
  await import("./vault_master_key_upgrade");
const { legacy_kek_ids, retire_swept_keks } =
  await import("./retired_storage_keks");

const ACCOUNT = "11111111-2222-4333-8444-555555555555";
const SECOND = "66666666-7777-4888-9999-000000000000";
const SECOND_ENTRY = `multi_drafts_${SECOND}`;
const PEER = "peer@astermail.org";
const PASSWORD = "password-a";
const KEM = btoa("a".repeat(32));
const ENTRY = "multi_drafts_11111111-2222-4333-8444-555555555555";

let db: ReturnType<typeof create_transactional_indexed_db>;
let genuine_key = "";
let other_key = "";

function password_only_vault(kdf_version: number): EncryptedVault {
  return {
    identity_key: "identity-a",
    previous_keys: [],
    signed_prekey: "p",
    signed_prekey_private: "s",
    recovery_codes: [],
    vault_format: 1,
    kdf_version,
  } as unknown as EncryptedVault;
}

async function sign_in(
  source: EncryptedVault,
  password: string,
  account: string = ACCOUNT,
) {
  const sealed = await encrypt_vault(source, password);
  const opened = await decrypt_vault(
    sealed.encrypted_vault,
    sealed.vault_nonce,
    password,
  );

  session.account = account;
  await store_vault_in_memory(opened, password, account);
}

function reload_page(): void {
  clear_vault_from_memory();
  storage.close_database();
  names.reset_storage_name_state();
}

async function rotated_and_retired(
  source: EncryptedVault,
): Promise<EncryptedVault> {
  const next = structuredClone(source);

  await upgrade_vault_to_master_key(next, PASSWORD);
  next.storage_rekey = {
    state: "done",
    started_at: next.storage_rekey!.started_at,
    done_at: new Date().toISOString(),
  };

  const retired = retire_swept_keks(next, legacy_kek_ids(next));

  expect(retired).not.toBeNull();
  expect(retired!.legacy_keks ?? []).toEqual([]);

  return retired!;
}

async function save_under_password_key(source: EncryptedVault) {
  await sign_in(source, PASSWORD);
  expect(await pins.check_and_pin_identity(PEER, KEM)).toBe("first");
  expect(await pins.check_owner_key_pin(PEER, genuine_key)).toBe("first");
  await storage.encrypted_set(ENTRY, { drafts: ["one"] });
  reload_page();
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

describe.each([1, 2])(
  "entries saved under a version %i password key that was then retired",
  (kdf_version) => {
    it("keeps the saved contact keys readable", async () => {
      const before = password_only_vault(kdf_version);

      await save_under_password_key(before);
      await sign_in(await rotated_and_retired(before), PASSWORD);

      expect(await names.contact_key_state(ACCOUNT)).not.toBe("unreadable");
      expect(await pins.lookup_owner_key_pin(PEER)).not.toBe("unreadable");
      expect(await pins.lookup_owner_key_pin(PEER)).not.toBeNull();
      expect(await pins.check_owner_key_pin(PEER, other_key)).toBe("changed");
    });

    it("reseals saved entries so a later password change keeps them", async () => {
      const before = password_only_vault(kdf_version);

      await save_under_password_key(before);

      const rotated = await rotated_and_retired(before);

      await sign_in(rotated, PASSWORD);

      const counts = await storage.rewrap_legacy_entries();

      expect(counts.unreadable).toBe(0);
      expect(counts.rewrapped).toBeGreaterThan(0);

      reload_page();
      await sign_in(rotated, "password-b");

      expect(await storage.encrypted_get(ENTRY)).toEqual({ drafts: ["one"] });
    });

    it("stays closed under another password", async () => {
      const before = password_only_vault(kdf_version);

      await save_under_password_key(before);
      await sign_in(await rotated_and_retired(before), "password-b");

      expect(await storage.encrypted_get(ENTRY)).toBeNull();
      expect(await pins.lookup_owner_key_pin(PEER)).toBe("unreadable");
    });
  },
);

describe("which saved entries a reseal covers", () => {
  const MESSAGE = "99999999-aaaa-4bbb-8ccc-dddddddddddd";
  const UNSCOPED = [
    `ratchet_plaintext__${MESSAGE}`,
    `ratchet_sync_sealed_${MESSAGE}`,
  ];

  async function save_then_move(entries: string[]): Promise<EncryptedVault> {
    const before = password_only_vault(2);

    await sign_in(before, PASSWORD);
    for (const name of entries) await storage.encrypted_set(name, "kept");
    reload_page();

    return rotated_and_retired(before);
  }

  it.each(UNSCOPED)("reseals %s, whose id is a message", async (name) => {
    const rotated = await save_then_move([name]);

    await sign_in(rotated, PASSWORD);
    await storage.rewrap_legacy_entries();
    reload_page();
    await sign_in(rotated, "password-b");

    expect(await storage.encrypted_get(name)).toBe("kept");
  });

  it("matches the account id in any letter case", async () => {
    const mixed = "AAAAAAAA-2222-4333-8444-BBBBBBBBBBBB";
    const name = `multi_drafts_${mixed.toLowerCase()}`;
    const rotated = await save_then_move([name]);

    await sign_in(rotated, PASSWORD, mixed);
    await storage.rewrap_legacy_entries();
    reload_page();
    await sign_in(rotated, "password-b", mixed);

    expect(await storage.encrypted_get(name)).toBe("kept");
  });

  it("keeps named entries when a vault without an account id is refused", async () => {
    const rotated = await save_then_move([ENTRY]);

    await expect(store_vault_in_memory(rotated, PASSWORD)).rejects.toThrow(
      "no account id",
    );
    await sign_in(rotated, PASSWORD);

    expect(await storage.encrypted_get(ENTRY)).toBe("kept");
  });

  it("leaves an entry scoped to another account alone", async () => {
    const name = `ratchet_plaintext_${SECOND}_${MESSAGE}`;
    const rotated = await save_then_move([name]);

    await sign_in(rotated, PASSWORD);

    expect(await storage.rewrap_legacy_entries()).toEqual({
      rewrapped: 0,
      current: 0,
      unreadable: 0,
      changed: 0,
    });
  });
});

describe.each([1, 2])(
  "two accounts sharing a version %i password on one device",
  (kdf_version) => {
    it("leaves the other account's saved entries under its own key", async () => {
      const second = password_only_vault(kdf_version);

      await sign_in(second, PASSWORD, SECOND);
      await storage.encrypted_set(SECOND_ENTRY, { drafts: ["two"] });
      reload_page();

      const first = password_only_vault(kdf_version);

      await upgrade_vault_to_master_key(first, PASSWORD);
      await sign_in(first, PASSWORD);
      await storage.rewrap_legacy_entries();
      reload_page();
      await sign_in(second, PASSWORD, SECOND);

      expect(await storage.encrypted_get(SECOND_ENTRY)).toEqual({
        drafts: ["two"],
      });
    });
  },
);
