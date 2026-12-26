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
import { createElement, act, useLayoutEffect, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

const server = vi.hoisted(() => ({
  total: 0,
  trashed: new Set<string>(),
  gone: new Set<string>(),
  trash_delay: 0,
  list_delay: 0,
  paged: false,
  thread_size: 1,
}));

const wait = vi.hoisted(
  () => (ms: number) => new Promise<void>((r) => setTimeout(r, ms)),
);

function make_item(n: number) {
  const ts = new Date(
    Date.UTC(2026, 0, 1) + (server.total - n) * 60000,
  ).toISOString();

  return {
    id: `m${n}`,
    item_type: "received",
    thread_token: `thread-${thread_of(n)}`,
    message_ts: ts,
    created_at: ts,
    is_read: true,
    is_trashed: server.trashed.has(`m${n}`),
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
  };
}

function thread_of(n: number): number {
  return Math.floor((n - 1) / server.thread_size);
}

function thread_members(thread: number): number[] {
  const first = thread * server.thread_size + 1;
  const members: number[] = [];

  for (let n = first; n < first + server.thread_size; n += 1) {
    if (n <= server.total) members.push(n);
  }

  return members;
}

function live_messages(): string[] {
  const ids: string[] = [];

  for (let n = 1; n <= server.total; n += 1) {
    if (!server.trashed.has(`m${n}`) && !server.gone.has(`m${n}`)) {
      ids.push(`m${n}`);
    }
  }

  return ids;
}

function live_ids(): string[] {
  const seen = new Set<number>();
  const ids: string[] = [];

  for (const id of live_messages()) {
    const thread = thread_of(Number(id.slice(1)));

    if (seen.has(thread)) continue;
    seen.add(thread);
    ids.push(id);
  }

  return ids;
}

function live_in_thread(n: number): number {
  return thread_members(thread_of(n)).filter(
    (m) => !server.trashed.has(`m${m}`) && !server.gone.has(`m${m}`),
  ).length;
}

const list_mail_items = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/mail", async (original) => ({
  ...(await original<object>()),
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
  get_thread_messages: async (token: string) => {
    const thread = Number(token.replace("thread-", ""));
    const messages = thread_members(thread)
      .filter((n) => !server.gone.has(`m${n}`))
      .map(make_item);

    return {
      data: { messages, thread: { message_count: messages.length } },
    };
  },
  sync_mail_items: async () => ({
    data: {
      items: Array.from(server.trashed, (id) => make_item(Number(id.slice(1)))),
      deleted_ids: [],
      has_more: false,
      next_cursor: null,
      sync_token: new Date().toISOString(),
    },
  }),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: async (s: string) => s,
  secure_decrypt: async (s: string) => s,
}));

vi.mock("@/services/crypto/memory_key_store", async (original) => ({
  ...(await original<object>()),
  has_passphrase_in_memory: () => true,
  has_vault_in_memory: () => true,
  on_keys_ready: () => () => {},
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/account_manager", async (original) => ({
  ...(await original<object>()),
  get_current_account_id: async () => "acct1",
}));

vi.mock("@/services/crypto/mail_metadata", async (original) => ({
  ...(await original<object>()),
  decrypt_mail_metadata: async () => null,
  update_item_metadata: async () => ({ success: true }),
  bulk_update_metadata_by_ids: async (ids: string[]) => {
    await wait(server.trash_delay);
    for (const id of ids) server.trashed.add(id);

    return { failed_ids: [] };
  },
}));

vi.mock("@/services/api/archive", async (original) => ({
  ...(await original<object>()),
  batched_archive: async (ids: string[]) => {
    await wait(server.trash_delay);
    for (const id of ids) server.trashed.add(id);

    return { succeeded_ids: ids, failed_ids: [] };
  },
  batch_archive: async (data: { ids: string[] }) => {
    await wait(server.trash_delay);
    for (const id of data.ids) server.trashed.add(id);

    return { data: { success: true } };
  },
}));

