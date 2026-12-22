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
import { act, createElement, useLayoutEffect } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  page_ids: new Map<string, string[]>(),
  unread: new Set<string>(),
  latency_ms: 0,
  index_ready: true,
  fetch_mail_by_ids_reconciled: vi.fn(async (ids: string[]) => {
    await new Promise((resolve) => setTimeout(resolve, mocks.latency_ms));

    return {
      emails: ids.map((id) => ({
        id,
        item_type: "received",
        is_read: !mocks.unread.has(id),
        thread_token: `t-${id}`,
      })) as unknown[],
      missing_ids: [] as string[],
      unrenderable_ids: [] as string[],
      request_ok: true,
    };
  }),
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  fetch_mail_by_ids_reconciled: mocks.fetch_mail_by_ids_reconciled,
  group_emails_by_thread: (x: unknown) => x,
  DEFAULT_PAGE_SIZE: 50,
}));

vi.mock("@/hooks/use_email_list_actions", () => ({
  use_email_list_actions: () => ({
    toggle_star: vi.fn(),
    toggle_pin: vi.fn(),
    mark_read: vi.fn(),
    delete_email: vi.fn(),
    archive_email: vi.fn(),
    unarchive_email: vi.fn(),
    mark_spam: vi.fn(),
  }),
}));

vi.mock("@/hooks/use_email_list_bulk", () => ({
  use_email_list_bulk: () => ({
    bulk_delete: vi.fn(),
    bulk_archive: vi.fn(),
    bulk_unarchive: vi.fn(),
  }),
}));

vi.mock("@/hooks/mail_events", () => ({
  MAIL_EVENTS: {
    MAIL_ITEM_UPDATED: "MAIL_ITEM_UPDATED",
    INBOX_UNREAD_INDEXED: "INBOX_UNREAD_INDEXED",
    REFRESH_REQUESTED: "astermail:refresh-requested",
  },
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  mark_preload_stale: vi.fn(),
}));

vi.mock("@/services/list_snapshot_store", () => ({
  read_list_snapshot: vi.fn(async () => null),
  schedule_list_snapshot: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  on_keys_ready: (run: () => void) => {
    run();

    return () => {};
  },
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ has_keys: true, user: { email: "a@b.c" } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      date_format: "iso",
      time_format: "24h",
      conversation_grouping: true,
    },
  }),
}));

vi.mock("@/services/category_index", () => ({
  batch_index_updates: (run: () => void) => run(),
  init_category_index: vi.fn(async () => {}),
  build_index: vi.fn(async () => {}),
  get_page_ids: (category: string, page: number, limit: number) =>
    (mocks.page_ids.get(category) ?? []).slice(page * limit, (page + 1) * limit),
  get_category_total: (category: string) =>
    (mocks.page_ids.get(category) ?? []).length,
  get_active_tabs: () => [...mocks.page_ids.keys()],
  get_index_entry_count: () => 10,
  is_fully_built: () => mocks.index_ready,
  is_index_settled: () => mocks.index_ready,
  is_index_capped: () => false,
  is_serving_previous_build: () => false,
  is_build_in_progress: () => !mocks.index_ready,
  is_build_stalled: () => false,
  subscribe: () => () => {},
  get_version: () => 0,
  remove_ids: vi.fn(),
  remove_ids_absent_from_server: vi.fn(),
  clear_absent_strikes: vi.fn(),
  suppress_ids: vi.fn(),
  clear_suppressed_ids: vi.fn(),
  is_representative_unread: (id: string) => mocks.unread.has(id),
  sync_recent: vi.fn(async () => {}),
  set_sort_order: vi.fn(),
  reconcile_server_read: vi.fn(),
  reconcile_unread_thread_siblings: vi.fn(),
  set_thread_grouping: vi.fn(),
  get_thread_rep_id: () => null,
  set_ids_read: vi.fn(),
}));

import { use_category_inbox } from "@/hooks/use_category_inbox";
import { clear_category_row_cache } from "@/hooks/email_list_helpers/row_store";

