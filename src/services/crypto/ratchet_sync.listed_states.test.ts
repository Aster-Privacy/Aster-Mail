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

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => true),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: vi.fn(),
    put: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: vi.fn(async () => null),
  decrypt_with_legacy_derived_keys: vi.fn(async () => null),
  get_fallback_key_set_epoch: () => 0,
}));

vi.mock("./double_ratchet", () => ({
  DoubleRatchet: { deserialize: vi.fn() },
}));

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  save_ratchet_state: vi.fn(),
  load_ratchet_state: vi.fn(),
  list_ratchet_conversations: vi.fn(),
  archive_ratchet_state: vi.fn(),
}));

import { sync_all_ratchet_states, type RatchetSyncKey } from "./ratchet_sync";
import { DoubleRatchet } from "./double_ratchet";
import {
  list_ratchet_conversations,
  load_ratchet_state,
  save_ratchet_state,
} from "./ratchet_state_store";

import { array_to_base64 } from "./base64";
import { clear_vault_from_memory } from "./memory_key_store";
import {
  decrypt_aes_gcm_with_fallback,
  decrypt_with_legacy_derived_keys,
} from "./legacy_keks";

import { api_client } from "@/services/api/client";

const mock_get = api_client.get as unknown as ReturnType<typeof vi.fn>;
const mock_put = api_client.put as unknown as ReturnType<typeof vi.fn>;
const mock_post = api_client.post as unknown as ReturnType<typeof vi.fn>;
const mock_deserialize = DoubleRatchet.deserialize as unknown as ReturnType<
  typeof vi.fn
>;
const mock_list_local = list_ratchet_conversations as unknown as ReturnType<
  typeof vi.fn
>;
const mock_load_local = load_ratchet_state as unknown as ReturnType<
  typeof vi.fn
>;
const mock_save = save_ratchet_state as unknown as ReturnType<typeof vi.fn>;

function encode_id(conversation_id: string): string {
  return btoa(conversation_id);
}

const DEFAULT_CONTAINER = { state: { stub: true } };
let container: unknown = DEFAULT_CONTAINER;

async function aes_key(fill: number): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new Uint8Array(32).fill(fill),
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"],
  );
}

async function listed(
  conversation_id: string,
  version: number,
  with_state = true,
  seal_fill = 0,
) {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    await aes_key(seal_fill),
    new TextEncoder().encode(JSON.stringify(container)),
  );

  return {
    id: conversation_id,
    conversation_id: encode_id(conversation_id),
    encrypted_state: with_state
      ? array_to_base64(new Uint8Array(sealed))
      : undefined,
    state_nonce: with_state ? array_to_base64(nonce) : undefined,
    state_version: version,
    updated_at: "now",
  };
}

function fake_ratchet(conversation_id: string, version = 0, dirty = false) {
  return {
    conversation_id,
    mark_synced: vi.fn(),
    is_dirty_since_sync: () => dirty,
    get_state_version: () => version,
    get_conversation_id: () => conversation_id,
  };
}

async function make_key(): Promise<RatchetSyncKey> {
  const key = await aes_key(0);

  return { state_key: key, compat_key: key, user_id: "user-1" };
}

function state_fetches(): unknown[][] {
  return mock_get.mock.calls.filter((call) =>
    String(call[0]).includes("/state/"),
  );
}