vi.mock("@/services/trash_state", () => ({
  set_thread_trashed: async () => {},
  set_threads_trashed: async (targets: { thread_token: string }[]) => {
    await wait(server.trash_delay);
    for (const target of targets) {
      const thread = Number(target.thread_token.replace("thread-", ""));

      for (const n of thread_members(thread)) server.trashed.add(`m${n}`);
    }

    return { failed_tokens: [] };
  },
}));

vi.mock("@/services/mail_categorizer", async (original) => ({
  ...(await original<object>()),
  CLASSIFIER_VERSION: 2,
  classify: () => "primary",
  CATEGORY_TABS: ["primary"],
}));

vi.mock("@/hooks/email_list_helpers/decrypt", async (original) => ({
  ...(await original<object>()),
  decrypt_envelope: async () => ({ subject: "x" }),
}));

vi.mock("@/hooks/email_list_helpers/fetch_ids", () => ({
  fetch_mail_by_ids_reconciled: async (ids: string[]) => {
    const response = await list_mail_items({ ids });
    const returned = new Set(
      response.data.items.map((item: { id: string }) => item.id),
    );

    return {
      emails: response.data.items.map((item: ReturnType<typeof make_item>) => ({
        ...item,
        raw_timestamp: item.message_ts,
        timestamp: item.message_ts,
        thread_message_count: Math.max(
          1,
          live_in_thread(Number(item.id.slice(1))),
        ),
      })),
      missing_ids: ids.filter((id) => !returned.has(id)),
      unrenderable_ids: [],
      request_ok: true,
    };
  },
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_inbox: vi.fn(),
  adjust_stats_trash: vi.fn(),
  adjust_stats_sent: vi.fn(),
  adjust_stats_archived: vi.fn(),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/use_email_list_actions", () => ({
  use_email_list_actions: () => ({}),
}));

vi.mock("@/contexts/auth_context", () => {
  const value = { has_keys: true, user: { email: "a@b.c" } };

  return { use_auth: () => value };
});

vi.mock("@/contexts/preferences_context", () => {
  const value = {
    preferences: {
      date_format: "iso",
      time_format: "24h",
      conversation_grouping: true,
    },
  };

  return { use_preferences: () => value };
});

import { use_category_inbox } from "@/hooks/use_category_inbox";
import { clear_category_row_cache } from "@/hooks/email_list_helpers/row_store";
import { clear_removed_items } from "@/services/removed_items";
import { emit_mail_items_removed } from "@/hooks/mail_events";
import {
  clear_category_index,
  get_category_total,
  init_category_index,
  wait_for_derived,
} from "@/services/category_index";

const idb_data = new Map<string, Map<string, unknown>>();

function idb_store(name: string): Map<string, unknown> {
  if (!idb_data.has(name)) idb_data.set(name, new Map());

  return idb_data.get(name)!;
}

function install_fake_idb(): void {
  const known = new Set<string>();
  const later = (run: () => void) => setTimeout(run, 0);

  const make_db = () => ({
    objectStoreNames: { contains: (n: string) => known.has(n) },
    createObjectStore: (n: string) => {
      known.add(n);

      return {};
    },
    transaction: (store_name: string) => {
      const tx: Record<string, unknown> = {
        oncomplete: null,
        onerror: null,
        error: null,
      };
      const done = () =>
        later(() => (tx.oncomplete as (() => void) | null)?.());

      tx.objectStore = (n: string) => ({
        put: (value: unknown, key: string) => {
          idb_store(n).set(key, value);
          done();

          return {};
        },
        delete: (key: string) => {
          idb_store(n).delete(key);
          done();

          return {};
        },
        get: (key: string) => {
          const req: Record<string, unknown> = {
            onsuccess: null,
            onerror: null,
            result: idb_store(n).get(key),
          };

          later(() =>
            (req.onsuccess as ((e: unknown) => void) | null)?.({ target: req }),
          );

          return req;
        },
        clear: () => {
          idb_store(store_name).clear();
          done();

          return {};
        },
      });

      return tx;
    },
    close: () => {},
  });

  const open = () => {
    const db = make_db();
    const req: Record<string, unknown> = {
      onsuccess: null,
      onerror: null,
      onupgradeneeded: null,
      result: db,
    };

    later(() => {
      (req.onupgradeneeded as ((e: unknown) => void) | null)?.({
        target: { result: db },
      });
      (req.onsuccess as ((e: unknown) => void) | null)?.({ target: req });
    });

    return req;
  };

  (globalThis as unknown as { indexedDB: unknown }).indexedDB = {
    open,
    deleteDatabase: () => ({}),
    cmp: () => 0,
    databases: async () => [],
  };
}

