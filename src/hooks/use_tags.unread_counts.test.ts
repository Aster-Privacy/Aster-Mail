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
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

interface CountRow {
  tag_token: string;
  count: number;
  unread_count?: number;
}

const h = vi.hoisted(() => ({
  rows: [] as unknown[],
  user: { id: "user-1" } as { id: string } | null,
  has_passphrase: true,
  assignment_listeners: new Set<() => void>(),
  vault_listeners: new Set<() => void>(),
  get_tag_counts: vi.fn(),
}));

vi.mock("@/services/api/tags", () => ({
  list_tags: vi.fn(async () => ({ data: { tags: [], total: 0 } })),
  create_tag: vi.fn(),
  update_tag: vi.fn(),
  delete_tag: vi.fn(),
  get_tag_counts: h.get_tag_counts,
  add_tag_to_item: vi.fn(),
  remove_tag_from_item: vi.fn(),
  bulk_reorder_tags: vi.fn(),
  on_tag_assignments_changed: (listener: () => void) => {
    h.assignment_listeners.add(listener);

    return () => h.assignment_listeners.delete(listener);
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "identity" }),
  has_passphrase_in_memory: () => h.has_passphrase,
  on_keys_ready: (callback: () => void) => {
    if (h.has_passphrase) callback();

    return () => {};
  },
  on_vault_cleared: (callback: () => void) => {
    h.vault_listeners.add(callback);

    return () => h.vault_listeners.delete(callback);
  },
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_account_context_with_fallback: vi.fn(),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({ user: h.user }),
}));

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});

import { use_tags, clear_tags_cache } from "@/hooks/use_tags";
import { MAIL_EVENTS, mail_event_bus } from "@/hooks/mail_events";

let root: Root;
let totals: Record<string, number> = {};
let unread: Record<string, number> = {};
let renders: Record<string, number>[] = [];

