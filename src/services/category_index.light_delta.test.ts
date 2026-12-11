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

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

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
const sync_mail_items = vi.fn();

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
  sync_mail_items: (...args: unknown[]) => sync_mail_items(...args),
}));

const decrypt_mail_metadata = vi.fn(async (blob: string) =>
  blob.startsWith("pinned:")
    ? { category: blob.slice("pinned:".length), category_pinned: true }
    : null,
);

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: (blob: string) => decrypt_mail_metadata(blob),
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/services/mail_categorizer", () => ({
  CLASSIFIER_VERSION: 2,
  classify: (
    envelope: { from?: { email?: string } },
    metadata: { category?: string; category_pinned?: boolean } | null,
    options?: { rule_category?: string | null },
  ) =>
    metadata?.category_pinned && metadata.category
      ? metadata.category
      : envelope.from?.email === "friends@social.example"
        ? "social"
        : (options?.rule_category ?? "primary"),
  is_locked_to_primary: () => false,
  CATEGORY_TABS: ["primary", "social", "promotions"],
}));

const decrypt_envelope = vi.fn(async (blob: string, _nonce: string) => ({
  subject: "Subject",
  from: {
    name: "Sender",
    email: blob.endsWith("-S")
      ? "friends@social.example"
      : "sender@example.com",
  },
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: (blob: string, nonce: string) =>
    decrypt_envelope(blob, nonce),
}));

import {
  sync_recent,
  build_index,
  start_event_listeners,
  clear_category_index,
  get_index_entries,
  envelope_fetch_idle,
} from "@/services/category_index";

const ENVELOPE_TAIL_MS = 5_000;
const LOAD_MARGIN_MS = 1_500;
const LIGHT_PAGE = 25;

interface ServerState {
  items: Map<string, MailItem>;
  deleted: string[];
  changed: string[];
}

interface CallLog {
  kind: "list" | "ids" | "sync";
  envelopes: boolean;
  ids: number;
  started: number;
  ended: number;
}

const calls: CallLog[] = [];
let in_flight_ids = 0;
let max_in_flight_ids = 0;
let rtt_ms = 0;
let tail_ms = 0;

function make_item(index: number, overrides: Partial<MailItem> = {}): MailItem {
  const ts = new Date(Date.UTC(2026, 6, 1) + index * 60_000).toISOString();

  return {
    id: `m${index}`,
    item_type: "received",
    encrypted_envelope: `env-${index}`,
    envelope_nonce: `nonce-${index}`,
    encrypted_metadata: "plain",
    metadata_nonce: `meta-nonce-${index}`,
    folder_token: "",
    is_external: false,
    is_archived: false,
    is_trashed: false,
    is_spam: false,
    is_read: false,
    is_pinned: false,
    created_at: ts,
    message_ts: ts,
    ...overrides,
  } as MailItem;
}

function shape(item: MailItem, envelopes: boolean): MailItem {
  return envelopes ? item : { ...item, encrypted_envelope: "" };
}

async function travel(envelopes: boolean): Promise<void> {
  const cost = rtt_ms + (envelopes ? tail_ms : 0);

  if (cost > 0) await new Promise((resolve) => setTimeout(resolve, cost));
}

