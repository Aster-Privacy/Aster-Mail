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
import { describe, it, expect, beforeEach, vi } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

interface FetchResult {
  emails: unknown[];
  total: number;
  has_more: boolean;
}

const mocks = vi.hoisted(() => ({
  fetch_mail_from_api: vi.fn(),
  read_list_snapshot: vi.fn(),
  schedule_list_snapshot: vi.fn(),
  set_view_cache: vi.fn(),
  user: { id: "u1", email: "a@b.c" },
  removed_ids: new Set<string>(),
  sort_field: "sender" as string,
  refresh_listeners: [] as (() => void)[],
  sync_starts: [] as string[],
  categories: false as boolean | undefined,
  index: null as null | {
    user_email: string;
    complete: boolean;
    built_at: number;
  },
}));

vi.mock("@/hooks/use_search/index_cache", () => ({
  get cached_index() {
    return mocks.index;
  },
}));

vi.mock("@/hooks/use_search/progress", () => ({
  subscribe_index_refresh: (cb: () => void) => {
    mocks.refresh_listeners.push(cb);

    return () => {
      mocks.refresh_listeners = mocks.refresh_listeners.filter((l) => l !== cb);
    };
  },
}));

vi.mock("@/services/mail_sort/index_sync", () => ({
  track_sort_changes_for: () => {},
  start_sorted_index_sync: (user: string) => {
    mocks.sync_starts.push(user);

    return () => {};
  },
}));

vi.mock("@/services/list_snapshot_store", () => ({
  read_list_snapshot: mocks.read_list_snapshot,
  schedule_list_snapshot: mocks.schedule_list_snapshot,
}));

vi.mock("@/hooks/email_list_helpers", async () => {
  const views = await vi.importActual<
    typeof import("@/hooks/email_list_helpers/views")
  >("@/hooks/email_list_helpers/views");

  return {
    fetch_mail_from_api: mocks.fetch_mail_from_api,
    insert_emails_at: (emails: unknown[]) => emails,
    resolve_list_total: views.resolve_list_total,
    grow_list_total: views.grow_list_total,
    DEFAULT_PAGE_SIZE: 50,
  };
});

vi.mock("@/hooks/email_list_helpers/silent_refresh", () => ({
  merge_silent_refresh_emails: (_prev: unknown[], next: unknown[]) => next,
  retain_left_filter_rows: (_prev: unknown[], next: unknown[]) => ({
    emails: next,
    retained: 0,
  }),
}));

vi.mock("@/hooks/email_list_cache", () => ({
  get_view_cache: () => undefined,
  set_view_cache: mocks.set_view_cache,
  invalidate_mail_cache: vi.fn(),
  clear_mail_cache: vi.fn(),
  remove_email_from_view_cache: vi.fn(),
  mark_view_stale: vi.fn(),
}));

vi.mock("@/hooks/view_prefetch", () => ({
  PREFETCH_VIEWS: [],
  prefetch_views_when_idle: () => () => {},
  set_view_prefetch_context: () => {},
}));

vi.mock("@/hooks/use_email_list_actions", () => ({
  use_email_list_actions: () => ({}),
}));

vi.mock("@/hooks/use_email_list_bulk", () => ({
  use_email_list_bulk: () => ({}),
}));

vi.mock("@/hooks/use_email_list_events", () => ({
  use_email_list_events: vi.fn(),
}));

vi.mock("@/services/removed_items", () => ({
  drop_removed_after: (rows: { id: string }[]) =>
    rows.filter((row) => !mocks.removed_ids.has(row.id)),
}));

vi.mock("@/services/read_intent", () => ({
  apply_flag_intents: (rows: unknown[]) => rows,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  on_keys_ready: () => () => {},
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    has_keys: true,
    is_loading: false,
    is_authenticated: true,
    user: mocks.user,
    is_completing_registration: false,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      date_format: "iso",
      time_format: "24h",
      conversation_grouping: true,
      inbox_sort_order: "newest_first",
      inbox_sort_field: mocks.sort_field,
      inbox_categories_enabled: mocks.categories,
    },
  }),
}));

vi.mock("@/components/email/hooks/preload_cache_store", () => ({
  clear_preload_cache: vi.fn(),
}));

vi.mock("@/services/offline_email_cache", () => ({
  cache_email_list: vi.fn(async () => {}),
  get_cached_email_list: vi.fn(async () => null),
}));

vi.mock("@/hooks/use_online_status", () => ({
  use_online_status: () => ({ is_online: true }),
}));

vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => false },
}));

import { use_email_list } from "@/hooks/use_email_list";

interface SeenState {
  is_loading: boolean;
  subjects: string[];
}

function row(id: string, subject: string) {
  return { id, subject, item_type: "received", is_read: true };
}

function fetch_ok(emails: unknown[]): FetchResult {
  return { emails, total: emails.length, has_more: false };
}

