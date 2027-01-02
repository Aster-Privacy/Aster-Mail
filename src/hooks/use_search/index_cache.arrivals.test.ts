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
import type { CachedIndex } from "./types";

import { describe, it, expect, beforeEach, vi } from "vitest";

const { store, writes, server, roster } = vi.hoisted(() => ({
  roster: {
    account_ids: ["account-1"] as string[],
    current: "account-1" as string | null,
    unreadable: false,
  },
  store: new Map<string, unknown>(),
  writes: {
    chunk: 0,
    total: 0,
    on_chunk: null as (() => void) | null,
  },
  server: {
    mailbox: [] as MailItem[],
    envelope_decrypts: 0,
    hold_refresh: null as Promise<void> | null,
    list_calls: 0,
  },
}));

vi.mock("@/services/crypto/encrypted_storage", () => ({
  encrypted_set: async (key: string, value: unknown) => {
    writes.total++;
    if (key.includes("_chunk_")) {
      writes.chunk++;
      writes.on_chunk?.();
    }
    store.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_set_plaintext: async (key: string, plaintext: Uint8Array) => {
    writes.total++;
    if (key.includes("_chunk_")) {
      writes.chunk++;
      writes.on_chunk?.();
    }
    store.set(key, JSON.parse(new TextDecoder().decode(plaintext)));
  },
  encrypted_get: async (key: string) => store.get(key) ?? null,
  encrypted_list_keys: async () => [...store.keys()],
  secure_overwrite_and_delete: async (key: string) => {
    store.delete(key);
  },
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
  get_derived_encryption_key: () => new Uint8Array(32),
}));
vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => {},
}));
vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => roster.current,
  get_all_accounts: async () => {
    if (roster.unreadable) throw new Error("roster unreadable");

    return roster.account_ids.map((id) => ({ id }));
  },
}));
vi.mock("@/services/api/mail", () => ({
  list_encrypted_mail_items: async ({
    cursor,
    limit,
  }: {
    cursor?: string;
    limit: number;
  }) => {
    server.list_calls++;
    if (server.hold_refresh && limit > 100) await server.hold_refresh;

    const start = cursor ? Number(cursor) : 0;
    const end = start + limit;

    return {
      data: {
        items: server.mailbox.slice(start, end),
        next_cursor: end < server.mailbox.length ? String(end) : undefined,
      },
    };
  },
  list_mail_items: async ({ ids }: { ids: string[] }) => ({
    data: { items: server.mailbox.filter((item) => ids.includes(item.id)) },
  }),
}));
vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async () => null,
  extract_metadata_from_server: (
    _decrypted: unknown,
    server_fields: Record<string, unknown>,
  ) => ({ ...server_fields }),
}));
vi.mock("@/hooks/use_search/envelope", () => ({
  decrypt_envelope_for_search: async (
    _envelope: string,
    _nonce: string,
    id: string,
  ) => {
    server.envelope_decrypts++;

    return {
      subject: `Subject ${id}`,
      body_text: `body words of ${id}`,
      body_html: "",
      from: { name: `Sender ${id}`, email: `${id}@sender.example` },
      to: [],
      cc: [],
      bcc: [],
      sent_at: "2026-01-01T00:00:00Z",
    };
  },
  reset_legacy_migration_state: () => {},
}));
vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: (items: MailItem[]) =>
    items.filter((item) => item.folder_token !== "locked"),
}));
vi.mock("@/services/search/index_total", () => ({
  fetch_mailbox_index_total: async () => server.mailbox.length,
  settle_within: <T>(promise: Promise<T>) => promise,
}));

import {
  acquire_search_index,
  apply_meta,
  build_search_index,
  check_index_arrivals,
  clear_search_index,
  hydrate_snapshot_index,
  mark_search_index_stale,
  pending_arrivals_check,
  reset_index_cache,
} from "./index_cache";
import * as index_cache from "./index_cache";
import { matches_query } from "./matching";

import { SNAPSHOT_CHUNK_SIZE } from "@/services/search_index_store";

const user_email = "user@example.com";
const MAILBOX_SIZE = SNAPSHOT_CHUNK_SIZE + 100;

function make_item(n: number): MailItem {
  return {
    id: `msg-${n}`,
    item_type: "received",
    encrypted_envelope: "ciphertext-envelope",
    envelope_nonce: "nonce",
    encrypted_metadata: `encrypted-metadata-${n}`,
    metadata_nonce: "meta-nonce",
    folder_token: "inbox",
    is_external: true,
    is_read: false,
    created_at: "2026-01-01T00:00:00Z",
    message_ts: "2026-01-01T00:00:00Z",
  } as MailItem;
}

