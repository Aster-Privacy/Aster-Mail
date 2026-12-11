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

const mocks = vi.hoisted(() => ({
  fetch_mail_by_ids_reconciled: vi.fn(async () => ({
    emails: [
      {
        id: "id1",
        item_type: "received",
        is_read: true,
        thread_token: "t1",
      } as unknown,
    ],
    missing_ids: [] as string[],
    unrenderable_ids: [] as string[],
    request_ok: true,
  })),
  sync_recent: vi.fn(
    async (): Promise<{ ok: boolean; arrivals: Promise<boolean> } | void> => {},
  ),
  page_ids: ["id1"],
  version: 0,
  notify: null as (() => void) | null,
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
  emit_refresh_requested: () =>
    window.dispatchEvent(new CustomEvent("astermail:refresh-requested")),
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  mark_preload_stale: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  on_keys_ready: () => () => {},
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
  get_page_ids: () => mocks.page_ids,
  get_category_total: () => mocks.page_ids.length,
  is_fully_built: () => true,
  is_index_settled: () => true,
  is_serving_previous_build: () => false,
  is_build_in_progress: () => false,
  is_build_stalled: () => false,
  subscribe: (listener: () => void) => {
    mocks.notify = listener;

    return () => {};
  },
  get_version: () => mocks.version,
  remove_ids: vi.fn(),
  remove_ids_absent_from_server: vi.fn(),
  clear_absent_strikes: vi.fn(),
  suppress_ids: vi.fn(),
  is_representative_unread: () => false,
  sync_recent: mocks.sync_recent,
  set_sort_order: vi.fn(),
  reconcile_server_read: vi.fn(),
  reconcile_unread_thread_siblings: vi.fn(),
  set_thread_grouping: vi.fn(),
  get_thread_rep_id: () => null,
}));

import { use_category_inbox } from "@/hooks/use_category_inbox";
import { refresh_mail } from "@/services/inbox_refresh";
import { clear_category_row_cache } from "@/hooks/email_list_helpers/row_store";

interface SeenState {
  is_loading: boolean;
  emails: number;
}

function render_hook(): { states: SeenState[]; root: Root } {
  const states: SeenState[] = [];

  function Harness() {
    const r = use_category_inbox("primary", 0, true);

    states.push({
      is_loading: r.state.is_loading,
      emails: r.state.emails.length,
    });

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  return { states, root };
}

async function flush(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));
    await Promise.resolve();
  });
}

describe("use_category_inbox refresh", () => {
  beforeEach(() => {
    clear_category_row_cache();
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    mocks.fetch_mail_by_ids_reconciled.mockClear();
    mocks.sync_recent.mockClear();
    mocks.page_ids = ["id1"];
    mocks.version = 0;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("re-syncs and re-fetches the visible page on REFRESH_REQUESTED", async () => {
    const { states, root } = render_hook();

    await flush();

    const initial_fetches =
      mocks.fetch_mail_by_ids_reconciled.mock.calls.length;
    const rows_before = states.at(-1)!.emails;

    expect(initial_fetches).toBeGreaterThanOrEqual(1);

    act(() => {
      window.dispatchEvent(new CustomEvent("astermail:refresh-requested"));
    });

    expect(states.at(-1)!.is_loading).toBe(true);
    expect(states.at(-1)!.emails).toBe(rows_before);

    await flush();
    await flush();

    expect(mocks.sync_recent).toHaveBeenCalledTimes(1);
    expect(
      mocks.fetch_mail_by_ids_reconciled.mock.calls.length,
    ).toBeGreaterThan(initial_fetches);
    expect(states.at(-1)!.is_loading).toBe(false);
    expect(
      states.some(
        (s, i) =>
          i > 0 &&
          rows_before > 0 &&
          s.emails === 0 &&
          states[i - 1].emails > 0,
      ),
    ).toBe(false);

    act(() => root.unmount());
  });

  it("re-fetches the visible page without waiting for a slow sync", async () => {
    const { states, root } = render_hook();

    await flush();

    const initial_fetches =
      mocks.fetch_mail_by_ids_reconciled.mock.calls.length;

    mocks.sync_recent.mockImplementationOnce(() => new Promise(() => {}));

    act(() => {
      window.dispatchEvent(new CustomEvent("astermail:refresh-requested"));
    });

    await flush();
    await flush();

    expect(mocks.sync_recent).toHaveBeenCalledTimes(1);
    expect(mocks.fetch_mail_by_ids_reconciled.mock.calls.length).toBe(
      initial_fetches + 1,
    );
    expect(states.at(-1)!.is_loading).toBe(false);

    act(() => root.unmount());
  });

  it("reports a refresh as failed when the mail check fails", async () => {
    const { root } = render_hook();

    await flush();
    mocks.sync_recent.mockResolvedValueOnce({
      ok: false,
      arrivals: Promise.resolve(false),
    });

    let outcome: string | undefined;

    act(() => {
      void refresh_mail().then((result) => (outcome = result));
    });
    await flush();
    await flush();

    expect(outcome).toBe("failed");

    act(() => root.unmount());
  });

  it("stays unfinished until new mail has arrived, then reports success", async () => {
    const { root } = render_hook();

    await flush();

    let settle_arrivals!: (arrived: boolean) => void;

    mocks.sync_recent.mockResolvedValueOnce({
      ok: true,
      arrivals: new Promise((resolve) => (settle_arrivals = resolve)),
    });

    let outcome: string | undefined;

    act(() => {
      void refresh_mail().then((result) => (outcome = result));
    });
    await flush();
    await flush();
    expect(outcome).toBeUndefined();

    settle_arrivals(true);
    await flush();
    await flush();
    expect(outcome).toBe("refreshed");

    act(() => root.unmount());
  });

  it("shows a new message before the rest of the page has reloaded", async () => {
    const { states, root } = render_hook();

    await flush();
    expect(states.at(-1)!.emails).toBe(1);

    const row = (id: string) => ({
      id,
      item_type: "received",
      is_read: true,
      thread_token: id,
    });

    mocks.fetch_mail_by_ids_reconciled.mockImplementation(((ids: string[]) =>
      ids.includes("id1")
        ? new Promise(() => {})
        : Promise.resolve({
            emails: ids.map(row),
            missing_ids: [],
            unrenderable_ids: [],
            request_ok: true,
          })) as never);
    mocks.page_ids = ["id2", "id1"];
    mocks.version = 1;
    act(() => mocks.notify?.());
    await flush();
    await flush();

    expect(states.at(-1)!.emails).toBe(2);

    act(() => root.unmount());
  });
});
