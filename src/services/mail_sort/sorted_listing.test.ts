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
import type { CachedIndex, DecryptedIndexEntry } from "@/hooks/use_search";

import { beforeEach, describe, expect, it, vi } from "vitest";

const disk = vi.hoisted(() => ({
  chunks: new Map<number, { items: unknown[]; entries: unknown[] }>(),
  reads: [] as number[],
  locked: new Set<string>(),
}));

vi.mock("@/services/search_index_store", async (import_original) => ({
  ...(await import_original<object>()),
  open_snapshot_reader: async () => ({
    meta: {},
    read: async (id: number) => {
      disk.reads.push(id);

      return disk.chunks.get(id) ?? null;
    },
  }),
}));

vi.mock("@/services/locked_folders", () => ({
  is_folder_token_locked: (token: string) => disk.locked.has(token),
  filter_locked_mail_items: <T extends { folders?: { token: string }[] }>(
    items: T[],
  ) =>
    items.filter(
      (i) => !(i.folders ?? []).some((f) => disk.locked.has(f.token)),
    ),
}));

import {
  build_sorted_listing,
  listing_matches,
  read_listing_rows,
} from "./sorted_listing";

function mail(id: string, overrides: Partial<MailItem> = {}): MailItem {
  return {
    id,
    item_type: "received",
    encrypted_envelope: "",
    envelope_nonce: "",
    folder_token: "",
    is_external: false,
    created_at: "2026-12-01T00:00:00Z",
    ...overrides,
  } as MailItem;
}

function entry(
  id: string,
  sender: string,
  subject = "",
): DecryptedIndexEntry & { id: string } {
  return {
    id,
    envelope: {
      subject,
      body_text: "",
      from: { name: sender, email: sender.toLowerCase() + "@example.test" },
      to: [],
      cc: [],
      bcc: [],
    },
    metadata: null,
    search_body_text: "",
    meta_fp: "",
    has_body: false,
  } as unknown as DecryptedIndexEntry & { id: string };
}

function index_of(
  hot: [MailItem, DecryptedIndexEntry][],
  disk_chunk_ids: number[] = [],
  overrides: Partial<CachedIndex> = {},
): CachedIndex {
  return {
    items: hot.map(([item]) => item),
    decrypted: new Map(hot.map(([item, e]) => [item.id, e])),
    built_at: 1,
    include_body: false,
    user_email: "me@example.test",
    disk_chunk_ids,
    total_indexed: 0,
    complete: true,
    meta: null,
    ...overrides,
  } as CachedIndex;
}

function put_chunk(
  id: number,
  rows: [MailItem, DecryptedIndexEntry & { id: string }][],
) {
  disk.chunks.set(id, {
    items: rows.map(([i]) => i),
    entries: rows.map(([, e]) => e),
  });
}

const never = () => false;

beforeEach(() => {
  disk.chunks.clear();
  disk.reads = [];
  disk.locked.clear();
});

