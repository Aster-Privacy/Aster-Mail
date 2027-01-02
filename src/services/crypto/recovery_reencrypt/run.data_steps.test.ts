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
import { beforeEach, describe, expect, it, vi } from "vitest";

type Row = Record<string, string>;

interface Reply {
  error?: string;
  status?: number;
  data?: unknown;
}

const h = vi.hoisted(() => ({
  aliases: [] as Record<string, string>[],
  pins: [] as Record<string, string>[],
  blocked: [] as Record<string, unknown>[],
  gets: [] as string[],
  posts: [] as Record<string, Record<string, string>[]>[],
  refuse_post: null as
    | ((
        payload: Record<string, Record<string, string>[]>,
      ) => { error: string; status?: number } | null)
    | null,
  refuse_get: null as ((url: string) => boolean) | null,
}));

const OLD_KEK = new Uint8Array(32).fill(3);
const NEW_KEK = new Uint8Array(32).fill(9);

vi.mock("../storage_write_key", async (import_original) => ({
  ...(await import_original<typeof import("../storage_write_key")>()),
  load_storage_write_key_bytes: vi.fn(async () => new Uint8Array(NEW_KEK)),
}));

vi.mock("../key_manager", () => ({ hash_recovery_email: vi.fn() }));

vi.mock("../secure_storage", async (import_original) => ({
  ...(await import_original<typeof import("../secure_storage")>()),
  device_store: vi.fn(async (key: string, value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
  }),
  device_retrieve: vi.fn(async (key: string) => {
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  }),
}));

vi.mock("@/services/api/client", () => {
  const empty = Object.fromEntries(
    [
      "signatures",
      "templates",
      "blocked_senders",
      "allowed_senders",
      "items",
      "accounts",
      "directories",
      "domains",
      "contacts",
      "destinations",
      "notes",
    ].map((name) => [name, []]),
  );

  const apply = (rows: Row[], changes: Row[] | undefined): void => {
    for (const change of changes ?? []) {
      const row = rows.find((entry) => entry.id === change.id);

      if (row) Object.assign(row, change);
    }
  };

  const get = async (url: string): Promise<Reply> => {
    h.gets.push(url);
    if (url.endsWith("/blocked_senders")) {
      return {
        data: { blocked_senders: h.blocked, total: h.blocked.length },
      };
    }
    if (h.refuse_get?.(url)) return { error: "unavailable", status: 503 };
    if (url.endsWith("/pins")) {
      return { data: { pins: url.includes("/a1/") ? h.pins : [] } };
    }
    if (/\/aliases(\?|$)/.test(url)) {
      return {
        data: {
          aliases: h.aliases.map((row) => ({ ...row })),
          total: h.aliases.length,
          has_more: false,
        },
      };
    }

    return { data: { ...empty, total: 0, has_more: false } };
  };

  const post = async (
    _url: string,
    payload: Record<string, Row[]>,
  ): Promise<Reply> => {
    h.posts.push(payload);

    const refused = h.refuse_post?.(payload);

    if (refused) return refused;

    apply(h.aliases, payload.re_encrypted_aliases);
    apply(h.pins, payload.re_encrypted_pins);

    return { data: { success: true } };
  };

  return {
    api_client: {
      get_expected_user_id: vi.fn(() => "user-a"),
      get: vi.fn(get),
      post: vi.fn(post),
      put: vi.fn(async () => ({ data: {} })),
      delete: vi.fn(async () => ({ data: {} })),
    },
  };
});

import { array_to_base64, base64_to_array } from "../base64";

import { pending_storage_key, store_pending_reencryption } from "./pending";
import { check_and_run_recovery_reencryption } from "./run";

type Vault = Parameters<typeof check_and_run_recovery_reencryption>[0];

const OLD_IDENTITY_KEY = "old-identity-key";
const OLD_KEK_TEXT = array_to_base64(OLD_KEK);
const IDENTITY_STEPS = [
  "tags",
  "folders",
  "preferences",
  "drafts",
  "dev_mode",
  "recovery_email",
  "onboarding",
];

