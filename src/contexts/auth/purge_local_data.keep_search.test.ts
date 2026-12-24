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

const {
  stub_module,
  with_stub,
  wipe_all_storage,
  clear_search_index,
  delete_device_recovery_database,
} = vi.hoisted(() => {
  const skip = (key: string | symbol) =>
    typeof key === "symbol" || key === "then";
  const callable = (): unknown =>
    new Proxy(() => undefined, {
      get: (_target, key) => (skip(key) ? undefined : callable()),
      apply: () => Promise.resolve(undefined),
    });
  const stub_module = () =>
    new Proxy(
      {},
      {
        get: (_target, key) => (skip(key) ? undefined : callable()),
        has: () => true,
      },
    );

  const with_stub = (known: Record<string, unknown>) =>
    new Proxy(known, {
      get: (target, key) => {
        if (typeof key === "string" && key in target) return target[key];

        return skip(key) ? undefined : callable();
      },
      has: () => true,
    });

  return {
    stub_module,
    with_stub,
    wipe_all_storage: vi.fn(
      async (_options?: {
        keep_encrypted_entry?: (key: string) => boolean;
        keep_vault_history?: boolean | ((key: string) => boolean);
      }) => undefined,
    ),
    clear_search_index: vi.fn(async (_scope?: string) => undefined),
    delete_device_recovery_database: vi.fn(async () => undefined),
  };
});

vi.mock("./session_passphrase", () => stub_module());
vi.mock("./account_memory_stores", () => stub_module());
vi.mock("@/services/api/client", () => stub_module());
vi.mock("@/services/api/auth", () => stub_module());
vi.mock("@/lib/favicon_cache_db", () => stub_module());
vi.mock("@/lib/icon_cache", () => stub_module());
vi.mock("@/services/crypto/secure_storage", () =>
  with_stub({ wipe_all_storage }),
);
vi.mock("@/services/account_manager", () =>
  with_stub({ get_current_account_id: async () => "account-1" }),
);
vi.mock("@/services/search_index_store", () => ({
  snapshot_belongs_to: (key: string, account_id: string) =>
    key === `search_index_${account_id}` ||
    key.startsWith(`search_index_${account_id}_`),
}));
vi.mock("@/services/secure_storage", () => stub_module());
vi.mock("@/services/session_timeout_service", () => stub_module());
vi.mock("@/services/sync_client", () => stub_module());
vi.mock("@/hooks/use_mail_stats", () => stub_module());
vi.mock("@/hooks/use_email_list", () => stub_module());
vi.mock("@/hooks/use_drafts_list", () => stub_module());
vi.mock("@/hooks/use_scheduled_emails", () => stub_module());
vi.mock("@/services/api/recovery_email", () => stub_module());
vi.mock("@/hooks/use_search", () => with_stub({ clear_search_index }));
vi.mock("@/services/search/spelling", () => stub_module());
vi.mock("@/hooks/use_protected_folder", () => stub_module());
vi.mock("@/hooks/use_attachment_previews", () => stub_module());
vi.mock("@/services/attachment_preview_cache", () => stub_module());
vi.mock("@/services/app_lock_store", () => stub_module());
vi.mock("@/services/category_index", () => stub_module());
vi.mock("@/services/crypto/memory_key_store", () => stub_module());
vi.mock("@/services/crypto/ratchet_state_store", () => stub_module());
vi.mock("@/services/crypto/device_recovery_store", () =>
  with_stub({ delete_device_recovery_database }),
);
vi.mock("@/services/crypto/inbound_attachment_keys", () => stub_module());
vi.mock("@/services/crypto/attachment_crypto", () => stub_module());
vi.mock("@/services/crypto/ratchet_plaintext_cache", () => stub_module());
vi.mock("@/services/crypto/message_escrow", () => stub_module());
vi.mock("@/services/translation/translation_cache", () => stub_module());
vi.mock("@/services/translation/language_detect", () => stub_module());
vi.mock("@/services/translation/engine_registry", () => stub_module());
vi.mock("@/stores/special_offer_status", () => stub_module());
vi.mock("@/stores/external_account_health_store", () => stub_module());
vi.mock("@/lib/ignore_error", () => stub_module());
vi.mock("@/lib/safe_storage", () => ({
  safe_local_get: () => null,
  safe_local_set: () => true,
  safe_local_keys: () => [],
  safe_local_remove: () => undefined,
}));
vi.mock("@/services/calendar/invite_answers", () => ({
  INVITE_ANSWER_PREFIX: "aster_invite_answer:",
}));
vi.mock("@/components/email/hooks/preload_cache_store", () => stub_module());
vi.mock("@/components/settings/billing/billing_cache", () => stub_module());
vi.mock("@/components/settings/billing/family_section/family_cache", () =>
  stub_module(),
);
vi.mock("@/services/calendar/sync_engine", () => stub_module());
vi.mock("@/services/calendar/sync_store", () => stub_module());

import { purge_all_local_data } from "./purge_local_data";

import { VAULT_HISTORY_KEY_PREFIXES } from "@/services/crypto/vault_generation";
import { read_pending_contact_cleanup } from "@/services/crypto/pending_contact_cleanup";