describe("build_sorted_listing", () => {
  it("sorts hot and disk items together by sender", async () => {
    put_chunk(7, [
      [mail("b"), entry("b", "Bea")],
      [mail("d"), entry("d", "Duarte")],
    ]);
    const index = index_of(
      [
        [mail("c"), entry("c", "Carla")],
        [mail("a"), entry("a", "Ana")],
      ],
      [7],
    );

    const listing = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(listing?.groups.map((g) => g.record.id)).toEqual([
      "a",
      "b",
      "c",
      "d",
    ]);
    expect(listing?.groups.find((g) => g.record.id === "b")?.record.chunk).toBe(
      7,
    );
    expect(listing?.groups.find((g) => g.record.id === "a")?.record.chunk).toBe(
      "hot",
    );
  });

  it("groups conversations when grouped", async () => {
    const index = index_of([
      [
        mail("m1", {
          thread_token: "t",
          created_at: "2026-12-01T00:00:00Z",
          size_bytes: 10,
        }),
        entry("m1", "Zé"),
      ],
      [
        mail("m2", {
          thread_token: "t",
          created_at: "2026-12-02T00:00:00Z",
          size_bytes: 20,
        }),
        entry("m2", "Ana"),
      ],
      [mail("m3", { size_bytes: 25 }), entry("m3", "Bea")],
    ]);

    const listing = await build_sorted_listing(
      index,
      "inbox",
      "size",
      "newest_first",
      true,
      never,
    );

    expect(listing?.groups.map((g) => [g.record.id, g.count, g.size])).toEqual([
      ["m2", 2, 30],
      ["m3", 1, 25],
    ]);
  });

  it("skips items whose flags no longer match the view", async () => {
    const index = index_of([
      [mail("kept"), entry("kept", "Ana")],
      [mail("gone", { is_trashed: true }), entry("gone", "Bea")],
    ]);

    const listing = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(listing?.groups.map((g) => g.record.id)).toEqual(["kept"]);
  });

  it("skips locked-folder items", async () => {
    disk.locked.add("secret");
    const index = index_of([
      [
        mail("open", { folders: [{ token: "f", name: "f", color: "" }] }),
        entry("open", "Ana"),
      ],
      [
        mail("hidden", {
          folders: [{ token: "secret", name: "s", color: "" }],
        }),
        entry("hidden", "Bea"),
      ],
    ]);

    const listing = await build_sorted_listing(
      index,
      "all",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(listing?.groups.map((g) => g.record.id)).toEqual(["open"]);
  });

  it("skips expired messages", async () => {
    const index = index_of([
      [
        mail("old", { expires_at: "2000-01-01T00:00:00Z" }),
        entry("old", "Ana"),
      ],
      [mail("live"), entry("live", "Bea")],
    ]);

    const listing = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(listing?.groups.map((g) => g.record.id)).toEqual(["live"]);
  });

  it("keeps only compact records and yields", async () => {
    const rows: [MailItem, DecryptedIndexEntry][] = [];

    for (let i = 0; i < 20_000; i++) {
      rows.push([mail("m" + i), entry("m" + i, "Sender " + (i % 97))]);
    }

    const yields = vi.fn(async () => {});
    const listing = await build_sorted_listing(
      index_of(rows),
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
      { yield_to_main: yields, yield_every_ms: 0 },
    );

    expect(listing?.groups).toHaveLength(20_000);
    expect(Object.keys(listing!.groups[0].record).sort()).toEqual([
      "chunk",
      "id",
      "pinned",
      "size",
      "text",
      "thread_token",
      "time",
      "unread",
    ]);
    expect(yields.mock.calls.length).toBeGreaterThan(1);
  });

  it("stops and returns null when aborted", async () => {
    const index = index_of([[mail("a"), entry("a", "Ana")]], [7]);

    put_chunk(7, [[mail("b"), entry("b", "Bea")]]);

    expect(
      await build_sorted_listing(
        index,
        "inbox",
        "sender",
        "newest_first",
        false,
        () => true,
      ),
    ).toBeNull();
  });
});

describe("listing_matches", () => {
  it("drops a listing built for another user or generation", async () => {
    const index = index_of([[mail("a"), entry("a", "Ana")]]);
    const listing = (await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    ))!;

    expect(listing_matches(listing, index)).toBe(true);
    expect(listing_matches(listing, { ...index, built_at: 2 })).toBe(false);
    expect(
      listing_matches(listing, { ...index, user_email: "other@example.test" }),
    ).toBe(false);
  });
});

describe("read_listing_rows", () => {
  it("read_listing_rows reads only the chunks for the slice", async () => {
    put_chunk(7, [[mail("z"), entry("z", "Zé")]]);
    const index = index_of(
      [
        [mail("a"), entry("a", "Ana")],
        [mail("b"), entry("b", "Bea")],
      ],
      [7],
    );
    const listing = (await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    ))!;

    disk.reads = [];
    const first = await read_listing_rows(index, listing, 0, 2);

    expect(first.map((r) => r.item.id)).toEqual(["a", "b"]);
    expect(disk.reads).toEqual([]);

    const rest = await read_listing_rows(index, listing, 2, 2);

    expect(rest.map((r) => r.item.id)).toEqual(["z"]);
    expect(rest[0].entry.envelope?.from.name).toBe("Zé");
    expect(disk.reads).toEqual([7]);
  });
});

describe("session flag changes", () => {
  it("drops a message trashed this session from the listing", async () => {
    const { record_flag_patch, clear_session_patches } =
      await import("./session_flags");
    const { forget_sorted_listing } = await import("./sorted_listing");

    clear_session_patches();
    put_chunk(7, [[mail("old"), entry("old", "Ana")]]);
    const index = index_of([[mail("new"), entry("new", "Bea")]], [7]);

    const before = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(before?.groups.map((g) => g.record.id)).toEqual(["old", "new"]);

    record_flag_patch("old", { is_trashed: true });
    forget_sorted_listing();

    const after = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(after?.groups.map((g) => g.record.id)).toEqual(["new"]);
    clear_session_patches();
  });
});