const bare_vault = {
  identity_key: "new-identity-key",
  previous_keys: [OLD_IDENTITY_KEY],
} as unknown as Vault;

const holding_vault = {
  ...bare_vault,
  legacy_keks: [{ k: OLD_KEK_TEXT, added_at: "2026-01-01T00:00:00Z" }],
} as unknown as Vault;

async function aes(raw: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    raw as BufferSource,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"],
  );
}

async function seal(raw: Uint8Array, text: string): Promise<[string, string]> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    await aes(raw),
    new TextEncoder().encode(text),
  );

  return [array_to_base64(new Uint8Array(sealed)), array_to_base64(iv)];
}

async function opens_with(
  raw: Uint8Array,
  encrypted: string,
  nonce: string,
): Promise<boolean> {
  const { open_resealed_or_legacy } = await import("../reseal_mark");
  const { import_aes_key } = await import("./key_helpers");

  try {
    await open_resealed_or_legacy(
      await import_aes_key(raw, ["encrypt", "decrypt"]),
      base64_to_array(nonce),
      base64_to_array(encrypted),
    );

    return true;
  } catch {
    return false;
  }
}

async function alias(id: string, local_part: string): Promise<Row> {
  const [encrypted_local_part, local_part_nonce] = await seal(
    OLD_KEK,
    local_part,
  );
  const [encrypted_display_name, display_name_nonce] = await seal(
    OLD_KEK,
    `${local_part} name`,
  );

  return {
    id,
    domain: "example.com",
    encrypted_local_part,
    local_part_nonce,
    encrypted_display_name,
    display_name_nonce,
  };
}

async function moved_aliases(): Promise<string[]> {
  const moved: string[] = [];

  for (const row of h.aliases) {
    if (
      await opens_with(NEW_KEK, row.encrypted_local_part, row.local_part_nonce)
    ) {
      moved.push(row.id);
    }
  }

  return moved;
}

async function record(): Promise<{ old_data_kek?: string } | null> {
  const raw = localStorage.getItem(await pending_storage_key(OLD_IDENTITY_KEY));

  return raw ? JSON.parse(raw) : null;
}

async function run(vault: Vault = holding_vault, times = 1): Promise<void> {
  for (let index = 0; index < times; index += 1) {
    await check_and_run_recovery_reencryption(vault, "");
  }
}

beforeEach(async () => {
  localStorage.clear();
  h.posts.length = 0;
  h.blocked = [];
  h.gets.length = 0;
  h.refuse_post = null;
  h.refuse_get = null;
  h.aliases = [
    await alias("a1", "first"),
    await alias("a2", "second"),
    await alias("a3", "third"),
  ];

  const [encrypted_sender, sender_nonce] = await seal(OLD_KEK, "sender");

  h.pins = [{ id: "p1", encrypted_sender, sender_nonce }];
  await store_pending_reencryption({
    old_identity_key: OLD_IDENTITY_KEY,
    old_data_kek: OLD_KEK_TEXT,
    done_identity_steps: IDENTITY_STEPS,
    owner_user_id: "user-a",
  });
});

