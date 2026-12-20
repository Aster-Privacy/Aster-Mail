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
import type { MailItem } from "@/services/api/mail";

import { beforeEach, describe, expect, it, vi } from "vitest";

const locked = vi.hoisted(() => ({ tokens: new Set<string>() }));

vi.mock("@/services/locked_folders", () => ({
  is_folder_token_locked: (token: string) => locked.tokens.has(token),
}));

import {
  is_index_sortable_view,
  item_in_sortable_view,
  list_group_by_in_view,
} from "./view_membership";

function item(overrides: Partial<MailItem>): MailItem {
  return {
    id: "m",
    item_type: "received",
    encrypted_envelope: "",
    envelope_nonce: "",
    folder_token: "",
    is_external: false,
    created_at: "2026-12-01T00:00:00Z",
    ...overrides,
  } as MailItem;
}

const folder = (token: string) => ({ token, name: token, color: "" });

beforeEach(() => {
  locked.tokens.clear();
});

describe("item_in_sortable_view", () => {
  it("matches the server view filters", () => {
    const cases: [string, Partial<MailItem>, boolean][] = [
      ["inbox", {}, true],
      ["inbox", { item_type: "sent" }, false],
      ["inbox", { is_archived: true }, false],
      ["inbox", { is_trashed: true }, false],
      ["inbox", { is_spam: true }, false],
      ["sent", { item_type: "sent" }, true],
      ["sent", { item_type: "sent", is_archived: true }, true],
      ["sent", { item_type: "sent", is_trashed: true }, false],
      ["sent", {}, false],
      ["starred", { is_starred: true }, true],
      ["starred", { is_starred: true, is_trashed: true }, false],
      ["starred", {}, false],
      ["archive", { is_archived: true }, true],
      ["archive", { is_archived: true, is_spam: true }, false],
      ["archive", {}, false],
      ["trash", { is_trashed: true }, true],
      ["trash", {}, false],
      ["spam", { is_spam: true }, true],
      ["spam", {}, false],
      ["all", {}, true],
      ["all", { item_type: "sent" }, true],
      ["all", { is_trashed: true }, false],
      ["all", { is_spam: true }, false],
    ];

    for (const [view, overrides, expected] of cases) {
      expect([
        view,
        overrides,
        item_in_sortable_view(item(overrides), view),
      ]).toEqual([view, overrides, expected]);
    }
  });

  it("custom folder matches by folder token", () => {
    expect(
      item_in_sortable_view(item({ folders: [folder("f1")] }), "folder-f1"),
    ).toBe(true);
    expect(
      item_in_sortable_view(item({ labels: [folder("f1")] }), "folder-f1"),
    ).toBe(true);
    expect(
      item_in_sortable_view(item({ folders: [folder("f2")] }), "folder-f1"),
    ).toBe(false);
    expect(
      item_in_sortable_view(
        item({ folders: [folder("f1")], is_trashed: true }),
        "folder-f1",
      ),
    ).toBe(false);
  });

  it("a future-snoozed message is not in the inbox", () => {
    const later = new Date(Date.now() + 3_600_000).toISOString();
    const earlier = new Date(Date.now() - 3_600_000).toISOString();

    expect(item_in_sortable_view(item({ snoozed_until: later }), "inbox")).toBe(
      false,
    );
    expect(
      item_in_sortable_view(item({ snoozed_until: earlier }), "inbox"),
    ).toBe(true);
  });

  it("reactions never match", () => {
    expect(item_in_sortable_view(item({ is_reaction: true }), "inbox")).toBe(
      false,
    );
    expect(item_in_sortable_view(item({ is_reaction: true }), "all")).toBe(
      false,
    );
  });

  it("views that are not sortable match nothing", () => {
    expect(item_in_sortable_view(item({}), "scheduled")).toBe(false);
    expect(item_in_sortable_view(item({}), "tag-x")).toBe(false);
  });
});

describe("is_index_sortable_view", () => {
  const off = { categories_enabled: false };

  it("accepts system and custom folders", () => {
    for (const view of [
      "inbox",
      "sent",
      "starred",
      "archive",
      "trash",
      "spam",
      "all",
      "folder-f1",
    ]) {
      expect([view, is_index_sortable_view(view, off)]).toEqual([view, true]);
    }
  });

  it("locked folder is not sortable", () => {
    locked.tokens.add("f1");

    expect(is_index_sortable_view("folder-f1", off)).toBe(false);
  });

  it("inbox with categories is not sortable", () => {
    expect(is_index_sortable_view("inbox", { categories_enabled: true })).toBe(
      false,
    );
    expect(is_index_sortable_view("sent", { categories_enabled: true })).toBe(
      true,
    );
  });

  it("aliases, tags, scheduled and snoozed are not sortable", () => {
    for (const view of [
      "alias-a@x",
      "tag-t1",
      "scheduled",
      "snoozed",
      "",
      "folder-",
    ]) {
      expect([view, is_index_sortable_view(view, off)]).toEqual([view, false]);
    }
  });
});

describe("list_group_by_in_view", () => {
  const plain = { categories_enabled: false };

  it("groups by date when the list is in date order", () => {
    expect(list_group_by_in_view(undefined, "inbox", plain)).toBe("date");
    expect(list_group_by_in_view("date", "archive", plain)).toBe("date");
    expect(
      list_group_by_in_view("sender", "inbox", { categories_enabled: true }),
    ).toBe("date");
    expect(list_group_by_in_view("subject", "tag-t1", plain)).toBe("date");
  });

  it("groups by sender where the list is sorted by sender", () => {
    expect(list_group_by_in_view("sender", "inbox", plain)).toBe("sender");
    expect(list_group_by_in_view("sender", "all", plain)).toBe("sender");
    expect(list_group_by_in_view("sender", "folder-f1", plain)).toBe("sender");
  });

  it("leaves Sent and the other sorts without headers", () => {
    expect(list_group_by_in_view("sender", "sent", plain)).toBeNull();
    expect(list_group_by_in_view("subject", "inbox", plain)).toBeNull();
    expect(list_group_by_in_view("size", "inbox", plain)).toBeNull();
  });
});
