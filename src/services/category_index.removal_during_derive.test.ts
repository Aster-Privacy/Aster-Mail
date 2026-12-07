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

const gate = vi.hoisted(() => ({
  on: false,
  waiters: [] as Array<() => void>,
}));

vi.mock("@/lib/scheduling", async (import_original) => {
  const real = await import_original<typeof import("@/lib/scheduling")>();
  const wait = (): Promise<void> =>
    gate.on
      ? new Promise<void>((resolve) => gate.waiters.push(resolve))
      : real.yield_to_browser();

  return {
    ...real,
    yield_to_browser: wait,
    create_time_slicer: (budget_ms?: number) => {
      const slicer = real.create_time_slicer(budget_ms);

      return {
        should_yield: () => gate.on || slicer.should_yield(),
        yield: async () => {
          if (gate.on) return wait();

          return slicer.yield();
        },
      };
    },
  };
});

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

function flush(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function release_all(): Promise<void> {
  gate.on = false;
  while (gate.waiters.length > 0) {
    gate.waiters.shift()?.();
    await flush();
  }
}

describe("category_index removals during an async derive", () => {
  beforeEach(async () => {
    await release_all();
    install_fake_idb();
    idb_data.clear();
    list_mail_items.mockReset();
    list_mail_items.mockResolvedValue(many_primary_threads(1700));
    await clear_category_index();
  });

  it("drops ids a restarted derive put back into pages after their removal", async () => {
    await load_index(1700);

    const candidates = [
      ...get_page_ids("primary", 0, 50),
      ...get_page_ids("primary", 1, 50),
    ];
    const removed: string[] = [];
    let resurfaced: string[] = [];

    gate.on = true;
    for (let step = 0; step < 80 && resurfaced.length === 0; step += 1) {
      await flush();
      const listed = new Set(get_page_ids("primary", 0, 50));

      resurfaced = removed.filter((id) => listed.has(id));
      if (resurfaced.length > 0) break;

      const next = candidates[removed.length];

      removed.push(next);
      remove_ids([next]);
      gate.waiters.shift()?.();
    }

    expect(resurfaced.length).toBeGreaterThan(0);
    expect(get_category_total("primary")).toBeGreaterThan(
      1700 - removed.length,
    );

    remove_ids(resurfaced);

    const page = get_page_ids("primary", 0, 50);

    expect(page).toHaveLength(50);
    for (const id of removed) expect(page).not.toContain(id);
    expect(get_category_total("primary")).toBe(1700 - removed.length);

    await release_all();
    await wait_for_derived();

    expect(get_page_ids("primary", 0, 50)).toHaveLength(50);
    expect(get_category_total("primary")).toBe(1700 - removed.length);
  });
});