const STORED_KEYS = [
  "search_index_account-1",
  "search_index_account-1_chunk_0",
  "search_index_account-1_grams_2",
  "search_index_account-10",
  "search_index_account-2_chunk_0",
  "vault_data",
  "mail_cache_account-1",
];

const ACCOUNT = "11111111-2222-4333-8444-555555555555";
const OTHER_ACCOUNT = "66666666-7777-4888-8999-aaaaaaaaaaaa";

const CONTACT_KEYS = [
  `ratchet_identity_pin_${ACCOUNT}_h2_a`,
  `storage_name_key_${ACCOUNT}`,
];

function keeps_history_of(account: string): boolean[] {
  const keep = wipe_all_storage.mock.calls[0]?.[0]?.keep_vault_history;

  return VAULT_HISTORY_KEY_PREFIXES.map((prefix) =>
    typeof keep === "function" ? keep(`${prefix}${account}`) : keep === true,
  );
}

function kept_keys(): string[] {
  const options = wipe_all_storage.mock.calls[0]?.[0];
  const keep = options?.keep_encrypted_entry;

  if (!keep) return [];

  return [...STORED_KEYS, ...CONTACT_KEYS].filter((key) => keep(key));
}

describe("purge_all_local_data search snapshots", () => {
  beforeEach(() => {
    wipe_all_storage.mockClear();
    clear_search_index.mockClear();
    delete_device_recovery_database.mockClear();
    localStorage.clear();
  });

  it("keeps the signed-in account's search snapshots when asked", async () => {
    await purge_all_local_data({
      keep_device_recovery: true,
      keep_search_snapshots: true,
    });

    expect(wipe_all_storage).toHaveBeenCalledTimes(1);
    expect(kept_keys()).toEqual([
      "search_index_account-1",
      "search_index_account-1_chunk_0",
      "search_index_account-1_grams_2",
      ...CONTACT_KEYS,
    ]);
    expect(clear_search_index).toHaveBeenCalledWith("keep");
    expect(clear_search_index).not.toHaveBeenCalledWith("all");
  });

  it("runs the later sign-out steps when a local cache cannot be cleared", async () => {
    clear_search_index.mockImplementationOnce(() => {
      throw new Error("blocked");
    });

    await expect(purge_all_local_data()).resolves.toBe(false);
    expect(delete_device_recovery_database).toHaveBeenCalledTimes(1);
  });

  it("keeps only contact keys when a session ends by itself", async () => {
    await purge_all_local_data({ keep_device_recovery: true });

    expect(wipe_all_storage).toHaveBeenCalledTimes(1);
    expect(kept_keys()).toEqual(CONTACT_KEYS);
    expect(keeps_history_of(ACCOUNT).every(Boolean)).toBe(true);
    expect(clear_search_index).toHaveBeenCalledWith("all");
  });

  it("wipes everything when the user signs out", async () => {
    await purge_all_local_data({
      erase_contact_keys: true,
      erase_account_ids: [ACCOUNT],
    });

    expect(wipe_all_storage).toHaveBeenCalledTimes(1);
    expect(kept_keys()).toEqual([]);
    expect(keeps_history_of(ACCOUNT).some(Boolean)).toBe(false);
    expect(keeps_history_of(OTHER_ACCOUNT).every(Boolean)).toBe(true);
  });

  it("keeps search snapshots without contact keys when asked for both", async () => {
    await purge_all_local_data({
      erase_contact_keys: true,
      erase_account_ids: [ACCOUNT],
      keep_search_snapshots: true,
    });

    expect(kept_keys()).toEqual([
      "search_index_account-1",
      "search_index_account-1_chunk_0",
      "search_index_account-1_grams_2",
    ]);
    expect(keeps_history_of(ACCOUNT).some(Boolean)).toBe(false);
  });

  it("erases every account on the device when the user signs out of all of them", async () => {
    await purge_all_local_data({ erase_contact_keys: true });

    expect(wipe_all_storage).toHaveBeenCalledTimes(1);
    expect(kept_keys()).toEqual([]);
    expect(
      wipe_all_storage.mock.calls[0]?.[0]?.keep_encrypted_entry?.(
        `storage_name_key_${OTHER_ACCOUNT}`,
      ),
    ).toBe(false);
    for (const account of [ACCOUNT, OTHER_ACCOUNT]) {
      expect(keeps_history_of(account).some(Boolean)).toBe(false);
    }
  });

  it("leaves a cleanup for every stored account when the wipe fails", async () => {
    localStorage.setItem(
      `astermail_kept_contact_keys_${OTHER_ACCOUNT}`,
      "someone@example.org",
    );
    localStorage.setItem(`astermail_vault_lineage_${ACCOUNT}`, "[]");
    wipe_all_storage.mockRejectedValueOnce(new Error("write refused"));

    expect(await purge_all_local_data({ erase_contact_keys: true })).toBe(
      false,
    );
    expect(read_pending_contact_cleanup()).toEqual({
      [ACCOUNT]: true,
      [OTHER_ACCOUNT]: true,
    });
  });
});
