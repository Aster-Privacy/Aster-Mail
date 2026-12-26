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

import { describe, it, expect, vi, beforeEach } from "vitest";

const hoisted = vi.hoisted(() => ({
  calls: [] as string[],
  snapshot_scopes: [] as unknown[],
  undo_scopes: [] as unknown[],
  deleted_accounts: [] as string[],
  delete_options: [] as unknown[],
  image_scopes: [] as unknown[],
  delete_fails: false,
}));

vi.mock("@/lib/remote_image_cache", () => ({
  clear_remote_image_cache: async (account_id?: string | null) => {
    hoisted.calls.push("clear_remote_image_cache");
    hoisted.image_scopes.push(account_id ?? null);
  },
}));

vi.mock("@/services/draft_options_record", () => ({
  clear_remembered_draft_options: () => {
    hoisted.calls.push("clear_remembered_draft_options");
  },
}));

vi.mock("@/lib/icon_cache", () => ({
  clear_icon_cache: () => {
    hoisted.calls.push("clear_icon_cache");
  },
}));

vi.mock("@/services/notification_service", () => ({
  clear_desktop_notifications: async () => {
    hoisted.calls.push("clear_desktop_notifications");
  },
}));

vi.mock("@/lib/favicon_cache_db", () => ({
  purge_favicon_cache: async () => {
    hoisted.calls.push("purge_favicon_cache");
  },
}));

vi.mock("@/services/crypto/storage_key_names", () => ({
  delete_account_storage: async (account_id: string, options?: unknown) => {
    hoisted.deleted_accounts.push(account_id);
    hoisted.delete_options.push(options);

    if (hoisted.delete_fails) throw new Error("blocked");

    return 0;
  },
}));

vi.mock("./auth_helpers", () => ({
  clear_account_scoped_caches: async (
    snapshots: unknown,
    signed_out_account_id?: string,
  ) => {
    hoisted.calls.push("clear_account_scoped_caches");
    hoisted.snapshot_scopes.push(snapshots);
    hoisted.undo_scopes.push(signed_out_account_id ?? null);
  },
}));

vi.mock("@/hooks/use_protected_folder", () => ({
  lock_all_folders: () => {
    hoisted.calls.push("lock_all_folders");
    throw new Error("storage unavailable");
  },
}));

vi.mock("@/services/crypto/message_escrow", () => ({
  clear_escrow_miss_cache: () => {
    hoisted.calls.push("clear_escrow_miss_cache");
  },
}));

vi.mock("@/services/translation/translation_cache", () => ({
  clear_translation_cache: () => {
    hoisted.calls.push("clear_translation_cache");
  },
}));

vi.mock("@/services/translation/language_detect", () => ({
  clear_detection_cache: () => {
    hoisted.calls.push("clear_detection_cache");
  },
}));

vi.mock("@/services/translation/engine_registry", () => ({
  release_engines: () => {
    hoisted.calls.push("release_engines");
  },
}));

vi.mock("@/components/settings/billing/billing_cache", () => ({
  clear_billing_cache: () => {
    hoisted.calls.push("clear_billing_cache");
  },
}));

vi.mock("@/components/settings/billing/family_section/family_cache", () => ({
  clear_family_cache: () => {
    hoisted.calls.push("clear_family_cache");
  },
}));

vi.mock("@/stores/screener_store", () => ({
  reset_screener_store: () => {
    hoisted.calls.push("reset_screener_store");
  },
}));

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

import { clear_signed_out_account_caches } from "./signed_out_account_caches";

import { imported_attachments_need_recovery } from "@/services/locked_data";

