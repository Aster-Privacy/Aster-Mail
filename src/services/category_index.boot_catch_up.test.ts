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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  create_version_change_indexed_db,
  replace_indexed_db,
} from "@/tests/fixtures/version_change_indexed_db";

const list_mail_items = vi.fn();
const sync_mail_items = vi.fn();

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: async (value: string) => value,
  secure_decrypt: async (value: string) => value,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
  on_vault_cleared: () => {},
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct1",
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
  sync_mail_items: (...args: unknown[]) => sync_mail_items(...args),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async () => null,
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/services/mail_categorizer", () => ({
  CLASSIFIER_VERSION: 2,
  classify: () => "primary",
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

const DB_NAME = "astermail_category_index";
const STORE_NAME = "indexes";
const TOKEN = "2026-01-01T00:00:00.000Z";
const TOKEN_KEY = "aster_change_sync_token_acct1";
const CHUNK = JSON.stringify([
  {
    id: "m1",
    message_ts: "2026-01-01T00:00:00.000Z",
    is_read: true,
    category: "primary",
  },
]);

interface ListArgs {
  cursor?: string;
  ids?: string[];
  include_envelope?: boolean;
}

function meta(fully_built: boolean): string {
  return JSON.stringify({
    chunked: true,
    chunk_count: 1,
    built_at_ms: 0,
    fully_built,
    classifier_version: 2,
    entry_schema: 3,
    seen_ts: {},
    build_checkpoint: fully_built
      ? null
      : { cursor: "saved_cursor", processed: 150 },
  });
}

async function seed(meta_record: string): Promise<void> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    store.put(meta_record, "acct1");
    store.put(CHUNK, "acct1:c0");
  });
  db.close();
}

function message(id: string, message_ts: string) {
  return {
    id,
    item_type: "received",
    message_ts,
    created_at: message_ts,
    encrypted_envelope: "sealed",
    envelope_nonce: "nonce",
  };
}

function page(items: unknown[], has_more: boolean) {
  return {
    data: { items, has_more, next_cursor: has_more ? "next" : null },
  };
}

function newer(count: number) {
  return Array.from({ length: count }, (_, i) =>
    message(`n${i}`, `2026-02-01T00:00:${String(59 - i).padStart(2, "0")}Z`),
  );
}

function head_calls(): ListArgs[] {
  return list_mail_items.mock.calls
    .map((call) => call[0] as ListArgs)
    .filter((args) => !args.cursor && !args.ids);
}

async function settle(): Promise<void> {
  for (let i = 0; i < 20; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

describe("a reload while the mail index is incomplete", () => {
  let restore_indexed_db: () => void = () => undefined;

  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    list_mail_items.mockReset();
    sync_mail_items.mockReset();
    sync_mail_items.mockResolvedValue({ data: null });
    restore_indexed_db = replace_indexed_db(
      create_version_change_indexed_db().factory,
    );
  });

  afterEach(() => {
    restore_indexed_db();
  });

  function older_pages_hang(head: unknown): void {
    list_mail_items.mockImplementation((args: ListArgs) =>
      args.cursor ? new Promise(() => {}) : Promise.resolve(head),
    );
  }

  it("shows new mail without waiting for older pages", async () => {
    await seed(meta(false));
    older_pages_hang(
      page([message("m2", "2026-02-01T00:00:00Z"), message("m1", TOKEN)], true),
    );
    const index = await import("@/services/category_index");

    await index.init_category_index();

    await vi.waitFor(() => expect(index.get_index_entry_count()).toBe(2));
    expect(index.is_fully_built()).toBe(false);
  });

  it("applies a routine resync while older pages are loading", async () => {
    await seed(meta(false));
    older_pages_hang(page([message("m1", TOKEN)], true));
    const index = await import("@/services/category_index");

    await index.init_category_index();
    await settle();
    older_pages_hang(
      page([message("m2", "2026-02-01T00:00:00Z"), message("m1", TOKEN)], true),
    );
    const outcome = await index.sync_recent();

    expect(outcome.ok).toBe(true);
    expect(index.get_index_entry_count()).toBe(2);
  });

  it("restarts from the newest page when more than a page arrived", async () => {
    await seed(meta(false));
    older_pages_hang(page(newer(25), true));
    const index = await import("@/services/category_index");

    await index.init_category_index();

    await vi.waitFor(() =>
      expect(
        head_calls().filter((args) => args.include_envelope !== false),
      ).toHaveLength(1),
    );
  });

  it("keeps the saved change position when a resumed build finishes", async () => {
    await seed(meta(false));
    localStorage.setItem(TOKEN_KEY, TOKEN);
    const index = await import("@/services/category_index");

    list_mail_items.mockResolvedValue(page([], false));
    sync_mail_items.mockImplementation(async (args: { since?: string }) =>
      args.since ? { data: null } : { data: { sync_token: "2026-03-01Z" } },
    );

    await index.init_category_index();
    await vi.waitFor(() => expect(index.is_fully_built()).toBe(true));
    await settle();

    expect(localStorage.getItem(TOKEN_KEY)).toBe(TOKEN);
  });

  it("keeps the change position until changed mail is indexed", async () => {
    await seed(meta(true));
    const index = await import("@/services/category_index");

    localStorage.setItem(TOKEN_KEY, TOKEN);
    list_mail_items.mockImplementation(async (args: ListArgs) =>
      args.ids ? { data: null } : page([message("m1", TOKEN)], true),
    );
    sync_mail_items.mockResolvedValue({
      data: {
        items: [{ id: "m9", item_type: "received", message_ts: TOKEN }],
        deleted_ids: [],
        has_more: false,
        sync_token: "2026-03-01T00:00:00.000Z",
      },
    });

    await index.init_category_index();
    await vi.waitFor(() => expect(sync_mail_items).toHaveBeenCalled());
    await settle();

    expect(localStorage.getItem(TOKEN_KEY)).toBe(TOKEN);
  });
});