function serve(state: ServerState): void {
  list_mail_items.mockImplementation(
    async (
      params: {
        ids?: string[];
        include_envelope?: boolean;
        limit?: number;
        cursor?: string;
      } = {},
    ) => {
      const envelopes = params.include_envelope !== false;
      const log: CallLog = {
        kind: params.ids ? "ids" : "list",
        envelopes,
        ids: params.ids?.length ?? 0,
        started: Date.now(),
        ended: 0,
      };

      calls.push(log);
      if (params.ids) {
        in_flight_ids += 1;
        max_in_flight_ids = Math.max(max_in_flight_ids, in_flight_ids);
      }
      await travel(envelopes);
      if (params.ids) in_flight_ids -= 1;
      log.ended = Date.now();

      const inbox = Array.from(state.items.values())
        .filter((i) => !i.is_archived && !i.is_trashed && !i.is_spam)
        .sort((a, b) => b.message_ts!.localeCompare(a.message_ts!));
      const offset = Number(params.cursor ?? 0);
      const end = offset + (params.limit ?? LIGHT_PAGE);
      const picked = params.ids
        ? params.ids
            .map((id) => state.items.get(id))
            .filter((i): i is MailItem => !!i)
        : inbox.slice(offset, end);
      const has_more = !params.ids && inbox.length > end;

      return {
        data: {
          items: picked.map((i) => shape(i, envelopes)),
          has_more,
          ...(has_more ? { next_cursor: String(end) } : {}),
        },
      };
    },
  );
  sync_mail_items.mockImplementation(
    async (params: { include_envelope?: boolean; since?: string } = {}) => {
      const envelopes = params.include_envelope !== false;
      const log: CallLog = {
        kind: "sync",
        envelopes,
        ids: 0,
        started: Date.now(),
        ended: 0,
      };

      calls.push(log);
      await travel(envelopes);
      log.ended = Date.now();

      const items = params.since
        ? state.changed
            .map((id) => state.items.get(id))
            .filter((i): i is MailItem => !!i)
        : [];

      return {
        data: {
          items: items.map((i) => shape(i, envelopes)),
          has_more: false,
          sync_token: new Date().toISOString(),
          deleted_ids: params.since ? state.deleted : [],
        },
      };
    },
  );
}

