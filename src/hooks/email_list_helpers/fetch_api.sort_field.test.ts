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

import { list_mail_items } from "@/services/api/mail";
import { clear_flag_intents, note_flag_intents } from "@/services/read_intent";

const h = vi.hoisted(() => ({
  index: null as null | Record<string, unknown>,
  server_items: [] as Record<string, unknown>[],
  locked: new Set<string>(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: vi.fn(async () => ({
    data: {
      items: h.server_items,
      total: h.server_items.length,
      has_more: false,
    },
    error: null,
  })),
}));

vi.mock("@/hooks/use_search/index_cache", () => ({
  acquire_search_index: vi.fn(async () => h.index),
}));

vi.mock("./decrypt", () => ({
  decrypt_envelope: vi.fn(async () => ({
    subject: "server",
    from: { email: "s@x.test" },
  })),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
}));

vi.mock("@/utils/email_crypto", () => ({
  decrypt_body_text_with_bundle: vi.fn(async (body: string) => ({
    body,
    subject: null,
  })),
}));

vi.mock("./mapping", () => ({
  mail_to_email_safe: (
    item: {
      id: string;
      item_type: string;
      thread_message_count?: number;
      size_bytes?: number;
      thread_unread_count?: number;
    },
    envelope: { subject?: string } | null,
  ) => ({
    id: item.id,
    subject: envelope?.subject ?? "",
    item_type: item.item_type,
    thread_message_count: item.thread_message_count,
    thread_unread_count: item.thread_unread_count,
    size_bytes: item.size_bytes,
    is_trashed: false,
    is_spam: false,
    is_archived: false,
    snoozed_until: null,
  }),
}));

vi.mock("@/services/api/sender_profiles", () => ({
  resolve_sender_profiles: vi.fn(async () => undefined),
}));

vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: (items: unknown[]) => items,
  is_folder_token_locked: (token: string) => h.locked.has(token),
  request_folder_unlock: vi.fn(),
}));

const { fetch_mail_from_api } = await import("./fetch_api");

function mail(id: string, overrides: Record<string, unknown> = {}) {
  return {
    id,
    item_type: "received",
    encrypted_envelope: "",
    envelope_nonce: "",
    folder_token: "",
    is_external: false,
    created_at: "2026-12-01T00:00:00Z",
    ...overrides,
  };
}

function entry(sender: string) {
  return {
    envelope: {
      subject: "from index",
      body_text: "",
      from: { name: sender, email: "x@example.test" },
      to: [],
      cc: [],
      bcc: [],
    },
    metadata: null,
    search_body_text: "",
    meta_fp: "",
    has_body: false,
  };
}

function use_index(
  rows: [ReturnType<typeof mail>, ReturnType<typeof entry>][],
  complete = true,
) {
  h.index = {
    items: rows.map(([item]) => item),
    decrypted: new Map(rows.map(([item, e]) => [item.id, e])),
    built_at: Math.random(),
    include_body: false,
    user_email: "me@example.test",
    disk_chunk_ids: [],
    total_indexed: rows.length,
    complete,
    meta: null,
  };
}

function fetch_page(
  view: string,
  options: Record<string, unknown>,
  offset = 0,
  limit = 50,
  grouping = false,
) {
  return fetch_mail_from_api(
    view,
    new AbortController().signal,
    {} as never,
    "me@example.test",
    limit,
    undefined,
    offset,
    grouping,
    "newest_first",
    undefined,
    options,
  );
}

beforeEach(() => {
  vi.mocked(list_mail_items).mockClear();
  h.server_items = [mail("server-row")];
  h.locked.clear();
  use_index([
    [mail("c"), entry("Carla")],
    [mail("a"), entry("Ana")],
    [mail("b"), entry("Bea")],
  ]);
});

