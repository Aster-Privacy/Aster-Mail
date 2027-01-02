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
import { describe, it, expect, vi, beforeEach } from "vitest";

const floors = vi.hoisted(() => new Map<string, number>());
const counters = vi.hoisted(() => new Map<string, number>());
const stored = vi.hoisted(() => new Set<string>());
const uploadable = vi.hoisted(() => new Map<string, unknown>());
const retired = vi.hoisted(() => ({ opens: false }));
const unreadable = vi.hoisted(() => ({ counter: false }));
const profile = vi.hoisted(() => ({ epoch: 0 }));

vi.mock("./memory_key_store", async (actual) => ({
  ...(await actual<typeof import("./memory_key_store")>()),
  get_vault_owner_id: () => "user-1",
  get_vault_account_epoch: () => profile.epoch,
}));

vi.mock("@/services/crypto/legacy_keks", async (actual) => ({
  ...(await actual<typeof import("@/services/crypto/legacy_keks")>()),
  decrypt_with_legacy_derived_keys: vi.fn(async () =>
    retired.opens ? new TextEncoder().encode("retired").buffer : null,
  ),
}));

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => true),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { post: vi.fn(), put: vi.fn(), get: vi.fn(), delete: vi.fn() },
}));

vi.mock("./ratchet_conversation", () => ({
  get_sync_encryption_key: vi.fn(),
  wait_for_sync_encryption_key: vi.fn(),
  derive_conversation_id: vi.fn(async (a: string, b: string) =>
    [a, b].sort().join("|"),
  ),
}));

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  save_ratchet_state: vi.fn(async () => undefined),
  load_ratchet_state: vi.fn(
    async (id: string) =>
      uploadable.get(id) ?? (stored.has(id) ? stored_ratchet(id) : null),
  ),
  list_ratchet_conversations: vi.fn(),
  archive_ratchet_state: vi.fn(),
}));

vi.mock("./ratchet_sync_floor", () => ({
  note_sync_floor_origin: <T>(key: T) => key,
  read_sync_floor: vi.fn(async (id: string) => floors.get(id) ?? 0),
  read_known_sync_floor: vi.fn(async (id: string) => {
    if (unreadable.counter) throw new Error("unreadable");

    return floors.get(id) ?? 0;
  }),
  raise_sync_floor: vi.fn(async (id: string, version: number) => {
    floors.set(id, Math.max(floors.get(id) ?? 0, version));
  }),
}));

vi.mock("./ratchet_sync_counter", () => ({
  read_sync_counter: vi.fn(
    async (prefix: string, id: string) => counters.get(prefix + id) ?? 0,
  ),
  read_known_sync_counter: vi.fn(async (prefix: string, id: string) => {
    if (unreadable.counter) throw new Error("unreadable");

    return counters.get(prefix + id) ?? 0;
  }),
  raise_sync_counter: vi.fn(),
}));

import * as send_io from "./ratchet_send_io";
import {
  get_sync_encryption_key,
  wait_for_sync_encryption_key,
} from "./ratchet_conversation";
import { vault_requires_bound_state } from "./ratchet_sync_format";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import { sync_ratchet_to_server, type RatchetSyncKey } from "./ratchet_sync";
import { RATCHET_SYNC_SEALED_PREFIX } from "./storage_key_names";
import { array_to_base64 } from "./base64";
import { type DoubleRatchet } from "./double_ratchet";
import {
  load_archived_ratchet_states,
  save_ratchet_state,
} from "./ratchet_state_store";
import { run_serialized_for_conversation } from "./ratchet_conversation_queue";

import { api_client } from "@/services/api/client";
import { RequestCache } from "@/services/api/request_cache";

const mock_get = api_client.get as unknown as ReturnType<typeof vi.fn>;
const mock_put = api_client.put as unknown as ReturnType<typeof vi.fn>;