async function settle(): Promise<void> {
  for (let i = 0; i < 10; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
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

function mailbox(count: number): ServerState {
  const items = new Map<string, MailItem>();

  for (let i = 0; i < count; i += 1) items.set(`m${i}`, make_item(i));

  return { items, deleted: [], changed: [] };
}

async function prime(state: ServerState): Promise<void> {
  rtt_ms = 0;
  tail_ms = 0;
  serve(state);
  await build_index({ force: true });
  await sync_recent(false, true);
  await envelope_fetch_idle();
  await settle();
  calls.length = 0;
  in_flight_ids = 0;
  max_in_flight_ids = 0;
}

async function timed_refresh(): Promise<number> {
  const started = Date.now();

  await sync_recent(false, true);

  return Date.now() - started;
}

describe.each([300, 1_000])("light delta refresh at %i ms RTT", (rtt) => {
  beforeEach(async () => {
    install_fake_idb();
    idb_data.clear();
    localStorage.clear();
    list_mail_items.mockReset();
    sync_mail_items.mockReset();
    serve(mailbox(0));
    await clear_category_index();
    start_event_listeners();
    calls.length = 0;
  });

  it("refreshes a known inbox without fetching any envelope", async () => {
    const state = mailbox(40);

    await prime(state);
    state.items.set("m39", { ...state.items.get("m39")!, is_read: true });
    state.changed = ["m39"];
    rtt_ms = rtt;
    tail_ms = ENVELOPE_TAIL_MS;

    const elapsed = await timed_refresh();

    expect(calls.filter((c) => c.envelopes)).toEqual([]);
    expect(elapsed).toBeLessThan(2 * rtt + LOAD_MARGIN_MS);
    expect(get_index_entries(["m39"])[0]?.is_read).toBe(true);
    expect(get_index_entries(["m0"])).toHaveLength(1);
  }, 60_000);

  it("removes moved and deleted mail from the light delta", async () => {
    const state = mailbox(40);

    await prime(state);
    state.items.set("m38", { ...state.items.get("m38")!, is_archived: true });
    state.items.delete("m10");
    state.changed = ["m38"];
    state.deleted = ["m10"];
    rtt_ms = rtt;
    tail_ms = ENVELOPE_TAIL_MS;

    await timed_refresh();

    expect(get_index_entries(["m38", "m10"])).toEqual([]);
    expect(calls.filter((c) => c.envelopes)).toEqual([]);
  }, 60_000);

  it("keeps shown rows while new mail fetches its envelopes in small batches", async () => {
    const state = mailbox(30);

    await prime(state);

    const shown = Array.from({ length: 30 }, (_, i) => `m${i}`);
    const fresh: string[] = [];

    for (let i = -60; i < 0; i += 1) {
      state.items.set(`m${i}`, make_item(i));
      fresh.push(`m${i}`);
    }
    for (let i = 30; i < 33; i += 1) {
      state.items.set(`m${i}`, make_item(i));
      fresh.push(`m${i}`);
    }
    state.changed = fresh;
    rtt_ms = rtt;
    tail_ms = ENVELOPE_TAIL_MS;

    const elapsed = await timed_refresh();

    expect(elapsed).toBeLessThan(2 * rtt + 700 + LOAD_MARGIN_MS);
    expect(get_index_entries(shown)).toHaveLength(shown.length);

    await envelope_fetch_idle();
    await settle();

    const id_calls = calls.filter((c) => c.kind === "ids");

    expect(get_index_entries(fresh)).toHaveLength(fresh.length);
    expect(get_index_entries(shown)).toHaveLength(shown.length);
    expect(id_calls.length).toBeGreaterThan(0);
    expect(Math.max(...id_calls.map((c) => c.ids))).toBeLessThanOrEqual(25);
    expect(max_in_flight_ids).toBe(1);
    expect(calls.filter((c) => c.kind !== "ids" && c.envelopes)).toEqual([]);
  }, 60_000);
});

describe("new mail when a request stalls or fails", () => {
  type ListParams = { ids?: string[]; include_envelope?: boolean };

  let state: ServerState;

  function intercept(
    matches: (params: ListParams) => boolean,
    answer: () => Promise<unknown>,
  ): void {
    const serve_normally = list_mail_items.getMockImplementation()!;
    let used = false;

    list_mail_items.mockImplementation((params: ListParams = {}) => {
      if (used || !matches(params)) return serve_normally(params);
      used = true;

      return answer();
    });
  }

  beforeEach(async () => {
    install_fake_idb();
    idb_data.clear();
    localStorage.clear();
    list_mail_items.mockReset();
    sync_mail_items.mockReset();
    serve(mailbox(0));
    await clear_category_index();
    start_event_listeners();
    state = mailbox(40);
    await prime(state);
    state.items.set("m40", make_item(40));
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
  });

  afterEach(async () => {
    await vi.advanceTimersByTimeAsync(60_000);
    vi.useRealTimers();
  });

  it("brings new mail in on the next refresh while an older batch hangs", async () => {
    intercept(
      (params) => !!params.ids,
      () => new Promise(() => {}),
    );
    void sync_recent(false, true);
    await vi.advanceTimersByTimeAsync(3_000);
    expect(get_index_entries(["m40"])).toHaveLength(0);

    void sync_recent(false, true);
    await vi.advanceTimersByTimeAsync(1_500);

    state.items.set("m41", make_item(41));
    void sync_recent(false, true);
    await vi.advanceTimersByTimeAsync(3_000);

    expect(get_index_entries(["m41"])).toHaveLength(1);
  });

  it("fetches a failed batch again without another refresh", async () => {
    intercept(
      (params) => !!params.ids,
      async () => ({ error: "unavailable" }),
    );
    void sync_recent(false, true);
    await vi.advanceTimersByTimeAsync(4_000);

    expect(get_index_entries(["m40"])).toHaveLength(1);
  });

  it("gives up on a hung batch and fetches it again", async () => {
    intercept(
      (params) => !!params.ids,
      () => new Promise(() => {}),
    );
    void sync_recent(false, true);
    await vi.advanceTimersByTimeAsync(14_000);

    expect(get_index_entries(["m40"])).toHaveLength(1);
  });

  it("reports a failed check and repeats it within seconds", async () => {
    intercept(
      (params) => !params.ids,
      async () => ({ error: "unavailable" }),
    );
    const outcome = sync_recent(false, true);

    await vi.advanceTimersByTimeAsync(6_000);

    expect(get_index_entries(["m40"])).toHaveLength(1);
    expect((await outcome).ok).toBe(false);
  });
});
