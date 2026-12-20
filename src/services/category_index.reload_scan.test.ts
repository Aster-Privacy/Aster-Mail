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
import type { CustomCategoryRule } from "@/data/category_catalog";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  create_version_change_indexed_db,
  replace_indexed_db,
} from "@/tests/fixtures/version_change_indexed_db";

const list_mail_items = vi.fn();
const current_account = vi.fn(async () => "acct1");

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: async (value: string) => value,
  secure_decrypt: async (value: string) => value,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
  on_vault_cleared: () => {},
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: () => current_account(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async () => null,
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/services/mail_categorizer", () => ({
  CLASSIFIER_VERSION: 2,
  classify: () => "primary",
  is_locked_to_primary: () => false,
  set_active_custom_categories: () => {},
  CATEGORY_TABS: ["primary"],
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: async () => ({ subject: "x" }),
}));

vi.mock("@/hooks/mail_events", () => ({
  on_mail_event: () => {},
  MAIL_EVENTS: {
    EMAIL_RECEIVED: "EMAIL_RECEIVED",
    MAIL_ITEMS_REMOVED: "MAIL_ITEMS_REMOVED",
    MAIL_ACTION: "MAIL_ACTION",
    MAIL_CHANGED: "MAIL_CHANGED",
    MAIL_ITEM_UPDATED: "MAIL_ITEM_UPDATED",
    INBOX_UNREAD_INDEXED: "INBOX_UNREAD_INDEXED",
  },
}));

const RULE = {
  id: "custom_work",
  name: "Work",
  enabled: true,
  match_domains: ["work.example"],
} as unknown as CustomCategoryRule;

function mail(id: string): unknown {
  return {
    id,
    item_type: "received",
    encrypted_envelope: "envelope",
    envelope_nonce: "nonce",
    message_ts: "2026-01-01T00:00:00.000Z",
    created_at: "2026-01-01T00:00:00.000Z",
    is_external: false,
  };
}

function full_scan_calls(): number {
  return list_mail_items.mock.calls.filter(
    (call) => (call[0] as { limit?: number }).limit === 150,
  ).length;
}

async function settle(): Promise<void> {
  for (let i = 0; i < 20; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

async function open_page(rules: CustomCategoryRule[]) {
  vi.resetModules();
  list_mail_items.mockClear();
  const index = await import("@/services/category_index");

  index.set_custom_categories(rules);
  await settle();

  return index;
}

async function build_once(rules: CustomCategoryRule[]): Promise<void> {
  const index = await open_page(rules);

  await vi.waitFor(() => expect(index.is_fully_built()).toBe(true));
  await settle();
}

describe("opening the page again with a stored index", () => {
  let restore_indexed_db: () => void = () => undefined;

  beforeEach(() => {
    current_account.mockResolvedValue("acct1");
    list_mail_items.mockReset();
    list_mail_items.mockResolvedValue({
      data: { items: [mail("m1")], has_more: false, next_cursor: null },
    });
    restore_indexed_db = replace_indexed_db(
      create_version_change_indexed_db().factory,
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    restore_indexed_db();
  });

  it("ignores a previous account lookup that resolves after the new index loads", async () => {
    const index = await open_page([]);

    await vi.waitFor(() => expect(index.is_fully_built()).toBe(true));
    let release!: (id: string) => void;

    current_account.mockReturnValueOnce(
      new Promise((resolve) => {
        release = resolve;
      }),
    );
    const pending = index.init_category_index();

    index.clear_category_index_memory();
    current_account.mockResolvedValue("acct2");
    await index.init_category_index();
    await vi.waitFor(() => expect(index.is_fully_built()).toBe(true));
    const generation = index.get_index_generation();

    release("acct1");
    await pending;
    expect(index.get_index_generation()).toBe(generation);
  });

  it("does not scan the mailbox again when the rules are unchanged", async () => {
    await build_once([]);

    const index = await open_page([]);

    expect(index.get_index_entry_count()).toBe(1);
    expect(full_scan_calls()).toBe(0);
  });

  it("scans again when the custom categories changed", async () => {
    await build_once([]);

    await open_page([RULE]);

    expect(full_scan_calls()).toBe(1);
  });

  it("scans again when the stored build is more than a day old", async () => {
    await build_once([]);
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 25 * 60 * 60 * 1000);

    await open_page([]);

    expect(full_scan_calls()).toBe(1);
  });
});
