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

const index = vi.hoisted(() => {
  const listeners = new Set<() => void>();
  const state = {
    version: 0,
    build_in_progress: true,
    fully_built: false,
    settled: false,
    entries: 0,
  };

  return {
    state,
    listeners,
    finish_build_with_no_mail(): void {
      state.build_in_progress = false;
      state.fully_built = true;
      state.settled = true;
      state.entries = 0;
      state.version += 1;
      for (const listener of listeners) listener();
    },
  };
});

const fetch_by_ids = vi.hoisted(() =>
  vi.fn(async () => ({
    emails: [],
    missing_ids: [],
    unrenderable_ids: [],
    request_ok: true,
  })),
);

vi.mock("@/hooks/email_list_helpers", () => ({
  fetch_mail_by_ids_reconciled: fetch_by_ids,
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
  build_index: vi.fn(async () => {}),
  get_page_ids: () => [],
  get_category_total: () => 0,
  get_index_entry_count: () => index.state.entries,
  is_fully_built: () => index.state.fully_built,
  is_index_settled: () => index.state.settled,
  is_serving_previous_build: () => false,
  is_index_capped: () => false,
  is_build_in_progress: () => index.state.build_in_progress,
  is_build_stalled: () => false,
  subscribe: (listener: () => void) => {
    index.listeners.add(listener);

    return () => index.listeners.delete(listener);
  },
  get_version: () => index.state.version,
  get_active_tabs: () => ["primary"],
  remove_ids: vi.fn(),
  remove_ids_absent_from_server: vi.fn(),
  clear_absent_strikes: vi.fn(),
  suppress_ids: vi.fn(),
  is_representative_unread: () => false,
  sync_recent: vi.fn(async () => {}),
  set_sort_order: vi.fn(),
  reconcile_server_read: vi.fn(),
  reconcile_unread_thread_siblings: vi.fn(),
  set_thread_grouping: vi.fn(),
  get_thread_rep_id: () => null,
}));

import { use_category_inbox } from "@/hooks/use_category_inbox";
import { clear_category_row_cache } from "@/hooks/email_list_helpers/row_store";

const LIST_ROUND_TRIP_MS = 300;

interface SeenState {
  at: number;
  is_loading: boolean;
  has_initial_load: boolean;
}

function render_hook(): { states: SeenState[]; root: Root } {
  const states: SeenState[] = [];

  function Harness() {
    const r = use_category_inbox("primary", 0, true);

    states.push({
      at: Date.now(),
      is_loading: r.state.is_loading,
      has_initial_load: r.state.has_initial_load,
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

describe("use_category_inbox with a mailbox that has no mail", () => {
  beforeEach(() => {
    clear_category_row_cache();
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    vi.setSystemTime(0);
    index.listeners.clear();
    Object.assign(index.state, {
      version: 0,
      build_in_progress: true,
      fully_built: false,
      settled: false,
      entries: 0,
    });
    fetch_by_ids.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("settles as soon as the index build confirms the inbox is empty", () => {
    const { states, root } = render_hook();

    expect(states.at(-1)!.is_loading).toBe(true);
    expect(states.at(-1)!.has_initial_load).toBe(false);

    act(() => {
      vi.advanceTimersByTime(LIST_ROUND_TRIP_MS);
    });
    act(() => {
      index.finish_build_with_no_mail();
    });
    for (let step = 0; step < 100; step += 1) {
      act(() => {
        vi.advanceTimersByTime(100);
      });
    }

    const settled_at = states.find(
      (s) => !s.is_loading && s.has_initial_load,
    )?.at;

    expect(settled_at).toBeDefined();
    expect(settled_at!).toBeLessThanOrEqual(LIST_ROUND_TRIP_MS + 50);
    expect(fetch_by_ids).not.toHaveBeenCalled();

    act(() => root.unmount());
  });

  it("keeps the skeleton while the empty index has not been confirmed", () => {
    index.state.build_in_progress = false;
    index.state.fully_built = true;
    index.state.settled = false;

    const { states, root } = render_hook();

    act(() => {
      vi.advanceTimersByTime(1_000);
    });

    expect(states.at(-1)!.is_loading).toBe(true);
    expect(states.at(-1)!.has_initial_load).toBe(false);

    act(() => root.unmount());
  });
});
