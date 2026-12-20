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

const h = vi.hoisted(() => ({
  epoch: 0,
  get_responses: new Map<string, unknown>(),
  posts: [] as { url: string; body: Record<string, unknown> }[],
  patches: [] as { url: string; body: Record<string, unknown> }[],
  puts: [] as { url: string; body: Record<string, unknown> }[],
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_account_epoch: () => h.epoch,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    delete: vi.fn(async () => ({
      data: { success: true, unblocked_count: 1 },
    })),
    get: vi.fn(async (url: string) => ({ data: h.get_responses.get(url) })),
    post: vi.fn(async (url: string, body: Record<string, unknown>) => {
      h.posts.push({ url, body });

      return {
        data: {
          id: "new-id",
          sender_token: body.sender_token,
          is_domain: body.is_domain,
          action: body.action,
          mode: body.mode,
          created_at: "2026-12-09T00:00:00Z",
        },
      };
    }),
    patch: vi.fn(async (url: string, body: Record<string, unknown>) => {
      h.patches.push({ url, body });

      return {
        data: {
          sender_token: body.sender_token,
          action: body.mode === "spam" ? "spam" : "delete",
          mode: body.mode ?? "spam",
        },
      };
    }),
    put: vi.fn(async (url: string, body: Record<string, unknown>) => {
      h.puts.push({ url, body });

      return { data: body };
    }),
  },
}));

vi.mock("@/services/crypto/storage_write_key", async () => {
  const raw = new Uint8Array(32).fill(7);
  const aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
  const hmac = await crypto.subtle.importKey(
    "raw",
    raw,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );

  return {
    get_storage_write_crypto_key: vi.fn(async () => aes),
    get_storage_write_hmac_key: vi.fn(async () => hmac),
    sign_with_storage_lookup_keys: vi.fn(
      async (_info: string, data: Uint8Array) => [
        new Uint8Array(await crypto.subtle.sign("HMAC", hmac, data)),
      ],
    ),
    verify_with_storage_lookup_keys: vi.fn(
      async (_info: string, signature: Uint8Array, data: Uint8Array) =>
        crypto.subtle.verify("HMAC", hmac, signature, data),
    ),
  };
});

import {
  BLOCKED_SENDERS_CHANGED_EVENT,
  block_sender,
  bulk_unblock_senders_by_tokens,
  encrypt_block_data,
  get_default_block_mode,
  heal_blocked_senders,
  list_blocked_senders,
  parse_block_mode,
  reset_blocked_sender_heal_state,
  reset_default_block_mode_cache,
  set_blocked_sender_mode,
  set_default_block_mode,
  stricter_block_mode,
  unblock_sender,
} from "@/services/api/blocked_senders";
import { api_client } from "@/services/api/client";
import { sha256_hex } from "@/services/blocking/block_target";
import { get_storage_write_crypto_key } from "@/services/crypto/storage_write_key";

const LIST_URL = "/contacts/v1/blocked_senders";
const PREFS_URL = "/contacts/v1/blocked_senders/preferences";

beforeEach(() => {
  vi.clearAllMocks();
  h.epoch = 0;
  h.get_responses.clear();
  h.posts.length = 0;
  h.patches.length = 0;
  h.puts.length = 0;
  reset_blocked_sender_heal_state();
  reset_default_block_mode_cache();
});

describe("profile changes", () => {
  it("stops a block while waiting for the sender encryption key", async () => {
    const key = await get_storage_write_crypto_key();
    let resume!: () => void;
    const waiting = new Promise<void>((resolve) => {
      resume = resolve;
    });

    vi.mocked(get_storage_write_crypto_key)
      .mockClear()
      .mockImplementationOnce(async () => {
        await waiting;

        return key;
      });

    const pending = block_sender("news@shop.example", undefined, "spam");

    await vi.waitFor(() =>
      expect(get_storage_write_crypto_key).toHaveBeenCalled(),
    );
    h.epoch++;
    resume();

    const result = await pending;

    expect(h.posts).toHaveLength(0);
    expect(result.error).toBeTruthy();
  });

  it("ignores a late block response without notifying the new profile", async () => {
    const changed = vi.fn();

    window.addEventListener(BLOCKED_SENDERS_CHANGED_EVENT, changed);
    try {
      vi.mocked(api_client.post).mockImplementationOnce(async () => {
        h.epoch++;

        return { data: { mode: "spam" } };
      });
      const result = await block_sender("news@shop.example", undefined, "spam");

      expect(changed).not.toHaveBeenCalled();
      expect(result.error).toBeTruthy();
    } finally {
      window.removeEventListener(BLOCKED_SENDERS_CHANGED_EVENT, changed);
    }
  });

  it("keeps the saved default with the original profile", async () => {
    await set_default_block_mode("spam");
    h.epoch++;
    expect(await get_default_block_mode()).toBe("block");
  });

  it("discards late preference reads and writes", async () => {
    h.get_responses.set(PREFS_URL, { default_mode: "spam" });
    const read = get_default_block_mode();

    h.epoch++;
    expect(await read).toBe("block");
    h.get_responses.clear();
    expect(await get_default_block_mode()).toBe("block");
    const write = set_default_block_mode("spam");

    h.epoch++;
    expect((await write).error).toBeTruthy();
    expect(await get_default_block_mode()).toBe("block");
  });

  it("stops a pending repair without suppressing the next profile's repair", async () => {
    const candidates = [
      { sender_token: "test", email: "news@shop.example", is_domain: false },
    ];
    const pending = heal_blocked_senders(candidates);

    h.epoch++;
    expect(await pending).toBe(0);
    expect(h.patches).toHaveLength(0);
    expect(await heal_blocked_senders(candidates)).toBe(1);
    h.epoch++;
    expect(await heal_blocked_senders(candidates)).toBe(1);
  });

  it("stops an unblock during lookup and between batches", async () => {
    const pending = unblock_sender("news@shop.example");

    h.epoch++;
    expect((await pending).error).toBeTruthy();
    expect(api_client.delete).not.toHaveBeenCalled();
    const tokens = Array.from({ length: 101 }, (_, i) => String(i));
    const batch = bulk_unblock_senders_by_tokens(tokens);

    h.epoch++;
    expect((await batch).error).toBeTruthy();
    expect(api_client.delete).toHaveBeenCalledTimes(1);
  });
});

