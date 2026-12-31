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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: async (s: string) => s,
  secure_decrypt: async (s: string) => s,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
  on_vault_cleared: () => {},
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct1",
}));

const list_mail_items = vi.fn();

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

import {
  init_category_index,
  build_index,
  upsert_entries,
  get_counts,
  get_index_entries,
  get_category_total,
  has_unknown_file_flags,
  clear_category_index,
} from "@/services/category_index";

const FUTURE = "2999-01-01T00:00:00.000Z";
const PAST = "2000-01-01T00:00:00.000Z";

function mail_item(id: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    item_type: "received",
    thread_token: undefined,
    message_ts: "2026-06-01T00:00:00.000Z",
    created_at: "2026-06-01T00:00:00.000Z",
    is_read: false,
    has_attachments: false,
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    ...extra,
  };
}

function page(items: unknown[]) {
  return { data: { items, has_more: false, next_cursor: null } };
}

function legacy_entry(id: string, snoozed_until: string) {
  return {
    id,
    message_ts: "2026-01-01T00:00:00.000Z",
    is_read: true,
    category: "primary" as const,
    snoozed_until,
  };
}

function serve_woken_item() {
  list_mail_items.mockImplementation(async (params: { ids?: string[] }) =>
    params.ids
      ? page([
          mail_item("s1", {
            message_ts: "2026-01-01T00:00:00.000Z",
            created_at: "2026-01-01T00:00:00.000Z",
            has_attachments: true,
          }),
        ])
      : page([mail_item("m1")]),
  );
}

describe("attachment flags on older index entries", () => {
  beforeEach(async () => {
    list_mail_items.mockReset();
    await clear_category_index();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("stays unknown until a full pass ends, then settles with a snoozed entry left unflagged", async () => {
    let answer: (value: unknown) => void = () => {};

    list_mail_items.mockImplementation(
      () =>
        new Promise((resolve) => {
          answer = resolve;
        }),
    );

    const build = build_index();

    await vi.waitFor(() => expect(list_mail_items).toHaveBeenCalled());
    upsert_entries([legacy_entry("s1", FUTURE)]);

    expect(has_unknown_file_flags()).toBe(true);

    answer(page([mail_item("m1")]));
    await build;

    expect(get_index_entries(["s1"])).toHaveLength(1);
    expect(has_unknown_file_flags()).toBe(false);
  });

  it("flags a snoozed entry when its wake time passes", async () => {
    serve_woken_item();
    await build_index();
    vi.useFakeTimers();
    upsert_entries([
      legacy_entry("s1", new Date(Date.now() + 60_000).toISOString()),
    ]);
    get_counts();

    await vi.advanceTimersByTimeAsync(62_000);

    expect(get_category_total("primary", "attachments")).toBe(1);
  });

  it("flags a snoozed entry that woke while the index was not running", async () => {
    serve_woken_item();
    await build_index();
    upsert_entries([legacy_entry("s1", PAST)]);
    const serve = list_mail_items.getMockImplementation()!;

    list_mail_items.mockImplementation(async (params: { ids?: string[] }) =>
      params.ids
        ? serve(params)
        : {
            data: {
              items: [mail_item("m1")],
              has_more: true,
              next_cursor: "older",
            },
          },
    );

    await init_category_index();

    await vi.waitFor(() =>
      expect(get_category_total("primary", "attachments")).toBe(1),
    );
  });
});
