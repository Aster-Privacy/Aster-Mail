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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const OWNER = "11111111-2222-4333-8444-555555555555";

interface EscrowBody {
  message_id: string;
  encrypted_plaintext: string;
  plaintext_nonce: string;
}

const h = vi.hoisted(() => ({
  owner: "",
  vault: {} as Record<string, unknown>,
  store: new Map<string, unknown>(),
  cached: new Map<string, string>(),
  unverified: new Set<string>(),
  posted: [] as string[],
  bodies: [] as EscrowBody[],
  stored: true,
}));

vi.mock("./encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: async (key: string) => h.store.get(key) ?? null,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_owner_id: () => h.owner,
  get_vault_account_epoch: () => 1,
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  get_vault_from_memory: () => h.vault,
}));

vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({ bound_escrow_writes: false }),
}));

vi.mock("./ratchet_plaintext_cache", () => ({
  RETENTION_MS: 90 * 24 * 60 * 60 * 1000,
  get_cached_ratchet_sender_key: async () => null,
  get_cached_ratchet_plaintext: async (
    key: string,
    _binding?: unknown,
    read: { skip_unverified?: boolean } = {},
  ) =>
    read.skip_unverified && h.unverified.has(key)
      ? null
      : (h.cached.get(key) ?? null),
  read_cached_opening: async () => null,
  set_cached_ratchet_plaintext: async () => undefined,
  is_cached_plaintext_foreign: async () => false,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: async (_path: string, body: EscrowBody) => {
      h.posted.push(body.message_id);
      h.bodies.push(body);

      return { data: { durable: false, stored_permanently: h.stored } };
    },
    get: async () => ({ code: "NOT_FOUND" }),
  },
}));

import { array_to_base64, base64_to_array } from "./base64";
import {
  derive_escrow_key_from_base,
  escrow_aad_v2,
  upload_to_escrow,
} from "./message_escrow";
import { server_known_kek_id } from "./server_known_keys";
import { ESCROW_WAITING_PREFIX } from "./storage_key_names";
import { send_waiting_escrow_copies } from "./waiting_escrow_copies";

import { stored_under } from "@/tests/fixtures/storage_name_support";

const PASSWORD_KEY = new Uint8Array(32).fill(7);
const RANDOM_KEY = new Uint8Array(32).fill(9);
const BINDING = {
  sender: "dana@astermail.org",
  conversation_id: "conversation-1",
  owner_id: OWNER,
};

function readable_vault() {
  return {
    data_kek: array_to_base64(PASSWORD_KEY),
    server_known_kek_ids: [server_known_kek_id(PASSWORD_KEY)],
  };
}

function replace_key(): void {
  h.vault = {
    data_kek: array_to_base64(RANDOM_KEY),
    data_kek_random: true,
    server_known_kek_ids: [server_known_kek_id(PASSWORD_KEY)],
  };
}

function waiting(): string[] {
  return stored_under(h.store, ESCROW_WAITING_PREFIX).flatMap((list) =>
    Object.keys(list as object),
  );
}

async function save(key: string): Promise<boolean> {
  h.cached.set(key, `text of ${key}`);

  return upload_to_escrow(key, `text of ${key}`, BINDING);
}

async function opens_with(
  raw_key: Uint8Array,
  body: EscrowBody,
): Promise<boolean> {
  const base = await crypto.subtle.importKey("raw", raw_key, "HKDF", false, [
    "deriveKey",
  ]);

  return crypto.subtle
    .decrypt(
      {
        name: "AES-GCM",
        iv: base64_to_array(body.plaintext_nonce),
        additionalData: escrow_aad_v2(body.message_id),
      },
      await derive_escrow_key_from_base(base),
      base64_to_array(body.encrypted_plaintext),
    )
    .then(
      () => true,
      () => false,
    );
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

beforeEach(() => {
  h.owner = OWNER;
  h.vault = readable_vault();
  h.store.clear();
  h.cached.clear();
  h.unverified.clear();
  h.posted = [];
  h.bodies = [];
  h.stored = true;
});

describe("a saved copy before the storage key is replaced", () => {
  it("is not sent", async () => {
    expect(await save("m1")).toBe(false);
    expect(h.posted).toEqual([]);
    expect(waiting()).toEqual(["m1"]);
  });

  it("keeps no message text in the waiting list", async () => {
    await save("m1");

    expect(
      JSON.stringify(stored_under(h.store, ESCROW_WAITING_PREFIX)),
    ).not.toContain("text of m1");
  });

  it("is sent once after the key is replaced", async () => {
    await save("m1");
    await save("m2");
    await send_waiting_escrow_copies();
    expect(h.posted).toEqual([]);

    replace_key();
    await send_waiting_escrow_copies();

    expect(h.posted).toEqual(["v3:m1", "m1", "v3:m2", "m2"]);
    expect(waiting()).toEqual([]);

    await send_waiting_escrow_copies();
    expect(h.posted).toHaveLength(4);
  });

  it("stays waiting when the server doesn't keep it", async () => {
    await save("m1");
    replace_key();
    h.stored = false;
    await send_waiting_escrow_copies();
    expect(waiting()).toEqual(["m1"]);

    h.stored = true;
    await send_waiting_escrow_copies();
    expect(waiting()).toEqual([]);
  });

  it("leaves the list after 90 days when the server never keeps it", async () => {
    await save("m1");
    replace_key();
    h.stored = false;
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 91 * 24 * 60 * 60 * 1000);
    await send_waiting_escrow_copies();

    expect(h.posted).toEqual([]);
    expect(waiting()).toEqual([]);
  });

  it("is sealed with the new key when the key is replaced during a save", async () => {
    const derive = crypto.subtle.deriveKey.bind(crypto.subtle);

    vi.spyOn(crypto.subtle, "deriveKey").mockImplementationOnce(
      async (...args: Parameters<typeof derive>) => {
        const key = await derive(...args);

        replace_key();

        return key;
      },
    );
    await save("m1");
    await send_waiting_escrow_copies();

    const body = h.bodies.find((entry) => entry.message_id === "m1");

    expect(body).toBeDefined();
    expect(await opens_with(PASSWORD_KEY, body!)).toBe(false);
    expect(await opens_with(RANDOM_KEY, body!)).toBe(true);
    expect(waiting()).toEqual([]);
  });

  it("stays waiting while its text can't be read on the device", async () => {
    await save("m1");
    replace_key();
    h.cached.clear();
    await send_waiting_escrow_copies();

    expect(h.posted).toEqual([]);
    expect(waiting()).toEqual(["m1"]);
  });

  it("is not sent from text that was saved again without its checks", async () => {
    await save("m1");
    h.cached.set("m1", "other text");
    h.unverified.add("m1");
    replace_key();
    await send_waiting_escrow_copies();

    expect(h.posted).toEqual([]);
  });

  it("is not sent for another account", async () => {
    await save("m1");
    replace_key();
    h.owner = "99999999-2222-4333-8444-555555555555";
    await send_waiting_escrow_copies();

    expect(h.posted).toEqual([]);
  });
});

describe("a saved copy under the new key", () => {
  it("is sent at once under a key made from the password", async () => {
    h.vault = { data_kek: array_to_base64(PASSWORD_KEY) };

    await save("m1");
    expect(h.posted).toEqual(["m1"]);
    expect(waiting()).toEqual([]);
  });

  it("is sent at once under a random key", async () => {
    replace_key();

    await save("m1");
    expect(h.posted).toEqual(["v3:m1", "m1"]);
  });
});
