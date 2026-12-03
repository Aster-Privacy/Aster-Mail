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
}));

const list_mail_items = vi.fn();

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async () => null,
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

import {
  init_category_index,
  get_page_ids,
  remove_ids,
  remove_thread_entries,
  clear_category_index,
  get_category_total,
  wait_for_derived,
} from "@/services/category_index";

function many_primary_threads(count: number) {
  return {
    data: {
      items: Array.from({ length: count }, (_, i) => {
        const ts = new Date(
          Date.UTC(2026, 0, 1) + (count - i) * 60000,
        ).toISOString();

        return {
          id: `m${i + 1}`,
          item_type: "received",
          thread_token: `thread-${i + 1}`,
          message_ts: ts,
          created_at: ts,
          is_read: false,
          encrypted_envelope: "env",
          envelope_nonce: "nonce",
        };
      }),
      has_more: false,
      next_cursor: null,
    },
  };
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

async function load_index(expected: number): Promise<void> {
  await init_category_index();
  await vi.waitFor(() => expect(get_category_total("primary")).toBe(expected), {
    timeout: 20000,
    interval: 20,
  });
  await wait_for_derived();
}

describe("category_index pages after removals on a large index", () => {
  beforeEach(async () => {
    install_fake_idb();
    idb_data.clear();
    list_mail_items.mockReset();
    list_mail_items.mockResolvedValue(many_primary_threads(1700));
    await clear_category_index();
  });

  it("keeps full pages and exact totals after removals across pages", async () => {
    await load_index(1700);

    expect(get_category_total("primary")).toBe(1700);

    const first = get_page_ids("primary", 0, 50).slice(0, 9);

    remove_ids(first);
    await wait_for_derived();
    expect(get_page_ids("primary", 0, 50)).toHaveLength(50);
    expect(get_category_total("primary")).toBe(1691);

    const second = get_page_ids("primary", 1, 50).slice(0, 3);

    remove_ids(second);
    await wait_for_derived();

    const rest = get_page_ids("primary", 0, 50).slice(0, 41);

    remove_ids(rest);
    await wait_for_derived();

    expect(get_page_ids("primary", 0, 50)).toHaveLength(50);
    expect(get_page_ids("primary", 1, 50)).toHaveLength(50);
    expect(get_category_total("primary")).toBe(1700 - 9 - 3 - 41);
  });

  it("serves counts and pages that agree before the async derive finishes", async () => {
    await load_index(1700);

    remove_ids(get_page_ids("primary", 0, 50).slice(0, 9));

    const page = get_page_ids("primary", 0, 50);
    const total = get_category_total("primary");

    expect(page).toHaveLength(50);
    expect(total).toBe(1691);
  });

  it("drops whole threads from pages and totals before the async derive finishes", async () => {
    await load_index(1700);

    const head = get_page_ids("primary", 0, 50).slice(0, 4);

    for (const id of head) remove_thread_entries(`thread-${id.slice(1)}`);

    expect(get_page_ids("primary", 0, 50)).toHaveLength(50);
    expect(get_page_ids("primary", 0, 50)).not.toContain(head[0]);
    expect(get_category_total("primary")).toBe(1696);
  });
});