describe("parse_block_mode", () => {
  it("prefers the mode field", () => {
    expect(parse_block_mode({ mode: "block", action: "spam" })).toBe("block");
    expect(parse_block_mode({ mode: "spam", action: "delete" })).toBe("spam");
  });

  it("falls back to the legacy action", () => {
    expect(parse_block_mode({ action: "delete" })).toBe("block");
    expect(parse_block_mode({ action: "spam" })).toBe("spam");
    expect(parse_block_mode({ mode: "other", action: "spam" })).toBe("spam");
    expect(parse_block_mode({})).toBe("spam");
  });

  it("lets the stricter mode win", () => {
    expect(stricter_block_mode(["spam", "block"])).toBe("block");
    expect(stricter_block_mode(["spam"])).toBe("spam");
    expect(stricter_block_mode([])).toBeNull();
  });
});

describe("block_sender", () => {
  it("sends the chosen mode and the hash of the normalized address", async () => {
    const result = await block_sender(" <News@Shop.Example> ", "News", "spam");

    expect(result.data?.mode).toBe("spam");
    expect(h.posts).toHaveLength(1);
    expect(h.posts[0].body).toMatchObject({
      mode: "spam",
      action: "spam",
      is_domain: false,
      sender_hash: await sha256_hex("news@shop.example"),
    });
  });

  it("uses the saved default when no mode is given", async () => {
    h.get_responses.set(PREFS_URL, { default_mode: "block" });

    await block_sender("shop.example", undefined, undefined, true);

    expect(h.posts[0].body).toMatchObject({
      mode: "block",
      action: "delete",
      is_domain: true,
      sender_hash: await sha256_hex("shop.example"),
    });
  });

  it("refuses Aster system senders", async () => {
    const result = await block_sender(
      "support@astermail.org",
      undefined,
      "block",
    );

    expect(result.error).toBeTruthy();
    expect(h.posts).toHaveLength(0);
  });
});

describe("modes and preferences", () => {
  it("changes the mode of one entry with a PATCH", async () => {
    const result = await set_blocked_sender_mode("token-1", "block");

    expect(result.data).toBe("block");
    expect(h.patches).toEqual([
      { url: LIST_URL, body: { sender_token: "token-1", mode: "block" } },
    ]);
  });

  it("reads and saves the default mode", async () => {
    expect(await get_default_block_mode()).toBe("block");

    reset_default_block_mode_cache();
    h.get_responses.set(PREFS_URL, { default_mode: "spam" });
    expect(await get_default_block_mode()).toBe("spam");

    await set_default_block_mode("block");
    expect(h.puts).toEqual([
      { url: PREFS_URL, body: { default_mode: "block" } },
    ]);
    expect(await get_default_block_mode()).toBe("block");
  });
});

describe("self-heal", () => {
  it("patches a stale hash once without touching the mode", async () => {
    const candidate = {
      sender_token: "token-2",
      email: "News@Shop.Example",
      is_domain: false,
      sender_hash: null,
    };

    expect(await heal_blocked_senders([candidate])).toBe(1);
    expect(await heal_blocked_senders([candidate])).toBe(0);
    expect(h.patches).toEqual([
      {
        url: LIST_URL,
        body: {
          sender_token: "token-2",
          sender_hash: await sha256_hex("news@shop.example"),
          is_domain: false,
        },
      },
    ]);
  });

  it("skips entries whose hash is already correct", async () => {
    const patched = await heal_blocked_senders([
      {
        sender_token: "token-3",
        email: "shop.example",
        is_domain: true,
        sender_hash: await sha256_hex("shop.example"),
      },
    ]);

    expect(patched).toBe(0);
    expect(h.patches).toHaveLength(0);
  });

  it("lists legacy entries with their mode and heals them", async () => {
    const sealed = await encrypt_block_data({
      email: "Deals@Shop.Example",
      blocked_at: "2026-01-01T00:00:00Z",
    });

    h.get_responses.set(LIST_URL, {
      blocked_senders: [
        {
          id: "a",
          sender_token: "token-4",
          ...sealed,
          is_domain: false,
          action: "delete",
          created_at: "2026-01-01T00:00:00Z",
        },
      ],
      total: 1,
    });

    const result = await list_blocked_senders();

    expect(result.data?.[0]).toMatchObject({
      email: "Deals@Shop.Example",
      mode: "block",
    });

    await vi.waitFor(() => expect(h.patches).toHaveLength(1));
    expect(h.patches[0].body).toEqual({
      sender_token: "token-4",
      sender_hash: await sha256_hex("deals@shop.example"),
      is_domain: false,
    });
  });
});
