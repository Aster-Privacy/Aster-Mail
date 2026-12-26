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

import { describe, it, expect, beforeEach, vi } from "vitest";

const { store, server } = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  server: {
    mailbox: [] as MailItem[],
    decrypted: [] as string[],
    hung_id: "",
    hung_cursor: "",
    list_failures: 0,
    ratchet: false,
    bodies_opened: [] as string[],
  },
}));

async function chunk_written(): Promise<void> {}

vi.mock("@/services/crypto/encrypted_storage", () => ({
  encrypted_set: async (key: string, value: unknown) => {
    store.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_set_plaintext: async (key: string, plaintext: Uint8Array) => {
    store.set(key, JSON.parse(new TextDecoder().decode(plaintext)));
    if (key.includes("_chunk_")) await chunk_written();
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
  get_current_account_id: async () => "account-1",
  get_all_accounts: async () => [{ id: "account-1" }],
}));
vi.mock("@/services/api/mail", () => ({
  list_encrypted_mail_items: async ({
    cursor,
    limit,
  }: {
    cursor?: string;
    limit: number;
  }) => {
    if (server.list_failures > 0) {
      server.list_failures--;

      return { error: "request timed out" };
    }

    if (cursor && cursor === server.hung_cursor) {
      return new Promise<never>(() => {});
    }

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
    if (id === server.hung_id) return new Promise<never>(() => {});

    server.decrypted.push(id);

    return {
      subject: `Subject ${id}`,
      body_text: server.ratchet ? `ratchet:${id}` : "",
      body_html: "",
      from: { name: "Alice", email: `${id}@example.com` },
      to: [],
      cc: [],
      bcc: [],
      sent_at: "2026-01-01T00:00:00Z",
    };
  },
  reset_legacy_migration_state: () => {},
}));
vi.mock("@/utils/email_crypto", async (original) => ({
  ...(await original<typeof import("@/utils/email_crypto")>()),
  is_ratchet_envelope: (body: string) => body.startsWith("ratchet:"),
  decrypt_body_text_with_bundle: async (body: string) => {
    server.bodies_opened.push(body);

    return { body: "opened words", pgp_undecrypted: false, sealed: false };
  },
}));
vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: (items: MailItem[]) => items,
}));
vi.mock("@/services/search/index_total", () => ({
  fetch_mailbox_index_total: async () => server.mailbox.length,
  settle_within: <T>(promise: Promise<T>) => promise,
}));

const user_email = "user@example.com";
const MAILBOX_SIZE = 600;
const MANIFEST_KEY = "search_index_account-1";

function make_item(n: number): MailItem {
  return {
    id: `msg-${n}`,
    item_type: "received",
    encrypted_envelope: "ciphertext-envelope",
    envelope_nonce: "nonce",
    encrypted_metadata: `encrypted-metadata-${n}`,
    metadata_nonce: "meta-nonce",
    folder_token: "inbox",
    is_external: false,
    is_read: true,
    created_at: "2026-01-01T00:00:00Z",
    message_ts: "2026-01-01T00:00:00Z",
  } as MailItem;
}

async function open_tab() {
  vi.resetModules();
  vi.doMock("./constants", async (original) => ({
    ...(await original<typeof import("./constants")>()),
    INDEX_ITEM_DEADLINE_MS: 50,
    INDEX_CHECKPOINT_MS: 0,
    INDEX_FETCH_RETRY_DELAYS_MS: [1, 1],
  }));

  const cache = await import("./index_cache");
  const progress = await import("./progress");

  return { cache, progress };
}

interface DiskManifest {
  chunk_ids: number[];
  complete: boolean;
  total: number;
}

function manifest(): DiskManifest | undefined {
  return store.get(MANIFEST_KEY) as DiskManifest | undefined;
}

describe("search index build that is slow, failing or interrupted", () => {
  beforeEach(() => {
    store.clear();
    server.mailbox = Array.from({ length: MAILBOX_SIZE }, (_, n) =>
      make_item(n),
    );
    server.decrypted = [];
    server.hung_id = "";
    server.hung_cursor = "";
    server.list_failures = 0;
    server.ratchet = false;
    server.bodies_opened = [];
  });

  it("limits how many senders it opens bodies for at once", async () => {
    server.ratchet = true;

    const tab = await open_tab();

    await tab.cache.build_search_index(user_email, true);

    const entries = [...tab.cache.cached_index!.decrypted.values()];

    expect(server.bodies_opened).toHaveLength(6);
    expect(entries).toHaveLength(MAILBOX_SIZE);
    expect(entries.filter((entry) => entry.has_body)).toHaveLength(6);
    expect(entries.every((entry) => entry.envelope?.subject)).toBe(true);
    expect(
      entries.every((entry) => !entry.search_body_text.includes("ratchet:")),
    ).toBe(true);
  });

  it("finishes when one item never decrypts", async () => {
    server.hung_id = "msg-20";

    const tab = await open_tab();

    await tab.cache.build_search_index(user_email, false);

    expect(tab.cache.cached_index!.items).toHaveLength(MAILBOX_SIZE);
    expect(manifest()?.complete).toBe(true);
    expect(server.decrypted).toHaveLength(MAILBOX_SIZE - 1);
  });

  it("retries a list request that fails", async () => {
    server.list_failures = 2;

    const tab = await open_tab();

    await tab.cache.build_search_index(user_email, false);

    expect(tab.cache.cached_index!.items).toHaveLength(MAILBOX_SIZE);
  });

  it("resumes from the saved items after a reload mid-build", async () => {
    server.hung_cursor = "200";

    const first = await open_tab();

    void first.cache.build_search_index(user_email, false);
    await vi.waitFor(() => expect(manifest()?.total).toBe(200), {
      timeout: 3000,
    });

    expect(manifest()?.complete).toBe(false);
    expect(manifest()?.chunk_ids).toHaveLength(1);

    server.hung_cursor = "";
    server.decrypted = [];

    const second = await open_tab();
    const counts: number[] = [];

    second.progress.subscribe_indexing(() => {
      const snapshot = second.progress.get_indexing_snapshot();

      if (snapshot.building) counts.push(snapshot.current);
    });

    await second.cache.build_search_index(user_email, false);
    await vi.waitFor(() => expect(manifest()?.complete).toBe(true), {
      timeout: 4000,
    });

    expect(counts.length).toBeGreaterThan(0);
    expect(Math.min(...counts)).toBeGreaterThanOrEqual(200);
    expect(server.decrypted).toHaveLength(MAILBOX_SIZE - 200);
    expect(second.cache.cached_index!.items).toHaveLength(MAILBOX_SIZE);
    expect(manifest()?.complete).toBe(true);
    expect(manifest()?.total).toBe(MAILBOX_SIZE);
  });
});