const PAGE_SIZE = 50;
const LATENCY_MS = 300;
const STEP_MS = 50;

interface Seen {
  ids: string[];
  unread: string[];
  is_loading: boolean;
}

function mount_inbox(first_page = 0) {
  const seen: { current: Seen | null } = { current: null };
  const api: {
    current: Pick<
      ReturnType<typeof use_category_inbox>,
      "fetch_page" | "is_page_cached"
    > | null;
  } = { current: null };
  const root: Root = createRoot(document.createElement("div"));

  function View({ page }: { page: number }) {
    const inbox = use_category_inbox("primary", page, true);

    api.current = inbox;
    useLayoutEffect(() => {
      seen.current = {
        ids: inbox.state.emails.map((email) => email.id),
        unread: inbox.state.emails
          .filter((email) => !email.is_read)
          .map((email) => email.id),
        is_loading: inbox.state.is_loading,
      };
    });

    return null;
  }

  const show_page = (page: number) =>
    act(() => root.render(createElement(View, { page })));

  show_page(first_page);

  return { seen, api, show_page, unmount: () => act(() => root.unmount()) };
}

async function advance(ms: number): Promise<void> {
  for (let left = ms; left > 0; left -= STEP_MS) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(Math.min(STEP_MS, left));
    });
  }
}

function page_ids(page: number): string[] {
  return mocks.page_ids
    .get("primary")!
    .slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
}

async function time_until_painted(
  seen: { current: Seen | null },
  first_id: string,
): Promise<number> {
  let waited = 0;

  while (seen.current?.ids[0] !== first_id && waited < 5_000) {
    await advance(10);
    waited += 10;
  }

  return waited;
}

describe("use_category_inbox next page", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    clear_category_row_cache();
    mocks.index_ready = true;
    mocks.latency_ms = LATENCY_MS;
    mocks.page_ids.clear();
    mocks.page_ids.set(
      "primary",
      Array.from({ length: 170 }, (_, index) => `m${index}`),
    );
    mocks.unread.clear();
    mocks.unread.add("m3");
    mocks.unread.add("m55");
    mocks.unread.add("m120");
    mocks.fetch_mail_by_ids_reconciled.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("paints the next page without waiting for the network", async () => {
    const { seen, api, show_page, unmount } = mount_inbox();

    await advance(2_000);
    expect(seen.current?.ids).toEqual(page_ids(0));

    const cached = api.current!.is_page_cached(1, PAGE_SIZE);

    show_page(1);
    const second_page_ms = await time_until_painted(seen, "m50");

    await advance(2_000);
    show_page(2);
    const third_page_ms = await time_until_painted(seen, "m100");

    console.info(
      `next page paint: page 2 ${second_page_ms} ms, page 3 ${third_page_ms} ms`,
    );
    expect([second_page_ms, third_page_ms]).toEqual([0, 0]);
    expect(cached).toBe(true);
    unmount();
  });

  it("shows unread rows on later pages from the cache and the network", async () => {
    const { seen, show_page, unmount } = mount_inbox();

    await advance(2_000);
    show_page(1);
    await time_until_painted(seen, "m50");
    expect(seen.current?.unread).toEqual(["m55"]);

    show_page(2);
    await time_until_painted(seen, "m100");
    expect(seen.current?.unread).toEqual(["m120"]);
    unmount();
  });

  it("requests the next page once and only one page ahead", async () => {
    const { unmount } = mount_inbox();

    await advance(3_000);

    expect(
      mocks.fetch_mail_by_ids_reconciled.mock.calls.map((call) => call[0]),
    ).toEqual([page_ids(0), page_ids(1)]);
    unmount();
  });

  it("opens a later page while the index is still building", async () => {
    mocks.index_ready = false;

    const { seen, unmount } = mount_inbox(1);

    expect(await time_until_painted(seen, "m50")).toBeLessThanOrEqual(
      LATENCY_MS + 10,
    );
    unmount();
  });
});