function use_request_cache(fetch_copy: () => Promise<unknown>) {
  const cache = new RequestCache();

  mock_get.mockImplementation((url: string, options) =>
    cache.get_or_fetch(
      `GET:${url}`,
      fetch_copy,
      options?.cache_ttl,
      options?.skip_cache,
      options?.skip_dedup,
    ),
  );

  return cache;
}

function stored_ratchet(conversation_id: string) {
  return {
    get_conversation_id: () => conversation_id,
    serialize: vi.fn(async () => ({
      state: ratchet_state(9),
      conversation_id,
    })),
    mark_synced: vi.fn(),
    adopt_state: vi.fn(),
    advance_send_chain_to: vi.fn(),
  };
}

async function sync_key(): Promise<RatchetSyncKey> {
  const key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(32).map((_, index) => index),
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"],
  );

  return { state_key: key, compat_key: key, user_id: "user-1" };
}

function ratchet_state(send_message_number: number) {
  return {
    dh_keypair: { public_key: "pub", secret_key: "sec" },
    dh_remote_public: "remote",
    root_key: "root",
    chain_key_send: "send",
    chain_key_recv: "recv",
    send_message_number,
    recv_message_number: 2,
    previous_chain_length: 0,
    epoch: 3,
    skipped_message_keys: [],
    version: 1,
    dirty_since_sync: false,
    created_at: 1,
    updated_at: 100,
  };
}

async function server_copy(
  key: RatchetSyncKey,
  conversation_id: string,
  sync_version: number,
) {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key.compat_key,
    new TextEncoder().encode(
      JSON.stringify({
        state: { ...ratchet_state(4), conversation_id },
        conversation_id,
        sync_version,
      }),
    ),
  );

  return {
    data: {
      id: "1",
      conversation_id: array_to_base64(
        new TextEncoder().encode(conversation_id),
      ),
      encrypted_state: array_to_base64(new Uint8Array(sealed)),
      state_nonce: array_to_base64(nonce),
      state_version: sync_version,
      updated_at: "now",
    },
  };
}

async function android_copy(key: RatchetSyncKey, conversation_id: string) {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key.compat_key,
    new TextEncoder().encode(
      JSON.stringify({
        state: { ...ratchet_state(4), conversation_id },
        conversation_id,
      }),
    ),
  );

  return {
    data: {
      id: "1",
      conversation_id: array_to_base64(
        new TextEncoder().encode(conversation_id),
      ),
      encrypted_state: array_to_base64(new Uint8Array(sealed)),
      state_nonce: array_to_base64(nonce),
      state_version: 9,
      updated_at: "now",
    },
  };
}

function local_ratchet(conversation_id = conv) {
  return {
    get_conversation_id: () => conversation_id,
    mark_synced: vi.fn(),
    advance_send_chain_to: vi.fn(),
    serialize: vi.fn(async () => ({
      state: ratchet_state(9),
      conversation_id,
    })),
    adopt_state: vi.fn(),
  } as unknown as DoubleRatchet & { adopt_state: ReturnType<typeof vi.fn> };
}

let key: RatchetSyncKey;
let conv_counter = 0;
let conv: string;