describe("signing out one account clears its decrypted caches", () => {
  beforeEach(() => {
    hoisted.calls.length = 0;
    hoisted.snapshot_scopes.length = 0;
    hoisted.undo_scopes.length = 0;
    hoisted.deleted_accounts.length = 0;
    hoisted.delete_options.length = 0;
    hoisted.image_scopes.length = 0;
    hoisted.delete_fails = false;
  });

  it("clears every cache a full sign-out clears", async () => {
    await clear_signed_out_account_caches();

    expect([...hoisted.calls].sort()).toEqual([
      "clear_account_scoped_caches",
      "clear_billing_cache",
      "clear_desktop_notifications",
      "clear_detection_cache",
      "clear_escrow_miss_cache",
      "clear_family_cache",
      "clear_icon_cache",
      "clear_remembered_draft_options",
      "clear_remote_image_cache",
      "clear_translation_cache",
      "lock_all_folders",
      "purge_favicon_cache",
      "release_engines",
      "reset_screener_store",
    ]);
  });

  it("forgets the imported attachment check of the account that signed out", async () => {
    imported.answer = true;
    await imported_attachments_need_recovery("acct-2");
    await imported_attachments_need_recovery("acct-3");
    imported.answer = "partial";

    await clear_signed_out_account_caches("acct-2");

    expect(await imported_attachments_need_recovery("acct-2")).toBe(false);
    expect(await imported_attachments_need_recovery("acct-3")).toBe(true);
  });

  it("deletes the key store entries of the account that signed out", async () => {
    await clear_signed_out_account_caches("acct-2");
    await clear_signed_out_account_caches();

    expect(hoisted.deleted_accounts).toEqual(["acct-2"]);
  });

  it("erases contact keys only when asked", async () => {
    await clear_signed_out_account_caches("acct-2");
    await clear_signed_out_account_caches("acct-2", {
      erase_contact_keys: true,
    });

    expect(hoisted.delete_options).toEqual([
      { erase_contact_keys: undefined },
      { erase_contact_keys: true },
    ]);
  });

  it("keeps clearing when one cache throws", async () => {
    await expect(clear_signed_out_account_caches()).resolves.toBe(true);

    expect(hoisted.calls[0]).toBe("lock_all_folders");
    expect(hoisted.calls).toContain("clear_account_scoped_caches");
  });

  it("reports when the account's stored data could not be deleted", async () => {
    hoisted.delete_fails = true;

    await expect(clear_signed_out_account_caches("acct-2")).resolves.toBe(
      false,
    );
    expect(hoisted.calls).toContain("clear_account_scoped_caches");
  });

  it("removes the saved lists of the account that signed out", async () => {
    await clear_signed_out_account_caches("acct-2");
    await clear_signed_out_account_caches();
    await clear_signed_out_account_caches(null);

    expect(hoisted.snapshot_scopes).toEqual([
      { account_id: "acct-2" },
      "current_account",
      "current_account",
    ]);
  });

  it("limits the undo send cleanup to the account that signed out", async () => {
    await clear_signed_out_account_caches("acct-2");
    await clear_signed_out_account_caches("acct-3", {
      keep_search_snapshots: true,
    });
    await clear_signed_out_account_caches();

    expect(hoisted.undo_scopes).toEqual(["acct-2", "acct-3", null]);
  });

  it("keeps the saved search lists when the device stays paired", async () => {
    await clear_signed_out_account_caches("acct-2", {
      keep_search_snapshots: true,
    });

    expect(hoisted.snapshot_scopes).toEqual(["none"]);
    expect(hoisted.deleted_accounts).toEqual(["acct-2"]);
  });

  it("removes the saved images of the account that signed out", async () => {
    await clear_signed_out_account_caches("acct-2");
    await clear_signed_out_account_caches();

    expect(hoisted.image_scopes).toEqual(["acct-2", null]);
  });

  it("removes the cross-app sign-in records of that account only", async () => {
    const audience = "https://calendar.astermail.org";
    const grant = (user_id: string) =>
      JSON.stringify({
        user_id,
        audience,
        expires_at: Date.now() + 60_000,
        state: "approved",
      });

    localStorage.clear();
    localStorage.setItem("aster:session_handoff_grant:mine", grant("11111111-1111-4111-8111-111111111112"));
    localStorage.setItem("aster:session_handoff_grant:other", grant("11111111-1111-4111-8111-111111111113"));
    localStorage.setItem("aster:session_handoff_issued:11111111-1111-4111-8111-111111111112", "[]");
    localStorage.setItem("aster:session_handoff_issued:11111111-1111-4111-8111-111111111113", "[]");
    localStorage.setItem(
      `aster:session_handoff_approved:${audience}:11111111-1111-4111-8111-111111111112`,
      "1",
    );
    localStorage.setItem(
      `aster:session_handoff_approved:${audience}:11111111-1111-4111-8111-111111111113`,
      "1",
    );

    await clear_signed_out_account_caches("11111111-1111-4111-8111-111111111112");

    expect(Object.keys(localStorage).sort()).toEqual([
      `aster:session_handoff_approved:${audience}:11111111-1111-4111-8111-111111111113`,
      "aster:session_handoff_grant:other",
      "aster:session_handoff_issued:11111111-1111-4111-8111-111111111113",
    ]);
    localStorage.clear();
  });
});

describe("account setting after signing out one account", () => {
  it("forgets the value of that account and keeps the others", async () => {
    const { lockdown_values } = await import("@/services/lockdown_pending");

    localStorage.setItem("aster:lockdown:acct-2", "1");
    localStorage.setItem("aster:lockdown:acct-3", "0");
    lockdown_values.set("acct-2", true);
    lockdown_values.set("acct-3", false);

    await clear_signed_out_account_caches("acct-2");

    expect(localStorage.getItem("aster:lockdown:acct-2")).toBeNull();
    expect(localStorage.getItem("aster:lockdown:acct-3")).toBe("0");
    expect([...lockdown_values.keys()]).toEqual(["acct-3"]);

    lockdown_values.clear();
    localStorage.clear();
  });

  it("keeps waiting while the page of that account is still shown", async () => {
    const pending = await import("@/services/lockdown_pending");
    const held_changes: boolean[] = [];

    localStorage.setItem("aster:lockdown:acct-2", "1");
    localStorage.setItem("aster:lockdown:acct-3", "0");
    pending.lockdown_values.set("acct-2", true);
    pending.note_signed_in_account("acct-2");

    const stop = pending.subscribe_lockdown_hold(() =>
      held_changes.push(pending.is_lockdown_held()),
    );

    try {
      await clear_signed_out_account_caches("acct-3");
      expect(pending.is_lockdown_held()).toBe(false);

      await clear_signed_out_account_caches("acct-2");
      expect(pending.is_lockdown_held()).toBe(true);
      expect(held_changes).toEqual([true]);
      expect(pending.lockdown_values.has("acct-2")).toBe(false);
      expect(localStorage.getItem("aster:lockdown:acct-2")).toBeNull();
    } finally {
      stop();
      pending.note_signed_in_account(null);
      pending.forget_lockdown_values();
      localStorage.clear();
    }
  });
});