type Api = ReturnType<typeof use_category_inbox>;

const view: {
  api: Api | null;
  go: (page: number) => void;
  painted: number[];
} = { api: null, go: () => {}, painted: [] };

function Harness() {
  const [page, set_page] = useState(0);
  const inbox = use_category_inbox("primary", page, true);
  const previous = useRef(0);

  view.api = inbox;
  view.go = set_page;
  if (inbox.state.emails.length > 0) {
    view.painted.push(inbox.state.emails.length);
  }

  useLayoutEffect(() => {
    if (previous.current === page) return;
    previous.current = page;
    void inbox.fetch_page(page, 50, { force: true, silent: true });
  }, [page, inbox.fetch_page]);

  return null;
}

async function settle(ms = 150): Promise<void> {
  await act(async () => {
    await wait(ms);
    await wait_for_derived();
    await wait(50);
  });
}

function shown(): string[] {
  return view.api!.state.emails.map((email) => email.id);
}

function expected(page: number): string[] {
  return live_ids().slice(page * 50, page * 50 + 50);
}

async function delete_rows(count: number, ms?: number): Promise<void> {
  const ids = shown().slice(0, count);

  await act(async () => {
    void view.api!.bulk_delete(ids, { conversation_grouping: true });
  });
  await settle(ms);
}

async function archive_rows(count: number): Promise<void> {
  const ids = shown().slice(0, count);

  await act(async () => {
    void view.api!.bulk_archive(ids);
  });
  await settle();
}

async function move_rows(count: number): Promise<void> {
  const ids = shown().slice(0, count);
  const moved = ids.flatMap((id) =>
    thread_members(thread_of(Number(id.slice(1)))).map((n) => `m${n}`),
  );

  await act(async () => {
    await wait(server.trash_delay);
    for (const id of moved) server.trashed.add(id);
    emit_mail_items_removed({ ids: moved });
  });
  await settle();
}

function drop_on_server(page: number, count: number): void {
  for (const id of expected(page).slice(5, 5 + count)) {
    for (const n of thread_members(thread_of(Number(id.slice(1))))) {
      server.gone.add(`m${n}`);
    }
  }
}

async function go_to(page: number): Promise<void> {
  await act(async () => view.go(page));
  await settle();
  await vi.waitFor(() => expect(shown()).toEqual(expected(page)), {
    timeout: 15000,
    interval: 50,
  });
}

let root: Root;

async function mount(total: number): Promise<void> {
  server.total = total;
  list_mail_items.mockImplementation(
    async (params: { ids?: string[]; limit?: number; cursor?: string }) => {
      await wait(server.list_delay);
      if (params.ids) {
        return {
          data: {
            items: params.ids
              .filter((id) => !server.gone.has(id))
              .map((id) => make_item(Number(id.slice(1)))),
          },
        };
      }

      const after = Number(params.cursor ?? 0);
      const rest = live_messages().filter((id) => Number(id.slice(1)) > after);
      const page = server.paged ? rest.slice(0, params.limit ?? 50) : rest;
      const items = page.map((id) => make_item(Number(id.slice(1))));
      const has_more = page.length < rest.length;

      return {
        data: {
          items,
          has_more,
          next_cursor: has_more ? page[page.length - 1].slice(1) : null,
        },
      };
    },
  );
  await init_category_index();
  await vi.waitFor(
    () => expect(get_category_total("primary")).toBe(live_ids().length),
    {
      timeout: 20000,
      interval: 20,
    },
  );
  await wait_for_derived();
  await act(async () => {
    root = createRoot(document.createElement("div"));
    root.render(createElement(Harness));
  });
  await settle(300);
}