describe("sync_all_ratchet_states with listed states", () => {
  beforeEach(() => {
    mock_get.mockReset();
    mock_put.mockReset();
    mock_post.mockReset();
    mock_deserialize.mockReset();
    mock_list_local.mockReset();
    mock_load_local.mockReset();
    mock_save.mockReset();

    vi.restoreAllMocks();
    container = DEFAULT_CONTAINER;
    mock_deserialize.mockImplementation(() => fake_ratchet("restored"));
    mock_save.mockResolvedValue(undefined);
  });

  it("restores conversations missing locally without one request each", async () => {
    const ids = Array.from({ length: 25 }, (_, index) => `conv-${index}`);

    mock_get.mockResolvedValue({
      data: await Promise.all(ids.map((id) => listed(id, 3))),
    });
    mock_list_local.mockResolvedValue([]);

    const result = await sync_all_ratchet_states(await make_key());

    expect(mock_get).toHaveBeenCalledTimes(1);
    expect(state_fetches()).toHaveLength(0);
    expect(mock_save).toHaveBeenCalledTimes(25);
    expect(result.synced.sort()).toEqual([...ids].sort());
    expect(result.errors).toEqual([]);
  });

  it("merges a newer server state from the listing into local", async () => {
    const ratchet_state = {
      dh_keypair: { public_key: "pub", secret_key: "sec" },
      dh_remote_public: "remote",
      root_key: "root",
      chain_key_send: "send",
      chain_key_recv: "recv",
      send_message_number: 1,
      recv_message_number: 1,
      previous_chain_length: 0,
      skipped_message_keys: [],
      version: 1,
      dirty_since_sync: false,
      created_at: 1,
      updated_at: 1,
    };
    const local = {
      ...fake_ratchet("conv-a", 2),
      serialize: vi.fn().mockResolvedValue({
        state: ratchet_state,
        conversation_id: "conv-a",
      }),
      adopt_state: vi.fn(),
    };

    container = {
      state: {
        ...ratchet_state,
        send_message_number: 6,
        chain_key_send: "send-ahead",
        conversation_id: "conv-a",
      },
      conversation_id: "conv-a",
      sync_version: 5,
    };
    mock_get.mockResolvedValue({ data: [await listed("conv-a", 5)] });
    mock_list_local.mockResolvedValue(["conv-a"]);
    mock_load_local.mockResolvedValue(local);

    const result = await sync_all_ratchet_states(await make_key());

    expect(state_fetches()).toHaveLength(0);
    expect(mock_deserialize).not.toHaveBeenCalled();
    expect(local.adopt_state.mock.calls[0][0].state.chain_key_send).toBe(
      "send-ahead",
    );
    expect(local.mark_synced).toHaveBeenCalledTimes(1);
    expect(mock_save).toHaveBeenCalledWith(local, null, "user-1");
    expect(result.synced).toEqual(["conv-a"]);
  });

  it("refuses a newer listed state without a version over local state", async () => {
    const local = {
      ...fake_ratchet("conv-a", 2),
      serialize: vi.fn().mockResolvedValue({
        state: { root_key: "local" },
        conversation_id: "conv-a",
      }),
      adopt_state: vi.fn(),
    };

    mock_get.mockResolvedValue({ data: [await listed("conv-a", 5)] });
    mock_list_local.mockResolvedValue(["conv-a"]);
    mock_load_local.mockResolvedValue(local);

    const result = await sync_all_ratchet_states(await make_key());

    expect(result.synced).toEqual([]);
    expect(result.errors.map((e) => e.conversation_id)).toEqual(["conv-a"]);
    expect(local.adopt_state).not.toHaveBeenCalled();
    expect(mock_save).not.toHaveBeenCalled();
  });

  it("leaves an up-to-date local state untouched", async () => {
    mock_get.mockResolvedValue({ data: [await listed("conv-a", 2)] });
    mock_list_local.mockResolvedValue(["conv-a"]);
    mock_load_local.mockResolvedValue(fake_ratchet("conv-a", 2));

    vi.mocked(decrypt_aes_gcm_with_fallback).mockClear();
    vi.mocked(decrypt_with_legacy_derived_keys).mockClear();

    const result = await sync_all_ratchet_states(await make_key());

    expect(mock_get).toHaveBeenCalledTimes(1);
    expect(decrypt_with_legacy_derived_keys).not.toHaveBeenCalled();
    expect(decrypt_aes_gcm_with_fallback).not.toHaveBeenCalled();
    expect(mock_put).not.toHaveBeenCalled();
    expect(mock_save).not.toHaveBeenCalled();
    expect(result.synced).toEqual([]);
  });

  it("falls back to a single fetch when the listing has no state", async () => {
    const without_state = await listed("conv-old", 1, false);
    const with_state = await listed("conv-old", 1);

    mock_get.mockImplementation(async (endpoint: string) => {
      if (endpoint.endsWith("/states")) {
        return { data: [without_state] };
      }

      return { data: with_state };
    });
    mock_list_local.mockResolvedValue([]);

    const result = await sync_all_ratchet_states(await make_key());

    expect(state_fetches()).toHaveLength(1);
    expect(result.synced).toEqual(["conv-old"]);
  });

  it("reports a state that fails to decrypt and keeps going", async () => {
    mock_get.mockResolvedValue({
      data: [
        await listed("conv-bad", 1, true, 9),
        await listed("conv-good", 1),
      ],
    });
    mock_list_local.mockResolvedValue([]);

    const result = await sync_all_ratchet_states(await make_key());

    expect(result.errors.map((e) => e.conversation_id)).toEqual(["conv-bad"]);
    expect(result.synced).toEqual(["conv-good"]);
    expect(mock_save).toHaveBeenCalledTimes(1);
  });

  it("stops when another account opens during the sync", async () => {
    mock_get.mockResolvedValue({
      data: [
        await listed("conv-1", 1),
        await listed("conv-2", 1),
        await listed("conv-3", 1),
      ],
    });
    mock_list_local.mockResolvedValue([]);
    mock_save.mockImplementationOnce(async () => {
      clear_vault_from_memory();
    });

    const result = await sync_all_ratchet_states(await make_key());

    expect(mock_save).toHaveBeenCalledTimes(1);
    expect(result.synced).toEqual(["conv-1"]);
  });

  it("saves nothing for the previous account after a switch", async () => {
    const data = [await listed("conv-1", 1), await listed("conv-2", 1)];

    mock_get.mockImplementation(async () => {
      clear_vault_from_memory();

      return { data };
    });
    mock_list_local.mockResolvedValue([]);

    const result = await sync_all_ratchet_states(await make_key());

    expect(mock_save).not.toHaveBeenCalled();
    expect(result.synced).toEqual([]);
  });
});
