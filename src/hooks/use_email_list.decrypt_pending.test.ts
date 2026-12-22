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
  raw_consumed: number;
}

const mocks = vi.hoisted(() => ({
  fetch_mail_from_api: vi.fn(),
  retry: (_ids: ReadonlySet<string>) => {},
  user: { id: "u1", email: "a@b.c" },
}));

vi.mock("@/services/list_snapshot_store", () => ({
  read_list_snapshot: vi.fn(async () => null),
  schedule_list_snapshot: vi.fn(),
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

vi.mock("@/hooks/email_list_cache", () => ({
  get_view_cache: () => undefined,
  set_view_cache: vi.fn(),
  invalidate_mail_cache: vi.fn(),
  clear_mail_cache: vi.fn(),
  remove_email_from_view_cache: vi.fn(),
  mark_view_stale: vi.fn(),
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

vi.mock("@/services/crypto/decrypt_readiness", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/decrypt_readiness")
  >()),
  on_pending_decrypt_retry: (listener: (ids: ReadonlySet<string>) => void) => {
    mocks.retry = listener;

    return () => {};
  },
}));

vi.mock("@/services/removed_items", () => ({
  drop_removed_after: (rows: unknown[]) => rows,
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

vi.mock("@/hooks/view_prefetch", () => ({
  PREFETCH_VIEWS: [],
  prefetch_views_when_idle: () => () => {},
  set_view_prefetch_context: () => {},
}));

import { use_email_list } from "@/hooks/use_email_list";

const PAGE_SIZE = 50;
const TOTAL = 150;

interface Seen {
  ids: string[];
  subjects: string[];
  is_loading: boolean;
  has_load_error: boolean;
  total: number;
}

type HookApi = ReturnType<typeof use_email_list>;

function page_rows(page: number) {
  return Array.from({ length: PAGE_SIZE }, (_, i) => ({
    id: `p${page}_${i}`,
    subject: `page ${page} row ${i}`,
    item_type: "received",
    is_read: true,
  }));
}

function page_result(page: number): FetchResult {
  return {
    emails: page_rows(page),
    total: TOTAL,
    has_more: (page + 1) * PAGE_SIZE < TOTAL,
    raw_consumed: PAGE_SIZE,
  };
}

function render_hook(view: string): {
  seen: Seen[];
  api: { current: HookApi | null };
  root: Root;
} {
  const seen: Seen[] = [];
  const api: { current: HookApi | null } = { current: null };

  function Harness() {
    const r = use_email_list(view);

    api.current = r;
    seen.push({
      ids: r.state.emails.map((email) => email.id),
      subjects: r.state.emails.map((email) => email.subject),
      is_loading: r.state.is_loading,
      has_load_error: r.state.has_load_error === true,
      total: r.state.total_messages,
    });

    return null;
  }

  const container = document.createElement("div");
  let root!: Root;

  act(() => {
    root = createRoot(container);
    root.render(createElement(Harness));
  });

  return { seen, api, root };
}

async function settle(): Promise<void> {
  for (let i = 0; i < 4; i++) {
    await act(async () => {
      await Promise.resolve();
      await new Promise((r) => setTimeout(r, 0));
    });
  }
  await act(async () => {
    await new Promise((r) => setTimeout(r, 2500));
  });
  for (let i = 0; i < 2; i++) {
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
  }
}

function sealed_result(page: number): FetchResult {
  const result = page_result(page);

  return {
    ...result,
    emails: page_rows(page).map((row) => ({
      ...row,
      subject: "",
      is_encrypted: true,
      is_decrypt_pending: true,
    })),
  };
}

describe("use_email_list rows that are still being decrypted", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    mocks.fetch_mail_from_api.mockReset();
  });

  it("keeps the readable rows when a reload comes back sealed", async () => {
    mocks.fetch_mail_from_api.mockImplementation(async () => page_result(0));
    const { seen, api, root } = render_hook("archive");

    await settle();
    expect(seen.at(-1)!.subjects[0]).toBe("page 0 row 0");

    mocks.fetch_mail_from_api.mockImplementation(async () => sealed_result(0));
    const shown_before = seen.length;

    await act(async () => {
      await api.current!.fetch_page(0, PAGE_SIZE, { force: true });
    });
    await settle();

    expect(
      seen.slice(shown_before).filter((frame) => frame.subjects.includes("")),
    ).toEqual([]);

    act(() => root.unmount());
  });

  it("fills sealed rows in place, without a loading state in between", async () => {
    mocks.fetch_mail_from_api.mockImplementation(async () => sealed_result(0));
    const { seen, root } = render_hook("archive");

    await settle();
    expect(seen.at(-1)!.ids).toHaveLength(PAGE_SIZE);

    mocks.fetch_mail_from_api.mockImplementation(async () => page_result(0));
    const shown_before = seen.length;

    await act(async () => {
      mocks.retry(new Set(["p0_0"]));
    });
    await settle();

    const later = seen.slice(shown_before);

    expect(seen.at(-1)!.subjects[0]).toBe("page 0 row 0");
    expect(later.some((frame) => frame.is_loading)).toBe(false);
    expect(later.some((frame) => frame.ids.length === 0)).toBe(false);

    act(() => root.unmount());
  });
});