function render_hook(view: string): {
  states: SeenState[];
  root: Root;
  rerender: () => void;
} {
  const states: SeenState[] = [];

  function Harness() {
    const r = use_email_list(view);

    states.push({
      is_loading: r.state.is_loading,
      subjects: r.state.emails.map((email) => email.subject),
    });

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  return {
    states,
    root,
    rerender: () => root.render(createElement(Harness)),
  };
}

async function flush(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));
    await Promise.resolve();
  });
}

async function settle(): Promise<void> {
  for (let i = 0; i < 4; i++) await flush();
  await act(async () => {
    await new Promise((r) => setTimeout(r, 400));
  });
  await flush();
}

describe("use_email_list with a sort field", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    mocks.fetch_mail_from_api.mockReset();
    mocks.read_list_snapshot.mockReset();
    mocks.read_list_snapshot.mockResolvedValue(null);
    mocks.refresh_listeners = [];
    mocks.sync_starts = [];
    mocks.sort_field = "sender";
    mocks.categories = false;
    mocks.index = null;
  });

  it("passes the field to the page fetch", async () => {
    mocks.categories = undefined;
    mocks.fetch_mail_from_api.mockResolvedValue(fetch_ok([row("a", "Ana")]));

    const { root } = render_hook("archive");

    await settle();

    const options = mocks.fetch_mail_from_api.mock.calls[0][10];

    expect(options).toMatchObject({
      sort_field: "sender",
      categories_enabled: true,
    });
    act(() => root.unmount());
  });

  it("refetches when the index finishes", async () => {
    mocks.fetch_mail_from_api.mockResolvedValue(
      fetch_ok([row("c", "by date")]),
    );

    const { states, root } = render_hook("archive");

    await settle();
    expect(mocks.refresh_listeners).toHaveLength(1);
    expect(mocks.sync_starts).toEqual(["a@b.c"]);

    mocks.fetch_mail_from_api.mockResolvedValue(
      fetch_ok([row("a", "Ana"), row("b", "Bea"), row("c", "Carla")]),
    );
    const calls_before = mocks.fetch_mail_from_api.mock.calls.length;

    mocks.index = { user_email: "a@b.c", complete: true, built_at: 5 };
    await act(async () => {
      mocks.refresh_listeners.forEach((listener) => listener());
      await Promise.resolve();
    });
    await settle();

    expect(mocks.fetch_mail_from_api.mock.calls.length).toBeGreaterThan(
      calls_before,
    );
    expect(states.at(-1)!.subjects).toEqual(["Ana", "Bea", "Carla"]);
    act(() => root.unmount());
    expect(mocks.refresh_listeners).toHaveLength(0);
  });

  it("ignores refresh signals until the finished index changes", async () => {
    mocks.fetch_mail_from_api.mockResolvedValue(fetch_ok([row("a", "Ana")]));

    const { root } = render_hook("archive");

    await settle();
    const calls_before = mocks.fetch_mail_from_api.mock.calls.length;
    const fire = async () => {
      await act(async () => {
        mocks.refresh_listeners.forEach((listener) => listener());
        await Promise.resolve();
      });
      await settle();
    };

    mocks.index = { user_email: "a@b.c", complete: false, built_at: 1 };
    await fire();
    await fire();
    expect(mocks.fetch_mail_from_api.mock.calls.length).toBe(calls_before);

    mocks.index = { user_email: "a@b.c", complete: true, built_at: 2 };
    await fire();
    await fire();
    expect(mocks.fetch_mail_from_api.mock.calls.length).toBe(calls_before + 1);
    act(() => root.unmount());
  });

  it("reloads the inbox when categories are switched with a sort field", async () => {
    const { invalidate_mail_cache } = await import("@/hooks/email_list_cache");

    mocks.fetch_mail_from_api.mockResolvedValue(fetch_ok([row("a", "Ana")]));

    const { root, rerender } = render_hook("inbox");

    await settle();
    vi.mocked(invalidate_mail_cache).mockClear();
    mocks.categories = true;
    await act(async () => {
      rerender();
    });
    await settle();

    expect(vi.mocked(invalidate_mail_cache)).toHaveBeenCalled();
    act(() => root.unmount());
  });

  it("does not subscribe for the date field", async () => {
    mocks.sort_field = "date";
    mocks.fetch_mail_from_api.mockResolvedValue(fetch_ok([row("a", "Ana")]));

    const { root } = render_hook("archive");

    await settle();

    expect(mocks.refresh_listeners).toHaveLength(0);
    expect(mocks.sync_starts).toEqual([]);
    act(() => root.unmount());
  });

  it("does not subscribe for views that cannot sort", async () => {
    mocks.fetch_mail_from_api.mockResolvedValue(fetch_ok([row("a", "Ana")]));

    const { root } = render_hook("scheduled");

    await settle();

    expect(mocks.refresh_listeners).toHaveLength(0);
    act(() => root.unmount());
  });
});
