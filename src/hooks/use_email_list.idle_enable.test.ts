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
  on_keys_ready: (run: () => void) => {
    run();

    return () => {};
  },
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
  has_load_error: boolean;
  subjects: string[];
}

function row(id: string, subject: string) {
  return { id, subject, item_type: "received", is_read: true };
}

function fetch_ok(emails: unknown[]): FetchResult {
  return { emails, total: emails.length, has_more: false };
}

function render_hook(initially_enabled: boolean): {
  states: SeenState[];
  root: Root;
  set_enabled: (value: boolean) => void;
} {
  const states: SeenState[] = [];

  function Harness({ enabled }: { enabled: boolean }) {
    const r = use_email_list("inbox", enabled);

    states.push({
      is_loading: r.state.is_loading,
      has_load_error: r.state.has_load_error === true,
      subjects: r.state.emails.map((email) => email.subject),
    });

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness, { enabled: initially_enabled }));
  });

  return {
    states,
    root,
    set_enabled: (value) =>
      act(() => root.render(createElement(Harness, { enabled: value }))),
  };
}

async function advance(ms: number): Promise<void> {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe("use_email_list turned on after sitting idle", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    mocks.fetch_mail_from_api.mockReset();
    mocks.read_list_snapshot.mockReset();
    mocks.read_list_snapshot.mockResolvedValue(null);
    mocks.sort_field = "date";
    mocks.categories = false;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("stays in the loading state while it is off", async () => {
    const { states, root } = render_hook(false);

    await advance(15_000);

    expect(mocks.fetch_mail_from_api).not.toHaveBeenCalled();
    expect(states.at(-1)).toEqual({
      is_loading: true,
      has_load_error: false,
      subjects: [],
    });
    act(() => root.unmount());
  });

  it("loads without reporting a failure when it is turned on", async () => {
    let resolve_fetch: (value: FetchResult) => void = () => {};

    mocks.fetch_mail_from_api.mockImplementation(
      () =>
        new Promise<FetchResult>((resolve) => {
          resolve_fetch = resolve;
        }),
    );

    const { states, root, set_enabled } = render_hook(false);

    await advance(15_000);

    const turned_on_at = states.length;

    set_enabled(true);
    await advance(3_000);

    const while_loading = states.slice(turned_on_at);

    expect(mocks.fetch_mail_from_api).toHaveBeenCalled();
    expect(while_loading.length).toBeGreaterThan(0);
    for (const seen of while_loading) {
      expect(seen.has_load_error).toBe(false);
      expect(seen.is_loading).toBe(true);
    }

    resolve_fetch(fetch_ok([row("m1", "First")]));
    await advance(1_000);

    expect(states.at(-1)).toEqual({
      is_loading: false,
      has_load_error: false,
      subjects: ["First"],
    });
    act(() => root.unmount());
  });
});
