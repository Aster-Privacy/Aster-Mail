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

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => ACCOUNT,
  get_all_accounts: async () => [{ id: ACCOUNT }],
  accounts_storage_unreadable: () => false,
}));
vi.mock("./account_key_loader", () => ({
  load_account_keys_for_session: async () => undefined,
}));
vi.mock("./device_key_store", () => ({
  get_device_wrap_key: vi.fn(async () => null),
  get_other_device_wrap_keys: vi.fn(async () => []),
  device_wrap_keys_incomplete: vi.fn(() => false),
  clear_device_wrap_key_cache: vi.fn(),
  delete_device_wrap_key: vi.fn(async () => undefined),
}));

const { delete_device_wrap_key } = await import("./device_key_store");
const { get_or_create_derived_encryption_crypto_key, store_vault_in_memory } =
  await import("./memory_key_store");
const storage = await import("./encrypted_storage");
const { wipe_all_storage } = await import("./secure_storage");
const { is_contact_key_entry } = await import("./storage_key_names");

const ACCOUNT = "11111111-2222-4333-8444-555555555555";
const STORE = "encrypted_data";

const CONTACT_ENTRIES = [
  `ratchet_identity_pin_${ACCOUNT}_h2_a`,
  `ratchet_owner_key_pin_${ACCOUNT}_h2_b`,
  `safety_number_verified_${ACCOUNT}_h2_c`,
  `ratchet_handshake_downgrade_${ACCOUNT}_h2_d`,
  `ratchet_weak_bootstrap_floor_${ACCOUNT}_h2_e`,
  `ratchet_sync_floor_${ACCOUNT}_h2_f`,
  `storage_name_key_${ACCOUNT}`,
  "ratchet_identity_pin_peer@example.org",
  "ratchet_handshake_downgrade_peer@example.org",
  "storage_name_key",
];
const SESSION_ENTRIES = [
  `ratchet_plaintext_${ACCOUNT}_h1_a`,
  `ratchet_state_${ACCOUNT}_h1_b`,
  `ratchet_conversation_index_${ACCOUNT}`,
  "session_passphrase",
  "draft_1",
];
const HISTORY_KEYS = [
  `astermail_account_key_floor:${ACCOUNT}`,
  `astermail_vault_generation_${ACCOUNT}`,
  `astermail_vault_lineage_${ACCOUNT}`,
  `astermail_vault_retired_lineage_${ACCOUNT}`,
  `astermail_vault_current_identity_${ACCOUNT}`,
  `astermail_vault_generation_ready_${ACCOUNT}`,
  `astermail_vault_recovery_seen_${ACCOUNT}`,
  `astermail_vault_recovery_reported_${ACCOUNT}`,
  `aster_vault_open_floor:${ACCOUNT}`,
];
const SESSION_LOCAL_KEYS = [
  `astermail_encrypted_vault_${ACCOUNT}`,
  `astermail_vault_nonce_${ACCOUNT}`,
  `astermail_session_passphrase_${ACCOUNT}`,
];

const keep_contacts = {
  keep_encrypted_entry: is_contact_key_entry,
  keep_vault_history: true,
};

let db: ReturnType<typeof create_transactional_indexed_db>;

async function stored_entries(): Promise<string[]> {
  await db.idle();

  return db.keys(STORE).sort();
}

beforeEach(async () => {
  localStorage.clear();
  sessionStorage.clear();
  storage.close_database();
  db = create_transactional_indexed_db();
  vi.spyOn(indexedDB, "open").mockImplementation((...args) =>
    db.factory.open(...args),
  );
  vi.spyOn(indexedDB, "deleteDatabase").mockImplementation((name) =>
    name === "astermail_secure_db"
      ? db.factory.deleteDatabase(name)
      : create_transactional_indexed_db().factory.deleteDatabase(name),
  );

  await store_vault_in_memory(
    {
      identity_key: "identity",
      previous_keys: [],
      signed_prekey: "p",
      signed_prekey_private: "s",
      recovery_codes: [],
      data_kek: btoa("k".repeat(32)),
      data_kek_random: true,
      vault_format: 2,
    } as unknown as EncryptedVault,
    "password",
    ACCOUNT,
  );
  await get_or_create_derived_encryption_crypto_key();

  for (const entry of [...CONTACT_ENTRIES, ...SESSION_ENTRIES]) {
    await storage.encrypted_set(entry, "value");
  }
  for (const name of [...HISTORY_KEYS, ...SESSION_LOCAL_KEYS]) {
    localStorage.setItem(name, "value");
  }
  sessionStorage.setItem("astermail_session_passphrase", "value");
});

afterEach(() => {
  vi.restoreAllMocks();
});

function expect_session_unreadable(): void {
  expect(delete_device_wrap_key).toHaveBeenCalled();
  expect(sessionStorage.getItem("astermail_session_passphrase")).toBeNull();
  for (const name of SESSION_LOCAL_KEYS) {
    expect(localStorage.getItem(name), name).toBeNull();
  }
  for (const name of HISTORY_KEYS) {
    expect(localStorage.getItem(name), name).toBe("value");
  }
}

describe("wipe_all_storage with saved contact keys", () => {
  it("deletes session data and keeps contact keys and vault history", async () => {
    await wipe_all_storage(keep_contacts);

    expect(await stored_entries()).toEqual([...CONTACT_ENTRIES].sort());
    expect_session_unreadable();
  });

  it("keeps contact keys saved before they were filed per account", async () => {
    await wipe_all_storage(keep_contacts);

    expect(await stored_entries()).toEqual(
      expect.arrayContaining([
        "ratchet_identity_pin_peer@example.org",
        "storage_name_key",
      ]),
    );
  });

  it("tries again after a failed delete", async () => {
    db.abort_next_write();

    await wipe_all_storage(keep_contacts);

    expect(await stored_entries()).toEqual([...CONTACT_ENTRIES].sort());
    expect_session_unreadable();
  });

  it("reports a lasting failure without deleting contact keys", async () => {
    const delete_where = vi
      .spyOn(storage, "encrypted_delete_where")
      .mockRejectedValue(new Error("write refused"));
    const clear_all = vi.spyOn(storage, "encrypted_clear_all");

    await expect(wipe_all_storage(keep_contacts)).rejects.toThrow(
      "write refused",
    );

    expect(delete_where).toHaveBeenCalledTimes(3);
    expect(clear_all).not.toHaveBeenCalled();
    expect(await stored_entries()).toEqual(
      expect.arrayContaining(CONTACT_ENTRIES),
    );
    expect_session_unreadable();
  });

  it("erases everything when nothing is kept", async () => {
    await wipe_all_storage();

    expect(await stored_entries()).toEqual([]);
    for (const name of [...HISTORY_KEYS, ...SESSION_LOCAL_KEYS]) {
      expect(localStorage.getItem(name), name).toBeNull();
    }
  });
});
