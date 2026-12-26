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
import type { MailItem } from "@/services/api/mail";

import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: async (s: string) => s,
  secure_decrypt: async (s: string) => s,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
  on_vault_cleared: () => {},
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct1",
  accounts_storage_unreadable: () => false,
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: vi.fn(),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/services/mail_categorizer", () => ({
  CLASSIFIER_VERSION: 2,
  classify: () => "primary",
  CATEGORY_TABS: ["primary"],
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: async () => ({ subject: "x" }),
}));

import { list_mail_items } from "@/services/api/mail";
import {
  upsert_entries,
  sync_recent,
  get_index_entries,
  clear_category_index_memory,
} from "@/services/category_index";

const mocked_list = vi.mocked(list_mail_items);

function page_item(index: number, day: number): MailItem {
  const ts = `2026-07-${String(day).padStart(2, "0")}T00:00:00.000Z`;

  return {
    id: `new-${index}`,
    item_type: "received",
    encrypted_envelope: "e",
    envelope_nonce: "n",
    encrypted_metadata: "em",
    metadata_nonce: "mn",
    folder_token: "",
    is_external: false,
    is_archived: false,
    is_trashed: false,
    is_spam: false,
    created_at: ts,
    message_ts: ts,
  } as MailItem;
}

const idb_data = new Map<string, Map<string, unknown>>();

function idb_store(name: string): Map<string, unknown> {
  if (!idb_data.has(name)) idb_data.set(name, new Map());

  return idb_data.get(name)!;
}

function install_fake_idb(): void {
  const known = new Set<string>();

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

      tx.objectStore = (n: string) => ({
        put: (value: unknown, key: string) => {
          idb_store(n).set(key, value);
          setTimeout(() => (tx.oncomplete as (() => void) | null)?.(), 0);

          return {};
        },
        get: (key: string) => {
          const req: Record<string, unknown> = {
            onsuccess: null,
            onerror: null,
            result: idb_store(n).get(key),
          };

          setTimeout(
            () =>
              (req.onsuccess as ((e: unknown) => void) | null)?.({
                target: req,
              }),
            0,
          );

          return req;
        },
        clear: () => {
          idb_store(store_name).clear();
          setTimeout(() => (tx.oncomplete as (() => void) | null)?.(), 0);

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

    setTimeout(() => {
      (req.onupgradeneeded as ((e: unknown) => void) | null)?.({
        target: { result: db },
      });
      (req.onsuccess as ((e: unknown) => void) | null)?.({ target: req });
    }, 0);

    return req;
  };

  (globalThis as unknown as { indexedDB: unknown }).indexedDB = {
    open,
    deleteDatabase: () => ({}),
    cmp: () => 0,
    databases: async () => [],
  };
}

function server_item(index: number): MailItem {
  const ts = new Date(Date.UTC(2026, 6, 20) - index * 60000).toISOString();

  return { ...page_item(index, 10), created_at: ts, message_ts: ts };
}

const server = { failures: 0 };

function serve(count: number): void {
  const all = Array.from({ length: count }, (_, i) => server_item(i));

  mocked_list.mockImplementation((async (params: {
    ids?: string[];
    limit?: number;
    cursor?: string;
  }) => {
    if (params.ids) {
      const wanted = new Set(params.ids);

      return { data: { items: all.filter((item) => wanted.has(item.id)) } };
    }

    const start = Number(params.cursor ?? 0);

    if (start > 0 && server.failures > 0) {
      server.failures -= 1;

      return { error: "unavailable" };
    }

    const end = start + (params.limit ?? 50);
    const has_more = end < all.length;

    return {
      data: {
        items: all.slice(start, end),
        has_more,
        next_cursor: has_more ? String(end) : undefined,
      },
    };
  }) as never);
}

function seed(indices: number[]): void {
  upsert_entries(
    indices.map((i) => ({
      id: `new-${i}`,
      message_ts: server_item(i).message_ts as string,
      is_read: true,
      category: "primary" as const,
    })),
  );
}

function range(start: number, count: number): number[] {
  return Array.from({ length: count }, (_, i) => start + i);
}

function missing(count: number): number {
  const ids = range(0, count).map((i) => `new-${i}`);

  return count - get_index_entries(ids).length;
}

async function empty_index(): Promise<void> {
  mocked_list.mockResolvedValue({
    data: { items: [], has_more: false },
  } as never);
  await sync_recent();
  mocked_list.mockReset();
}

describe("category index head catch-up", () => {
  beforeEach(() => {
    install_fake_idb();
    idb_data.clear();
    clear_category_index_memory();
    localStorage.clear();
    mocked_list.mockReset();
    server.failures = 0;
  });

  it("indexes every new message when the newest page only partly overlaps", async () => {
    await empty_index();
    seed([...range(0, 10), ...range(400, 100)]);
    serve(500);

    await sync_recent();

    await vi.waitFor(() => expect(missing(400)).toBe(0), { timeout: 5000 });
  });

  it("resumes after a failed page on the next sync", async () => {
    await empty_index();
    seed([...range(0, 10), ...range(400, 100)]);
    serve(500);
    server.failures = 1;

    await sync_recent();
    await vi.waitFor(() => expect(server.failures).toBe(0));
    await sync_recent(false, true);

    await vi.waitFor(() => expect(missing(400)).toBe(0), { timeout: 5000 });
  });
});