function Probe({ track }: { track?: boolean }) {
  const result = use_tags(
    track === undefined ? undefined : { track_unread: track },
  );

  totals = result.counts;
  unread = result.unread_counts;
  renders.push(result.unread_counts);

  return null;
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function render(track?: boolean) {
  await act(async () => {
    root.render(createElement(Probe, { track }));
  });
  await advance(0);
}

function serve(...rows: CountRow[]) {
  h.rows = rows;
}

beforeEach(() => {
  (
    globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  clear_tags_cache();
  h.user = { id: "user-1" };
  h.has_passphrase = true;
  h.get_tag_counts.mockReset();
  h.get_tag_counts.mockImplementation(async () => ({
    data: { counts: h.rows },
  }));
  serve({ tag_token: "work", count: 9, unread_count: 4 });
  totals = {};
  unread = {};
  renders = [];
  root = createRoot(document.createElement("div"));
});

afterEach(() => {
  act(() => root.unmount());
  vi.useRealTimers();
});

describe("use_tags unread counts", () => {
  it("keeps unread counts apart from totals", async () => {
    await render(true);

    expect(unread).toEqual({ work: 4 });
    expect(totals).toEqual({ work: 9 });
    expect(h.get_tag_counts).toHaveBeenCalledTimes(1);
  });

  it("returns totals only when unread counts are off", async () => {
    await render();

    expect(totals).toEqual({ work: 9 });
    expect(unread).toEqual({});
  });

  it("asks for nothing extra while unread counts are off", async () => {
    await render(false);
    h.get_tag_counts.mockClear();

    await act(async () => {
      mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        id: "a",
        is_read: true,
      });
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_STATS_STALE));
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.FOLDERS_CHANGED));
    });
    await advance(10_000);

    expect(h.get_tag_counts).not.toHaveBeenCalled();
    expect(h.assignment_listeners.size).toBe(0);
  });

  it("has no unread count when the server does not send one", async () => {
    serve({ tag_token: "work", count: 9 });
    await render(true);

    expect(totals).toEqual({ work: 9 });
    expect(unread).toEqual({});
  });

  it("loads when turned on and clears when turned off", async () => {
    await render(false);
    h.get_tag_counts.mockClear();
    await render(true);

    expect(h.get_tag_counts).toHaveBeenCalledTimes(1);
    expect(unread).toEqual({ work: 4 });

    await render(false);

    expect(unread).toEqual({});
  });

  it("refreshes once for a burst of read changes, then confirms", async () => {
    await render(true);
    h.get_tag_counts.mockClear();
    serve({ tag_token: "work", count: 9, unread_count: 1 });

    await act(async () => {
      for (const id of ["a", "b", "c"]) {
        mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
          id,
          is_read: true,
        });
      }
    });
    await advance(600);

    expect(h.get_tag_counts).toHaveBeenCalledTimes(1);
    expect(unread).toEqual({ work: 1 });

    serve({ tag_token: "work", count: 9, unread_count: 2 });
    await advance(4_000);

    expect(h.get_tag_counts).toHaveBeenCalledTimes(2);
    expect(unread).toEqual({ work: 2 });
  });

  it("ignores a star change", async () => {
    await render(true);
    h.get_tag_counts.mockClear();

    await act(async () => {
      mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        id: "a",
        is_starred: true,
      });
    });
    await advance(10_000);

    expect(h.get_tag_counts).not.toHaveBeenCalled();
  });

  it.each([
    MAIL_EVENTS.MAIL_CHANGED,
    MAIL_EVENTS.MAIL_SOFT_REFRESH,
    MAIL_EVENTS.EMAIL_RECEIVED,
    MAIL_EVENTS.MAIL_ACTION,
    MAIL_EVENTS.MAIL_ITEMS_REMOVED,
    MAIL_EVENTS.MAIL_STATS_STALE,
    MAIL_EVENTS.FOLDERS_CHANGED,
  ])("refreshes on %s", async (event) => {
    await render(true);
    serve({ tag_token: "work", count: 9, unread_count: 7 });

    await act(async () => {
      window.dispatchEvent(new CustomEvent(event, { detail: { ids: ["a"] } }));
    });
    await advance(600);

    expect(unread).toEqual({ work: 7 });
  });

  it.each(["is_trashed", "is_archived", "is_spam"])(
    "refreshes when %s changes",
    async (field) => {
      await render(true);
      serve({ tag_token: "work", count: 8, unread_count: 3 });

      await act(async () => {
        window.dispatchEvent(
          new CustomEvent(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
            detail: { id: "a", [field]: true },
          }),
        );
      });
      await advance(600);

      expect(unread).toEqual({ work: 3 });
    },
  );

  it("refreshes when a label is added or removed", async () => {
    await render(true);
    serve({ tag_token: "work", count: 10, unread_count: 5 });

    await act(async () => {
      h.assignment_listeners.forEach((listener) => listener());
    });
    await advance(600);

    expect(unread).toEqual({ work: 5 });
  });

  it("drops the previous account's counts before new ones load", async () => {
    await render(true);
    expect(unread).toEqual({ work: 4 });

    let release: (value: unknown) => void = () => {};

    h.get_tag_counts.mockImplementation(
      () =>
        new Promise((resolve) => {
          release = resolve;
        }),
    );
    h.user = { id: "user-2" };
    await render(true);
    expect(unread).toEqual({});

    await act(async () => {
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.AUTH_READY));
    });
    expect(unread).toEqual({});

    await act(async () => {
      release({
        data: { counts: [{ tag_token: "home", count: 2, unread_count: 1 }] },
      });
    });

    expect(unread).toEqual({ home: 1 });
  });

  it("ignores a late reply for the previous account", async () => {
    await render(true);
    let release: (value: unknown) => void = () => {};

    h.get_tag_counts.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          release = resolve;
        }),
    );
    await act(async () => {
      h.assignment_listeners.forEach((listener) => listener());
    });
    await advance(600);
    h.user = { id: "user-2" };
    await render(true);
    renders = [];

    await act(async () => {
      release({
        data: { counts: [{ tag_token: "work", count: 9, unread_count: 4 }] },
      });
    });

    expect(unread).toEqual({});
    expect(renders.some((counts) => "work" in counts)).toBe(false);
  });

  it("shows nothing after the vault locks", async () => {
    await render(true);
    h.has_passphrase = false;
    h.get_tag_counts.mockClear();

    await act(async () => {
      h.vault_listeners.forEach((listener) => listener());
    });
    expect(unread).toEqual({});

    await act(async () => {
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_STATS_STALE));
    });
    await advance(5_000);

    expect(h.get_tag_counts).not.toHaveBeenCalled();
    expect(unread).toEqual({});
  });
});
