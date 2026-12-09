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
  reindex_ids: vi.fn(),
  index_remove: vi.fn(),
  bulk_delete: vi.fn(),
  bulk_archive: vi.fn(),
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
    bulk_delete: mocks.bulk_delete,
    bulk_archive: mocks.bulk_archive,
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

function listed_ids(skip: unknown): string[] {
  return typeof skip === "function"
    ? mocks.page_ids.filter((id) => !skip(id))
    : mocks.page_ids;
}

vi.mock("@/services/category_index", async () => {
  const removed = await import("@/services/removed_items");

  return {
    batch_index_updates: (run: () => void) => run(),
    init_category_index: vi.fn(async () => {}),
    get_page_ids: (...args: unknown[]) => listed_ids(args[5]),
    get_category_total: (...args: unknown[]) => listed_ids(args[3]).length,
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
    remove_ids: (ids: string[]) => {
      mocks.index_remove(ids);
      removed.note_removed_ids(ids);
    },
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
    build_index: vi.fn(async () => {}),
    get_index_entry_count: () => mocks.page_ids.length,
    get_active_tabs: () => [],
    is_index_capped: () => false,
    clear_suppressed_ids: vi.fn(),
    remove_thread_entries: vi.fn(),
    reindex_ids: mocks.reindex_ids,
    request_full_rebuild: vi.fn(),
    index_arrival: vi.fn(),
    set_ids_read: vi.fn(),
  };
});

import { use_category_inbox } from "@/hooks/use_category_inbox";
import { clear_category_row_cache } from "@/hooks/email_list_helpers/row_store";
import { clear_removed_items } from "@/services/removed_items";

import type { BulkActionResult } from "@/hooks/bulk_action_result";

interface SeenState {
  is_loading: boolean;
  ids: string[];
}

function render_hook(): {
  states: SeenState[];
  root: Root;
  api: { current: ReturnType<typeof use_category_inbox> | null };
} {
  const states: SeenState[] = [];
  const api: { current: ReturnType<typeof use_category_inbox> | null } = {
    current: null,
  };

  function Harness() {
    const r = use_category_inbox("primary", 0, true);

    api.current = r;
    states.push({
      is_loading: r.state.is_loading,
      ids: r.state.emails.map((email) => email.id),
    });

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  return { states, root, api };
}

async function flush(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));
    await Promise.resolve();
  });
}

function removal_result(ids: string[], failed_ids: string[] = []) {
  const removal = {
    ids,
    settle: vi.fn(() => ids.filter((id) => !failed_ids.includes(id))),
    undo: vi.fn(),
    redo: vi.fn(),
  };

  return {
    removal,
    result: {
      attempted_ids: ids,
      failed_ids,
      removal,
    } as BulkActionResult,
  };
}

describe("use_category_inbox bulk undo keeps the index in step", () => {
  beforeEach(() => {
    clear_category_row_cache();
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    mocks.page_ids = ["id1", "id2", "id3"];
    mocks.version = 0;
    mocks.reindex_ids.mockClear();
    mocks.index_remove.mockClear();
    mocks.bulk_delete.mockReset();
    mocks.bulk_archive.mockReset();
    clear_removed_items();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("puts deleted rows back in the index when the delete is undone", async () => {
    const { root, api } = render_hook();

    await flush();
    const { removal, result } = removal_result(["id1", "id2"]);

    mocks.bulk_delete.mockResolvedValue(result);

    let returned!: BulkActionResult;

    await act(async () => {
      returned = await api.current!.bulk_delete(["id1", "id2"]);
    });
    mocks.reindex_ids.mockClear();
    act(() => returned.removal!.undo());

    expect(removal.undo).toHaveBeenCalledTimes(1);
    expect(mocks.reindex_ids).toHaveBeenCalledWith(["id1", "id2"]);

    mocks.index_remove.mockClear();
    act(() => returned.removal!.redo());

    expect(removal.redo).toHaveBeenCalledTimes(1);
    expect(mocks.index_remove).toHaveBeenCalledWith(["id1", "id2"]);

    act(() => root.unmount());
  });

  it("puts archived rows back in the index when the archive is undone", async () => {
    const { root, api } = render_hook();

    await flush();
    const { result } = removal_result(["id1", "id3"]);

    mocks.bulk_archive.mockResolvedValue(result);

    let returned!: BulkActionResult;

    await act(async () => {
      returned = await api.current!.bulk_archive(["id1", "id3"]);
    });
    mocks.reindex_ids.mockClear();
    act(() => returned.removal!.undo());

    expect(mocks.reindex_ids).toHaveBeenCalledWith(["id1", "id3"]);

    act(() => root.unmount());
  });

  it("keeps rows whose archive failed in the index", async () => {
    const { root, api } = render_hook();

    await flush();
    const { result } = removal_result(["id1", "id2"], ["id2"]);

    mocks.bulk_archive.mockResolvedValue(result);

    await act(async () => {
      await api.current!.bulk_archive(["id1", "id2"]);
    });

    expect(mocks.reindex_ids).toHaveBeenCalledWith(["id2"]);

    act(() => root.unmount());
  });

  it("only restores the rows that were removed when part of a delete failed", async () => {
    const { root, api } = render_hook();

    await flush();
    const { result } = removal_result(["id1", "id2"], ["id2"]);

    mocks.bulk_delete.mockResolvedValue(result);

    let returned!: BulkActionResult;

    await act(async () => {
      returned = await api.current!.bulk_delete(["id1", "id2"]);
    });
    mocks.reindex_ids.mockClear();
    act(() => returned.removal!.undo());

    expect(mocks.reindex_ids).toHaveBeenCalledWith(["id1"]);

    act(() => root.unmount());
  });
});
