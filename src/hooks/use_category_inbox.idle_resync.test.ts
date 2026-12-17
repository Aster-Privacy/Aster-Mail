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
  fetch_mail_by_ids_reconciled: vi.fn(async (ids: string[]) => ({
    emails: ids.map((id) => ({
      id,
      item_type: "received",
      is_read: true,
      thread_token: `t-${id}`,
    })) as unknown[],
    missing_ids: [] as string[],
    unrenderable_ids: [] as string[],
    request_ok: true,
  })),
  sync_recent: vi.fn(async () => {}),
  page_ids: ["id1", "id2"] as string[],
  version: 0,
  notify: null as null | (() => void),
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
    INBOX_COUNT_GREW: "astermail:inbox-count-grew",
  },
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  mark_preload_stale: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  on_keys_ready: () => () => {},
  get_vault_from_memory: () => null,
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
  get_active_tabs: () => [],
  batch_index_updates: (run: () => void) => run(),
  init_category_index: vi.fn(async () => {}),
  get_page_ids: () => mocks.page_ids,
  get_category_total: () => mocks.page_ids.length,
  is_fully_built: () => true,
  is_index_settled: () => true,
  is_serving_previous_build: () => false,
  is_build_in_progress: () => false,
  is_build_stalled: () => false,
  subscribe: (fn: () => void) => {
    mocks.notify = fn;

    return () => {
      mocks.notify = null;
    };
  },
  get_version: () => mocks.version,
  remove_ids: vi.fn(),
  remove_ids_absent_from_server: vi.fn(),
  clear_absent_strikes: vi.fn(),
  suppress_ids: vi.fn(),
  is_recently_read: () => false,
  is_representative_unread: () => false,
  sync_recent: mocks.sync_recent,
  set_sort_order: vi.fn(),
  reconcile_server_read: vi.fn(),
  reconcile_unread_thread_siblings: vi.fn(),
  set_thread_grouping: vi.fn(),
  get_thread_rep_id: () => null,
}));

import { use_category_inbox } from "@/hooks/use_category_inbox";
import { clear_category_row_cache } from "@/hooks/email_list_helpers/row_store";

interface SeenState {
  ids: string[];
}

function render_hook(): { states: SeenState[]; root: Root } {
  const states: SeenState[] = [];

  function Harness() {
    const r = use_category_inbox("primary", 0, true);

    states.push({ ids: r.state.emails.map((email) => email.id) });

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

async function wait_for_arrival_refetch(): Promise<void> {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 900));
  });
  await flush();
}

function set_visibility(state: "visible" | "hidden"): void {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => state,
  });
}

describe("use_category_inbox resyncs the list after the app sat idle", () => {
  beforeEach(() => {
    clear_category_row_cache();
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    mocks.fetch_mail_by_ids_reconciled.mockClear();
    mocks.sync_recent.mockClear();
    mocks.page_ids = ["id1", "id2"];
    mocks.version = 0;
    set_visibility("visible");
  });

  afterEach(() => {
    set_visibility("visible");
    vi.restoreAllMocks();
  });

  it("pulls new mail from the server when the window regains focus", async () => {
    const { states, root } = render_hook();

    await flush();
    expect(states.at(-1)!.ids).toEqual(["id1", "id2"]);
    mocks.sync_recent.mockClear();

    mocks.page_ids = ["new", "id1", "id2"];
    act(() => {
      window.dispatchEvent(new Event("focus"));
    });
    await flush();

    expect(mocks.sync_recent).toHaveBeenCalledWith(false, true);

    await wait_for_arrival_refetch();

    expect(states.at(-1)!.ids).toEqual(["new", "id1", "id2"]);

    act(() => root.unmount());
  });

  it("pulls new mail from the server when the network comes back", async () => {
    const { root } = render_hook();

    await flush();
    mocks.sync_recent.mockClear();

    act(() => {
      window.dispatchEvent(new Event("online"));
    });
    await flush();

    expect(mocks.sync_recent).toHaveBeenCalledWith(false, true);

    act(() => root.unmount());
  });

  it("resyncs from the server when a hidden window becomes visible", async () => {
    const { root } = render_hook();

    await flush();
    mocks.sync_recent.mockClear();

    set_visibility("hidden");
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    set_visibility("visible");
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await flush();

    expect(mocks.sync_recent).toHaveBeenCalledWith(false, true);

    act(() => root.unmount());
  });

  it("does not stack resyncs when focus returns in quick succession", async () => {
    const { root } = render_hook();

    await flush();
    mocks.sync_recent.mockClear();

    act(() => {
      window.dispatchEvent(new Event("focus"));
      window.dispatchEvent(new Event("focus"));
      window.dispatchEvent(new Event("focus"));
    });
    await flush();

    expect(mocks.sync_recent).toHaveBeenCalledTimes(1);

    act(() => root.unmount());
  });

  it("stops listening for focus after unmount", async () => {
    const { root } = render_hook();

    await flush();
    act(() => root.unmount());
    mocks.sync_recent.mockClear();

    window.dispatchEvent(new Event("focus"));
    await flush();

    expect(mocks.sync_recent).not.toHaveBeenCalled();
  });
});
