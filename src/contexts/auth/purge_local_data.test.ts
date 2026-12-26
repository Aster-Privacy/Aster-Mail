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
  delete_device_recovery_database,
  local_keys,
  removed_keys,
  forget_held_sync_floors,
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

  return {
    stub_module,
    delete_device_recovery_database: vi.fn(async () => undefined),
    local_keys: [] as string[],
    removed_keys: [] as string[],
    forget_held_sync_floors: vi.fn(),
  };
});

vi.mock("./session_passphrase", () => stub_module());
vi.mock("./account_memory_stores", () => stub_module());
vi.mock("@/services/api/client", () => stub_module());
vi.mock("@/services/api/auth", () => stub_module());
vi.mock("@/lib/favicon_cache_db", () => stub_module());
vi.mock("@/lib/icon_cache", () => stub_module());
vi.mock("@/services/crypto/secure_storage", () => stub_module());
vi.mock("@/services/account_manager", () => stub_module());
vi.mock("@/services/secure_storage", () => stub_module());
vi.mock("@/services/session_timeout_service", () => stub_module());
vi.mock("@/services/sync_client", () => stub_module());
vi.mock("@/hooks/use_mail_stats", () => stub_module());
vi.mock("@/hooks/use_email_list", () => stub_module());
vi.mock("@/hooks/use_drafts_list", () => stub_module());
vi.mock("@/hooks/use_scheduled_emails", () => stub_module());
vi.mock("@/services/api/recovery_email", () => stub_module());
vi.mock("@/hooks/use_search", () => stub_module());
vi.mock("@/services/search/spelling", () => stub_module());
vi.mock("@/hooks/use_protected_folder", () => stub_module());
vi.mock("@/hooks/use_attachment_previews", () => stub_module());
vi.mock("@/services/attachment_preview_cache", () => stub_module());
vi.mock("@/services/app_lock_store", () => stub_module());
vi.mock("@/services/category_index", () => stub_module());
vi.mock("@/services/crypto/memory_key_store", () => stub_module());
vi.mock("@/services/crypto/ratchet_state_store", () => stub_module());
vi.mock("@/services/crypto/ratchet_sync_floor", () => ({
  forget_held_sync_floors,
}));
vi.mock("@/services/crypto/device_recovery_store", () => ({
  delete_device_recovery_database,
}));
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
  safe_local_keys: () => [...local_keys],
  safe_local_remove: (key: string) => {
    removed_keys.push(key);
  },
}));
vi.mock("@/services/calendar/invite_answers", () => ({
  INVITE_ANSWER_PREFIX: "aster_invite_answer:",
}));
vi.mock("@/components/email/hooks/preload_cache_store", () => stub_module());
vi.mock("@/components/settings/billing/billing_cache", () => stub_module());
vi.mock(
  "@/components/settings/billing/family_section/family_cache",
  () => stub_module(),
);
vi.mock("@/services/calendar/sync_engine", () => stub_module());
vi.mock("@/services/calendar/sync_store", () => stub_module());

const imported = vi.hoisted(() => ({
  answer: true as boolean | "partial" | null,
}));

vi.mock("@/services/imported_attachment_meta", () => ({
  imported_attachments_locked: async () => imported.answer,
}));
vi.mock("@/services/account_data_conversion", () => ({
  recover_sent_mail_with_password: async () => null,
}));
vi.mock("@/services/sent_mail_reseal", () => ({
  locked_after_reseal: () => 0,
  reencrypt_all_sent_mail: async () => null,
}));
vi.mock("@/services/crypto/restore_inactive_keys", () => ({
  vault_keys_need_previous_password: async () => false,
}));
vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_storage_keys_from_history: async () => null,
}));
vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
}));

import { purge_all_local_data } from "./purge_local_data";

import {
  find_draft_replacement,
  note_draft_replaced,
} from "@/services/draft_replacements";
import { imported_attachments_need_recovery } from "@/services/locked_data";

describe("purge_all_local_data device recovery", () => {
  beforeEach(() => {
    delete_device_recovery_database.mockReset();
    delete_device_recovery_database.mockResolvedValue(undefined);
    local_keys.length = 0;
    removed_keys.length = 0;
    forget_held_sync_floors.mockReset();
  });

  it("forgets held sync floors on sign-out", async () => {
    await purge_all_local_data();

    expect(forget_held_sync_floors).toHaveBeenCalledTimes(1);
  });

  it("forgets replaced drafts on sign-out", async () => {
    note_draft_replaced("draft_1", "draft_2");

    await purge_all_local_data();

    expect(find_draft_replacement("draft_1")).toBeUndefined();
  });

  it("forgets every imported attachment check on sign-out", async () => {
    imported.answer = true;
    await imported_attachments_need_recovery("account-1");
    await imported_attachments_need_recovery("account-2");
    imported.answer = "partial";

    await purge_all_local_data();

    expect(await imported_attachments_need_recovery("account-1")).toBe(false);
    expect(await imported_attachments_need_recovery("account-2")).toBe(false);
  });

  it("forgets a pending Aster Guard rescue on sign-out", async () => {
    local_keys.push("aster_guard_rescue", "aster_theme");

    await purge_all_local_data();

    expect(removed_keys).toContain("aster_guard_rescue");
    expect(removed_keys).not.toContain("aster_theme");
  });

  it("removes cross-app sign-in records on sign-out", async () => {
    const records = [
      "aster:sibling_auto_sign_in_paused",
      "aster:session_handoff_grant:abc",
      "aster:session_handoff_issued:user-1",
      "aster:session_handoff_approved:https://calendar.astermail.org:user-1",
    ];

    local_keys.push(...records, "aster_theme");

    await purge_all_local_data();

    expect(removed_keys).toEqual(expect.arrayContaining(records));
    expect(removed_keys).not.toContain("aster_theme");
  });

  it("deletes the device recovery database by default", async () => {
    await expect(purge_all_local_data()).resolves.toBe(true);
    expect(delete_device_recovery_database).toHaveBeenCalledTimes(1);
  });

  it("keeps device recovery when the caller asks for it", async () => {
    await expect(
      purge_all_local_data({ keep_device_recovery: true }),
    ).resolves.toBe(true);
    expect(delete_device_recovery_database).not.toHaveBeenCalled();
  });

  it("reports failure when the database cannot be deleted", async () => {
    delete_device_recovery_database.mockRejectedValueOnce(new Error("locked"));

    await expect(purge_all_local_data()).resolves.toBe(false);
  });
});

describe("account setting after a full sign-out", () => {
  it("forgets every value and ends a running hold", async () => {
    const { is_lockdown_held, lockdown_values, start_lockdown_hold } =
      await import("@/services/lockdown_pending");

    lockdown_values.set("user-1", false);
    start_lockdown_hold("user-2");
    await purge_all_local_data();

    expect(lockdown_values.size).toBe(0);
    expect(is_lockdown_held()).toBe(false);
  });
});