describe("adopting the synced state before a send", () => {
  beforeEach(async () => {
    key = await sync_key();
    floors.clear();
    counters.clear();
    stored.clear();
    uploadable.clear();
    retired.opens = false;
    unreadable.counter = false;
    vi.mocked(vault_requires_bound_state).mockReturnValue(false);
    mock_get.mockReset();
    mock_put.mockReset();
    vi.mocked(save_ratchet_state).mockClear();
    vi.mocked(get_sync_encryption_key).mockResolvedValue(key);
    vi.mocked(wait_for_sync_encryption_key).mockResolvedValue(null);
    conv_counter += 1;
    conv = `conv-${conv_counter}`;
  });

  describe("for a conversation this device has confirmed on the server", () => {
    beforeEach(() => {
      floors.set(conv, 5);
    });

    it.each([
      ["the server refuses the lookup", { error: "Forbidden", status: 403 }],
      ["the server reports a conflict", { error: "Conflict", status: 409 }],
      ["the server sends an empty body", { data: null }],
    ])("fails the send when %s", async (_label, response) => {
      mock_get.mockResolvedValue(response);

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("fails the send when the server returns an unreadable copy", async () => {
      const valid = await server_copy(key, conv, 5);

      mock_get.mockResolvedValue({
        data: {
          ...valid.data,
          encrypted_state: array_to_base64(new Uint8Array(64)),
        },
      });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("asks for a new session when the copy is missing", async () => {
      mock_get.mockResolvedValue({
        error: "Not found",
        code: "NOT_FOUND",
        status: 404,
      });

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toEqual({ damaged_version: null });
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
    });

    it("asks for a new session when the server replays an older copy", async () => {
      mock_get.mockResolvedValue(await server_copy(key, conv, 3));

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toEqual({ damaged_version: 3 });
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
    });

    it("does not trust a missing copy remembered from an earlier lookup", async () => {
      floors.delete(conv);
      mock_get.mockResolvedValue({
        error: "Not found",
        code: "NOT_FOUND",
        status: 404,
      });
      await send_io.adopt_server_state_before_send(conv, local_ratchet());
      floors.set(conv, 5);
      mock_get.mockResolvedValue(await server_copy(key, conv, 6));

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("merges a copy of the same sender when earlier sessions cannot be read", async () => {
      vi.mocked(load_archived_ratchet_states).mockRejectedValue(
        new Error("storage is unavailable"),
      );
      mock_get.mockResolvedValue(await server_copy(key, conv, 5));

      const ratchet = local_ratchet();

      try {
        await send_io.adopt_server_state_before_send(conv, ratchet);
      } finally {
        vi.mocked(load_archived_ratchet_states).mockResolvedValue([]);
      }

      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("merges the current copy", async () => {
      mock_get.mockResolvedValue(await server_copy(key, conv, 5));

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("confirms the latest copy after another device advances the conversation", async () => {
      let version = 5;
      const cache = use_request_cache(() => server_copy(key, conv, version));

      try {
        await send_io.adopt_server_state_before_send(conv, local_ratchet());
        version = 6;
        floors.set(conv, version);
        const next = local_ratchet();

        await send_io.adopt_server_state_before_send(conv, next);
        expect(next.adopt_state).toHaveBeenCalledTimes(1);
        expect(floors.get(conv)).toBe(6);
      } finally {
        cache.clear();
      }
    });

    it("refreshes the expected version after a concurrent save", async () => {
      let version = 5;
      const cache = use_request_cache(() => server_copy(key, conv, version));

      mock_put.mockImplementation(async (_url, body) => {
        version = 6;

        return body.expected_version === version
          ? { data: { state_version: 7 } }
          : { error: "Conflict", status: 409 };
      });
      try {
        const state = stored_ratchet(conv) as unknown as DoubleRatchet;

        await expect(sync_ratchet_to_server(state, key)).resolves.toBe(7);
        expect(mock_put).toHaveBeenCalledTimes(2);
      } finally {
        cache.clear();
      }
    });

    it("confirms an established conversation after a temporary interruption", async () => {
      mock_get
        .mockResolvedValueOnce({ error: "Unavailable", status: 503 })
        .mockResolvedValueOnce(await server_copy(key, conv, 6));
      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);
      expect(mock_get).toHaveBeenCalledTimes(2);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
      expect(floors.get(conv)).toBe(6);
    });

    it("asks for a new session if the second lookup is older", async () => {
      mock_get
        .mockResolvedValueOnce({ error: "Unavailable", status: 503 })
        .mockResolvedValue(await server_copy(key, conv, 4));
      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toEqual({ damaged_version: 4 });
      expect(mock_get).toHaveBeenCalledTimes(4);
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
      expect(floors.get(conv)).toBe(5);
    });

    it("merges the current copy when only the first lookup is older", async () => {
      mock_get
        .mockResolvedValueOnce(await server_copy(key, conv, 4))
        .mockResolvedValue(await server_copy(key, conv, 5));
      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toBeNull();
      expect(mock_get).toHaveBeenCalledTimes(2);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("stops asking again when the profile is reopened", async () => {
      const older = await server_copy(key, conv, 4);

      mock_get.mockResolvedValue(older);
      setTimeout(() => {
        profile.epoch += 2;
      }, 100);

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(mock_get).toHaveBeenCalledTimes(1);
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
    });

    it("stops a pending refresh when the profile is reopened", async () => {
      mock_get.mockImplementationOnce(async () => {
        profile.epoch += 2;

        return { error: "Unavailable", status: 503 };
      });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(mock_get).toHaveBeenCalledTimes(1);
    });

    it("discards a completed lookup from a previous session", async () => {
      const ratchet = local_ratchet();

      mock_get.mockImplementationOnce(async () => {
        profile.epoch += 2;

        return server_copy(key, conv, 6);
      });
      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
      expect(floors.get(conv)).toBe(5);
    });

    it("respects a requested wait on a temporary interruption", async () => {
      mock_get.mockResolvedValue({
        error: "Unavailable",
        status: 503,
        retry_after_secs: 60,
      });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(mock_get).toHaveBeenCalledTimes(1);
    });

    it.each([
      [429, 1],
      [403, 1],
      [503, 2],
    ])("limits attempts after a %i response", async (status, attempts) => {
      mock_get.mockResolvedValue({ error: "Unavailable", status });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(mock_get).toHaveBeenCalledTimes(attempts);
    });

    it("fails the send while this device's failed upload cannot be repeated", async () => {
      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 6);
      mock_get.mockResolvedValue(await server_copy(key, conv, 5));
      uploadable.set(conv, stored_ratchet(conv));
      mock_put.mockResolvedValue({ error: "Unavailable", status: 503 });

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
    });

    it("repeats this device's failed upload before it sends", async () => {
      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 6);
      mock_get.mockResolvedValue(await server_copy(key, conv, 5));
      mock_put.mockResolvedValue({ data: { state_version: 7 } });

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(mock_put).toHaveBeenCalledTimes(1);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("uploads the state the send holds rather than a second loaded copy", async () => {
      const other = stored_ratchet(conv);

      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 6);
      mock_get.mockResolvedValue(await server_copy(key, conv, 5));
      uploadable.set(conv, other);
      mock_put.mockResolvedValue({ data: { state_version: 7 } });

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(mock_put).toHaveBeenCalledTimes(1);
      expect(other.serialize).not.toHaveBeenCalled();
      expect(save_ratchet_state).not.toHaveBeenCalledWith(other);
    });

    it("fails the send when the only copy is sealed under a retired key", async () => {
      const valid = await server_copy(key, conv, 5);

      retired.opens = true;
      mock_get.mockResolvedValue({
        data: {
          ...valid.data,
          encrypted_state: array_to_base64(new Uint8Array(64)),
        },
      });

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
    });

    it("sends once the storage key is replaced and the sync key appears", async () => {
      const phone_copy = await android_copy(key, conv);

      retired.opens = true;
      mock_get.mockResolvedValue({
        data: {
          ...phone_copy.data,
          encrypted_state: array_to_base64(new Uint8Array(64)),
        },
      });
      mock_put.mockResolvedValue({ data: { state_version: 10 } });
      vi.mocked(get_sync_encryption_key).mockResolvedValue(null);

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
      expect(mock_put).not.toHaveBeenCalled();

      vi.mocked(get_sync_encryption_key).mockResolvedValue(key);

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(mock_put).toHaveBeenCalledTimes(1);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("replaces a copy sealed under a retired key before it sends", async () => {
      const valid = await server_copy(key, conv, 5);

      retired.opens = true;
      mock_get.mockResolvedValue({
        data: {
          ...valid.data,
          encrypted_state: array_to_base64(new Uint8Array(64)),
        },
      });
      mock_put.mockResolvedValue({ data: { state_version: 6 } });

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(mock_put).toHaveBeenCalledTimes(1);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it.each([
      ["an older vault", false],
      ["a vault that requires bound copies", true],
    ])(
      "keeps sending when another app wrote an unversioned copy for %s",
      async (_label, requires_bound) => {
        vi.mocked(vault_requires_bound_state).mockReturnValue(requires_bound);
        mock_get.mockResolvedValue(await android_copy(key, conv));

        await expect(
          send_io.adopt_server_state_before_send(conv, local_ratchet()),
        ).resolves.toBeNull();
      },
    );

    it.each([
      ["when the copy was never confirmed", 0, undefined],
      ["when the copy was confirmed", 5, RatchetLookupUnavailableError],
    ])("handles a missing sync key %s", async (_label, floor, rejection) => {
      floors.set(conv, floor);
      vi.mocked(get_sync_encryption_key).mockResolvedValue(null);

      const send = send_io.adopt_server_state_before_send(
        conv,
        local_ratchet(),
      );

      if (rejection) {
        await expect(send).rejects.toBeInstanceOf(rejection);
      } else {
        await expect(send).resolves.toBeNull();
      }
      expect(mock_get).not.toHaveBeenCalled();
    });

    it("waits for the sync key after unlock before it seals", async () => {
      vi.mocked(get_sync_encryption_key).mockResolvedValue(null);
      vi.mocked(wait_for_sync_encryption_key).mockResolvedValue(key);
      mock_get.mockResolvedValue(await server_copy(key, conv, 5));

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toBeNull();
      expect(wait_for_sync_encryption_key).toHaveBeenCalledTimes(1);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("asks for a new session when an older copy follows this device's failed upload", async () => {
      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 6);
      mock_get.mockResolvedValue(await server_copy(key, conv, 4));

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toEqual({ damaged_version: 4 });
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
      expect(floors.get(conv)).toBe(5);
    });
  });

  describe("for a conversation never confirmed on the server", () => {
    it.each([
      [
        "no copy exists",
        { error: "Not found", code: "NOT_FOUND", status: 404 },
      ],
      ["the server refuses the lookup", { error: "Forbidden", status: 403 }],
    ])("keeps sending when %s", async (_label, response) => {
      mock_get.mockResolvedValue(response);

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).resolves.toBeNull();
    });

    it("keeps sending on the local state when the lookup stays unavailable", async () => {
      mock_get.mockResolvedValue({ error: "Unavailable", status: 503 });

      const ratchet = local_ratchet();

      await expect(
        send_io.adopt_server_state_before_send(conv, ratchet),
      ).resolves.toBeNull();
      expect(mock_get).toHaveBeenCalledTimes(3);
      expect(ratchet.adopt_state).not.toHaveBeenCalled();
    });

    it("fails the send when this device already tried to upload and the lookup stays unavailable", async () => {
      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 1);
      mock_get.mockResolvedValue({ error: "Unavailable", status: 503 });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("does not trust a remembered missing copy once this device tried to upload", async () => {
      mock_get.mockResolvedValue({
        error: "Not found",
        code: "NOT_FOUND",
        status: 404,
      });
      await send_io.adopt_server_state_before_send(conv, local_ratchet());
      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 1);
      mock_get.mockResolvedValue({ error: "Unavailable", status: 503 });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("fails the send when the local upload record cannot be read", async () => {
      unreadable.counter = true;
      mock_get.mockResolvedValue({ error: "Unavailable", status: 503 });

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("fails the send without a sync key once this device tried to upload", async () => {
      counters.set(RATCHET_SYNC_SEALED_PREFIX + conv, 1);
      vi.mocked(get_sync_encryption_key).mockResolvedValue(null);

      await expect(
        send_io.adopt_server_state_before_send(conv, local_ratchet()),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("merges a copy that appears once the lookup recovers", async () => {
      mock_get
        .mockResolvedValueOnce({ error: "Timeout", code: "TIMEOUT_ERROR" })
        .mockResolvedValueOnce(await server_copy(key, conv, 1));

      const ratchet = local_ratchet();

      await send_io.adopt_server_state_before_send(conv, ratchet);

      expect(mock_get).toHaveBeenCalledTimes(2);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });
  });

  describe("the check before sealing", () => {
    it("fails before any sealing when one conversation cannot be confirmed", async () => {
      const ok = "a@x|me@x";
      const broken = "b@x|me@x";

      stored.add(ok);
      stored.add(broken);
      floors.set(ok, 2);
      floors.set(broken, 2);
      mock_get.mockImplementation(async (url: string) =>
        url.includes(
          encodeURIComponent(array_to_base64(new TextEncoder().encode(broken))),
        )
          ? { error: "Unavailable", status: 503 }
          : server_copy(key, ok, 2),
      );

      await expect(
        send_io.preflight_server_state("me@x", ["a@x", "b@x"]),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("reuses the confirmed copy for the send that follows", async () => {
      const ok = "a@x|me@x";

      stored.add(ok);
      floors.set(ok, 2);
      mock_get.mockResolvedValue(await server_copy(key, ok, 2));

      await send_io.preflight_server_state("me@x", ["a@x", "me@x"]);

      expect(mock_get).toHaveBeenCalledTimes(1);

      const ratchet = local_ratchet(ok);

      await send_io.adopt_server_state_before_send(ok, ratchet);

      expect(mock_get).toHaveBeenCalledTimes(1);
      expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    });

    it("fails the check before sealing when the sync key is missing", async () => {
      const ok = "a@x|me@x";

      stored.add(ok);
      floors.set(ok, 2);
      vi.mocked(get_sync_encryption_key).mockResolvedValue(null);

      await expect(
        send_io.preflight_server_state("me@x", ["a@x"]),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    });

    it("waits for the sync key after unlock before it fails the check", async () => {
      const ok = "a@x|me@x";

      stored.add(ok);
      floors.set(ok, 2);
      vi.mocked(get_sync_encryption_key).mockResolvedValue(null);
      vi.mocked(wait_for_sync_encryption_key).mockResolvedValue(key);
      mock_get.mockResolvedValue(await server_copy(key, ok, 2));

      await expect(
        send_io.preflight_server_state("me@x", ["a@x"]),
      ).resolves.toBeUndefined();
      expect(mock_get).toHaveBeenCalledTimes(1);
    });

    it("keeps a newer state from another send while it repeats a failed upload", async () => {
      const id = "a@x|me@x";
      const stale = stored_ratchet(id);
      const events: string[] = [];
      let finish_put: (value: unknown) => void = () => undefined;

      uploadable.set(id, stale);
      floors.set(id, 5);
      counters.set(RATCHET_SYNC_SEALED_PREFIX + id, 6);
      mock_get.mockResolvedValue(await server_copy(key, id, 5));
      mock_put.mockImplementation(
        () =>
          new Promise((resolve) => {
            finish_put = (value) => {
              events.push("upload");
              resolve(value);
            };
          }),
      );

      const first = send_io.preflight_server_state("me@x", ["a@x"]);

      await vi.waitFor(() => expect(mock_put).toHaveBeenCalledTimes(1));

      const second = run_serialized_for_conversation(id, async () => {
        events.push("other send");
      });

      await new Promise((resolve) => setTimeout(resolve, 20));
      finish_put({ data: { state_version: 7 } });
      await Promise.all([first, second]);

      expect(events).toEqual(["upload", "other send"]);
      expect(save_ratchet_state).not.toHaveBeenCalledWith(stale);
      expect(stale.mark_synced).not.toHaveBeenCalled();

      const advanced = {
        serialize: vi.fn(async () => ({
          state: ratchet_state(10),
          conversation_id: id,
        })),
        adopt_state: vi.fn(),
      } as unknown as DoubleRatchet;
      const reads = mock_get.mock.calls.length;

      mock_get.mockResolvedValue(await server_copy(key, id, 7));
      await send_io.adopt_server_state_before_send(id, advanced);

      expect(mock_get.mock.calls.length).toBe(reads + 1);
    });
  });
});