describe("data steps after a reset", () => {
  it("moves every row and clears the entry", async () => {
    await run();

    expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
    expect(
      await opens_with(
        NEW_KEK,
        h.pins[0].encrypted_sender,
        h.pins[0].sender_nonce,
      ),
    ).toBe(true);
    expect(await record()).toBeNull();
  });

  it.each([
    ["re_encrypted_aliases", 503],
    ["re_encrypted_aliases", undefined],
    ["re_encrypted_pins", 503],
    ["re_encrypted_pins", undefined],
  ])(
    "finishes %s on the next run after one failure, status %s",
    async (list, status) => {
      h.refuse_post = (payload) =>
        payload[list]?.length ? { error: "unavailable", status } : null;

      await run();

      expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

      h.refuse_post = null;
      h.posts.length = 0;

      await run();

      expect(h.posts).toHaveLength(1);
      expect(h.posts[0][list]).toBeDefined();
      expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
      expect(
        await opens_with(
          NEW_KEK,
          h.pins[0].encrypted_sender,
          h.pins[0].sender_nonce,
        ),
      ).toBe(true);
      expect(await record()).toBeNull();
    },
  );

  it.each(["/aliases?", "/pins", "/directories", "/domains"])(
    "keeps the entry when %s can't be read",
    async (path) => {
      h.refuse_get = (url) => url.includes(path) || url.endsWith(path);

      await run();

      expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

      h.refuse_get = null;

      await run();

      expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
      expect(await record()).toBeNull();
    },
  );

  it("waits through a long outage", async () => {
    h.refuse_post = () => ({ error: "unavailable", status: 503 });

    await run(holding_vault, 8);

    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);
    expect(h.posts).toHaveLength(16);

    h.refuse_post = null;

    await run();

    expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
    expect(await record()).toBeNull();
  });

  it("moves the other rows when one is refused and stops after five runs", async () => {
    h.refuse_post = (payload) =>
      payload.re_encrypted_aliases?.some((row) => row.id === "a2")
        ? { error: "conflict", status: 409 }
        : null;

    await run();

    expect(await moved_aliases()).toEqual(["a1", "a3"]);
    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

    await run(holding_vault, 3);

    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

    await run();

    expect(await record()).toBeNull();
  });

  it("keeps the old key after the last try when the vault lacks it", async () => {
    h.refuse_post = (payload) =>
      payload.re_encrypted_aliases?.some((row) => row.id === "a2")
        ? { error: "conflict", status: 409 }
        : null;

    await run(bare_vault, 5);
    h.posts.length = 0;
    await run(bare_vault, 3);

    expect(h.posts).toHaveLength(0);
    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);
  });

  it("stops asking for a list with an entry it can't open and leaves the entry", async () => {
    const [encrypted_sender_data, sender_data_nonce] = await seal(
      new Uint8Array(32).fill(1),
      "other",
    );

    h.blocked = [
      {
        sender_token: "t1",
        encrypted_sender_data,
        sender_data_nonce,
        is_domain: false,
        action: "delete",
      },
    ];

    await run(bare_vault, 19);

    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

    await run(bare_vault);
    h.gets.length = 0;
    await run(bare_vault, 3);

    expect(h.gets).toEqual([]);
    expect(h.blocked).toHaveLength(1);
    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

    await run(holding_vault);

    expect(await record()).toBeNull();
  });

  it("keeps the entry after every step until the saved keys include the old one", async () => {
    await run(bare_vault);

    expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

    h.gets.length = 0;
    await run(bare_vault, 3);

    expect(h.gets).toEqual([]);
    expect((await record())?.old_data_kek).toBe(OLD_KEK_TEXT);

    await run(holding_vault);

    expect(await record()).toBeNull();
  });

  it("removes the finished entry when the vault set the old key aside", async () => {
    await run({
      ...holding_vault,
      legacy_keks: [],
      set_aside_storage_keks: holding_vault.legacy_keks,
    });

    expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
    expect(await record()).toBeNull();
  });

  it("leaves a name that was changed between two runs", async () => {
    h.refuse_post = () => ({ error: "unavailable", status: 503 });

    await run();

    const [encrypted_display_name, display_name_nonce] = await seal(
      NEW_KEK,
      "changed name",
    );

    Object.assign(h.aliases[0], { encrypted_display_name, display_name_nonce });
    h.refuse_post = null;

    await run();

    expect(await moved_aliases()).toEqual(["a1", "a2", "a3"]);
    expect(h.aliases[0].encrypted_display_name).toBe(encrypted_display_name);
    expect(h.aliases[0].display_name_nonce).toBe(display_name_nonce);
  });
});