describe("listing freshness", () => {
  const ids = (listing: { groups: { record: { id: string } }[] } | null) =>
    listing?.groups.map((g) => g.record.id);

  beforeEach(async () => {
    const { clear_session_patches } = await import("./session_flags");

    clear_session_patches();
  });

  it("drops a starred message unstarred while no sorted view was open", async () => {
    const { MAIL_EVENTS } = await import("@/hooks/mail_events");
    const index = index_of([
      [mail("s1", { is_starred: true }), entry("s1", "Ana")],
      [mail("s2", { is_starred: true }), entry("s2", "Bea")],
    ]);

    expect(
      ids(
        await build_sorted_listing(
          index,
          "starred",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).toEqual(["s1", "s2"]);

    window.dispatchEvent(
      new CustomEvent(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        detail: { id: "s1", is_starred: false },
      }),
    );

    expect(
      ids(
        await build_sorted_listing(
          index,
          "starred",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).toEqual(["s2"]);
  });

  it("does not keep a build that finished after the listing was forgotten", async () => {
    const { forget_sorted_listing } = await import("./sorted_listing");
    const index = index_of([
      [mail("x1"), entry("x1", "Ana")],
      [mail("x2"), entry("x2", "Bea")],
    ]);
    let forgot = false;
    const first = await build_sorted_listing(
      index,
      "archive",
      "sender",
      "newest_first",
      false,
      never,
      {
        yield_every_ms: 0,
        yield_to_main: async () => {
          if (!forgot) {
            forgot = true;
            forget_sorted_listing();
          }
        },
      },
    );
    const second = await build_sorted_listing(
      index,
      "archive",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(second).not.toBe(first);
  });

  it("keeps the listings of several folders at once", async () => {
    const index = index_of([
      [mail("i1"), entry("i1", "Ana")],
      [mail("t1", { is_trashed: true }), entry("t1", "Bea")],
    ]);
    const inbox = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );

    await build_sorted_listing(
      index,
      "trash",
      "sender",
      "newest_first",
      false,
      never,
    );
    await build_sorted_listing(
      index,
      "archive",
      "size",
      "newest_first",
      false,
      never,
    );

    expect(
      await build_sorted_listing(
        index,
        "inbox",
        "sender",
        "newest_first",
        false,
        never,
      ),
    ).toBe(inbox);
  });

  it("lets a newer index override an older flag change on recent mail", async () => {
    const { record_flag_patch } = await import("./session_flags");

    record_flag_patch("n1", { is_starred: true });
    put_chunk(9, [[mail("old"), entry("old", "Carla")]]);
    record_flag_patch("old", { is_starred: true });

    const index = index_of(
      [[mail("n1", { is_starred: false }), entry("n1", "Ana")]],
      [9],
      { built_at: Date.now() + 1000 },
    );

    expect(
      ids(
        await build_sorted_listing(
          index,
          "starred",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).toEqual(["old"]);
  });

  it("follows snoozes and folder moves made this session", async () => {
    const { MAIL_EVENTS } = await import("@/hooks/mail_events");
    const index = index_of([
      [mail("z1"), entry("z1", "Ana")],
      [mail("z2"), entry("z2", "Bea")],
      [
        mail("f1", {
          labels: [{ token: "a", name: "A", color: "" }],
        } as Partial<MailItem>),
        entry("f1", "Carla"),
      ],
    ]);

    window.dispatchEvent(
      new CustomEvent(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        detail: { id: "z1", snoozed_until: "2099-01-01T00:00:00Z" },
      }),
    );
    window.dispatchEvent(
      new CustomEvent(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        detail: { id: "f1", folders: [{ folder_token: "b", name: "B" }] },
      }),
    );

    expect(
      ids(
        await build_sorted_listing(
          index,
          "inbox",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).not.toContain("z1");
    expect(
      ids(
        await build_sorted_listing(
          index,
          "folder-a",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).toEqual([]);
    expect(
      ids(
        await build_sorted_listing(
          index,
          "folder-b",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).toEqual(["f1"]);
  });

  it("leaves reaction messages out", async () => {
    const reaction = entry("re", "Ana");

    reaction.envelope = {
      ...reaction.envelope!,
      body_text: JSON.stringify({ aster_reaction: true, emoji: "👍" }),
    };

    const index = index_of([
      [mail("re"), reaction],
      [mail("ok"), entry("ok", "Bea")],
    ]);

    expect(
      ids(
        await build_sorted_listing(
          index,
          "inbox",
          "sender",
          "newest_first",
          false,
          never,
        ),
      ),
    ).toEqual(["ok"]);
  });

  it("sorts by the size the row shows", async () => {
    const sized = entry("big", "Ana");

    (sized as { metadata: unknown }).metadata = { size_bytes: 5_000_000 };

    const index = index_of([
      [mail("big"), sized],
      [mail("small", { size_bytes: 1000 }), entry("small", "Bea")],
    ]);
    const listing = await build_sorted_listing(
      index,
      "inbox",
      "size",
      "newest_first",
      false,
      never,
    );

    expect(ids(listing)).toEqual(["big", "small"]);
    expect(listing?.groups[0].size).toBe(5_000_000);
  });

  it("takes folder flags from the decrypted metadata when the item has none", async () => {
    const archived = entry("archived", "Ana");

    (archived as { metadata: unknown }).metadata = { is_archived: true };

    const index = index_of([
      [mail("archived"), archived],
      [mail("kept"), entry("kept", "Bea")],
    ]);
    const inbox = await build_sorted_listing(
      index,
      "inbox",
      "sender",
      "newest_first",
      false,
      never,
    );
    const archive = await build_sorted_listing(
      index,
      "archive",
      "sender",
      "newest_first",
      false,
      never,
    );

    expect(ids(inbox)).toEqual(["kept"]);
    expect(ids(archive)).toEqual(["archived"]);
  });

  it("counts sent conversations as read", async () => {
    const index = index_of([
      [
        mail("s1", { item_type: "sent", thread_token: "t" }),
        entry("s1", "Ana", "Hello"),
      ],
    ]);
    const listing = await build_sorted_listing(
      index,
      "sent",
      "subject",
      "newest_first",
      true,
      never,
    );

    expect(listing?.groups[0].unread).toBe(0);
  });
});