function find(index: CachedIndex | null, term: string): string[] {
  return (index?.items ?? [])
    .filter((item) => {
      const entry = index!.decrypted.get(item.id);

      return (
        !!entry &&
        matches_query(
          [term],
          [],
          entry.envelope,
          entry.metadata,
          item,
          undefined,
          undefined,
          true,
          entry.search_body_text,
          entry.haystack,
        )
      );
    })
    .map((item) => item.id);
}

async function rebuilt(): Promise<void> {
  while (index_cache.index_build_promise) {
    await index_cache.index_build_promise.catch(() => null);
  }
}

describe("mail that arrives after the index was built", () => {
  let release: () => void = () => {};

  beforeEach(async () => {
    await clear_search_index();
    store.clear();
    server.hold_refresh = null;
    server.mailbox = Array.from({ length: MAILBOX_SIZE }, (_, n) =>
      make_item(n),
    );
    await build_search_index(user_email, true);
    await rebuilt();
    server.list_calls = 0;
  });

  function hold_refresh(): void {
    server.hold_refresh = new Promise((resolve) => {
      release = () => {
        server.hold_refresh = null;
        resolve();
      };
    });
  }

  it("is found by address, name, subject and body before the full refresh ends", async () => {
    hold_refresh();
    server.mailbox.unshift(make_item(90001));
    mark_search_index_stale();
    await acquire_search_index(user_email, true);

    try {
      await vi.waitFor(() =>
        expect(
          find(index_cache.cached_index, "msg-90001@sender.example"),
        ).toEqual(["msg-90001"]),
      );
      for (const term of ["sender msg-90001", "subject msg-90001"]) {
        expect(find(index_cache.cached_index, term)).toEqual(["msg-90001"]);
      }
      expect(find(index_cache.cached_index, "body words of msg-90001")).toEqual(
        ["msg-90001"],
      );
      expect(index_cache.index_build_promise).not.toBeNull();
    } finally {
      release();
      await rebuilt();
    }
  });

  it("stays in the saved index after the refresh and a reload", async () => {
    server.mailbox.unshift(make_item(90002));
    check_index_arrivals(true);
    await pending_arrivals_check();

    expect(index_cache.cached_index?.total_indexed).toBe(MAILBOX_SIZE + 1);

    mark_search_index_stale();
    await acquire_search_index(user_email, true);
    await rebuilt();

    expect(index_cache.cached_index?.unsaved_ids?.size ?? 0).toBe(0);
    expect(index_cache.cached_index?.items).toHaveLength(MAILBOX_SIZE + 1);
    expect(index_cache.cached_index?.meta?.total).toBe(MAILBOX_SIZE + 1);

    reset_index_cache();
    const saved = await hydrate_snapshot_index(user_email);

    expect(find(saved, "msg-90002@sender.example")).toEqual(["msg-90002"]);
    expect(saved?.items).toHaveLength(MAILBOX_SIZE + 1);
  });

  it("is kept when it arrives while a refresh is running", async () => {
    const list = server.mailbox;

    hold_refresh();
    mark_search_index_stale();
    await acquire_search_index(user_email, true);
    server.mailbox = [make_item(90003), ...list];
    check_index_arrivals(true);
    await pending_arrivals_check();
    server.mailbox = list;
    release();
    await rebuilt();

    expect(find(index_cache.cached_index, "msg-90003@sender.example")).toEqual([
      "msg-90003",
    ]);
  });

  it("does not hide saved chunks while it is only in memory", async () => {
    server.mailbox.unshift(make_item(90004));
    check_index_arrivals(true);
    await pending_arrivals_check();

    const index = index_cache.cached_index!;
    const meta = index.meta!;

    index.items.length = SNAPSHOT_CHUNK_SIZE + 1;
    apply_meta(index, meta);

    expect(index.disk_chunk_ids).toEqual(meta.chunk_ids.slice(1));
  });

  it("asks for new mail once when searches follow each other", async () => {
    mark_search_index_stale();
    await acquire_search_index(user_email, true);
    await pending_arrivals_check();
    await rebuilt();
    server.list_calls = 0;

    await acquire_search_index(user_email, true);
    await acquire_search_index(user_email, true);

    expect(pending_arrivals_check()).toBeNull();
    expect(server.list_calls).toBe(0);
  });
});