describe("fetch_mail_from_api with a sort field", () => {
  it("uses the index for a sortable view and a non-date field", async () => {
    const result = await fetch_page("inbox", {
      sort_field: "sender",
      categories_enabled: false,
    });

    expect(vi.mocked(list_mail_items)).not.toHaveBeenCalled();
    expect(result?.emails.map((e) => e.id)).toEqual(["a", "b", "c"]);
    expect(result?.total).toBe(3);
  });

  it("keeps the server path for date, snoozed, tags and locked folders", async () => {
    h.locked.add("locked");

    for (const [view, field] of [
      ["inbox", "date"],
      ["snoozed", "sender"],
      ["tag-t1", "sender"],
      ["folder-locked", "sender"],
      ["inbox", undefined],
    ] as const) {
      vi.mocked(list_mail_items).mockClear();
      await fetch_page(view, { sort_field: field });
      expect([
        view,
        field,
        vi.mocked(list_mail_items).mock.calls.length > 0,
      ]).toEqual([view, field, true]);
    }
  });

  it("keeps the server path for the inbox when categories are on", async () => {
    await fetch_page("inbox", {
      sort_field: "sender",
      categories_enabled: true,
    });

    expect(vi.mocked(list_mail_items)).toHaveBeenCalled();
  });

  it("treats an unstated categories setting as on", async () => {
    await fetch_page("inbox", { sort_field: "sender" });

    expect(vi.mocked(list_mail_items)).toHaveBeenCalled();
  });

  it("falls back to date while the index is incomplete", async () => {
    use_index([[mail("a"), entry("Ana")]], false);

    const result = await fetch_page("inbox", {
      sort_field: "sender",
      categories_enabled: false,
    });

    expect(vi.mocked(list_mail_items).mock.calls[0][0]).toMatchObject({
      order: "desc",
    });
    expect(result?.emails.map((e) => e.id)).toEqual(["server-row"]);
  });

  it("never mixes date order into a later sorted page", async () => {
    use_index([[mail("a"), entry("Ana")]], false);

    const result = await fetch_page(
      "inbox",
      { sort_field: "sender", categories_enabled: false },
      50,
    );

    expect(result).toBeNull();
    expect(vi.mocked(list_mail_items)).not.toHaveBeenCalled();
  });

  it("pages by offset and reports has_more", async () => {
    const rows: [ReturnType<typeof mail>, ReturnType<typeof entry>][] = [];

    for (let i = 0; i < 75; i++) {
      rows.push([
        mail("m" + String(i).padStart(2, "0")),
        entry("S" + String(i).padStart(2, "0")),
      ]);
    }
    use_index(rows);

    const first = await fetch_page(
      "inbox",
      { sort_field: "sender", categories_enabled: false },
      0,
      50,
    );
    const second = await fetch_page(
      "inbox",
      { sort_field: "sender", categories_enabled: false },
      50,
      50,
    );

    expect([first?.emails.length, first?.has_more]).toEqual([50, true]);
    expect([second?.emails.length, second?.has_more]).toEqual([25, false]);
    expect(second?.emails[0].id).toBe("m50");
  });

  it("advances paging past rows hidden by a pending removal", async () => {
    const rows: [ReturnType<typeof mail>, ReturnType<typeof entry>][] = [];

    for (let i = 0; i < 10; i++) {
      rows.push([
        mail("r" + String(i).padStart(2, "0")),
        entry("S" + String(i).padStart(2, "0")),
      ]);
    }
    use_index(rows);
    note_flag_intents(["r01", "r02"], { is_archived: true });

    const page = await fetch_page(
      "inbox",
      { sort_field: "sender", categories_enabled: false },
      0,
      5,
    );

    clear_flag_intents(["r01", "r02"], { is_archived: true });
    expect(page?.emails.map((e) => e.id)).toEqual(["r00", "r03", "r04"]);
    expect(page?.raw_consumed).toBe(5);
  });

  it("grouped rows carry the conversation count, unread count and summed size", async () => {
    use_index([
      [
        mail("m1", {
          thread_token: "t",
          size_bytes: 10,
          is_read: false,
          created_at: "2026-12-01T00:00:00Z",
        }),
        entry("Ana"),
      ],
      [
        mail("m2", {
          thread_token: "t",
          size_bytes: 20,
          is_read: true,
          created_at: "2026-12-02T00:00:00Z",
        }),
        entry("Ana"),
      ],
    ]);

    const result = await fetch_page(
      "inbox",
      { sort_field: "size", categories_enabled: false },
      0,
      50,
      true,
    );

    expect(result?.emails).toHaveLength(1);
    expect(result?.emails[0]).toMatchObject({
      id: "m2",
      thread_message_count: 2,
      thread_unread_count: 1,
      size_bytes: 30,
    });
  });
});