describe.each([
  ["a small index", 180, false, 1],
  ["a large index", 1700, false, 1],
  ["a small paged mailbox", 180, true, 1],
  ["a large paged mailbox", 1700, true, 1],
  ["a small threaded index", 360, false, 2],
  ["a large threaded index", 3400, false, 2],
])(
  "category pages after deleting across pages on %s",
  (_name, total, paged, thread_size) => {
    beforeEach(async () => {
      (
        globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
      ).IS_REACT_ACT_ENVIRONMENT = true;
      install_fake_idb();
      idb_data.clear();
      server.trashed.clear();
      server.gone.clear();
      server.trash_delay = 20;
      server.list_delay = 5;
      server.paged = paged;
      server.thread_size = thread_size;
      localStorage.clear();
      clear_category_row_cache();
      clear_removed_items();
      await clear_category_index();
    });

    afterEach(async () => {
      await act(async () => root.unmount());
    });

    const check = (page: number) => {
      expect(shown()).toEqual(expected(page));
      expect(view.api!.state.total_messages).toBe(live_ids().length);
      expect(get_category_total("primary")).toBe(live_ids().length);
    };

    it("refills page one after partial deletes on both pages", async () => {
      await mount(total);
      check(0);
      await delete_rows(10);
      check(0);
      await go_to(1);
      check(1);
      await delete_rows(10);
      check(1);
      await go_to(0);
      check(0);
      await delete_rows(50);
      check(0);
    }, 60000);

    it("refills page two after the whole page is deleted", async () => {
      await mount(total);
      await go_to(1);
      await delete_rows(50);
      check(1);
      await go_to(0);
      check(0);
      await delete_rows(20);
      check(0);
    }, 60000);

    it.each([0, 1, 5, 20, 100])(
      "stays on page two when the delete finishes %i ms in, before the refill",
      async (trash_delay) => {
        await mount(total);
        await go_to(1);
        server.trash_delay = trash_delay;
        server.list_delay = 150;
        await delete_rows(50, 800);
        await vi.waitFor(() => check(1), { timeout: 15000, interval: 50 });
      },
      60000,
    );

    it.each([300, 600])(
      "stays on page two when the delete finishes %i ms in, after the refill",
      async (trash_delay) => {
        await mount(total);
        await go_to(1);
        server.trash_delay = trash_delay;
        server.list_delay = 150;
        await delete_rows(50, 800);
        await vi.waitFor(() => check(1), { timeout: 15000, interval: 50 });
      },
      60000,
    );

    it("refills when deletes overlap a slow server", async () => {
      server.trash_delay = 600;
      server.list_delay = 100;
      await mount(total);
      await delete_rows(5, 30);
      await delete_rows(5, 30);
      await go_to(1);
      await delete_rows(5, 30);
      await go_to(0);
      await delete_rows(20, 30);
      await settle(2000);
      check(0);
      await delete_rows(50, 30);
      await settle(2000);
      check(0);
    }, 60000);

    it("refills pages after archiving and moving across pages", async () => {
      await mount(total);
      await archive_rows(10);
      check(0);
      await go_to(1);
      await move_rows(10);
      check(1);
      await go_to(0);
      await archive_rows(7);
      check(0);
      await move_rows(12);
      check(0);
    }, 60000);

    it("refills a page when the server no longer has some of its rows", async () => {
      await mount(total);
      await delete_rows(9);
      await go_to(1);
      await delete_rows(3);
      drop_on_server(0, 4);
      await go_to(0);
      await settle(4000);
      check(0);
      await delete_rows(9);
      check(0);
    }, 60000);

    it("paints only full pages when many rows left the server", async () => {
      await mount(total);
      drop_on_server(1, 30);
      view.painted = [];
      await go_to(1);
      expect(Math.min(...view.painted)).toBe(50);
    }, 60000);

    it("keeps pages full after the background resync", async () => {
      await mount(total);
      await delete_rows(10);
      await go_to(1);
      await delete_rows(10);
      await go_to(0);
      await delete_rows(30);
      await settle(6000);
      check(0);
    }, 60000);
  },
);
