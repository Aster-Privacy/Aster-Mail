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

const h = vi.hoisted(() => {
  type FakeState = {
    send_message_number: number;
    receive_message_number: number;
    dirty_since_sync: boolean;
    version: number;
  };

  class FakeRatchet {
    constructor(
      public state: FakeState,
      public conversation_id: string,
    ) {}

    static deserialize(data: { state?: FakeState; conversation_id: string }) {
      if (!data?.state) {
        const invalid = new Error("invalid");

        invalid.name = "InvalidRatchetStateError";
        throw invalid;
      }

      return new FakeRatchet(
        JSON.parse(JSON.stringify(data.state)),
        data.conversation_id,
      );
    }

    async serialize() {
      return {
        state: JSON.parse(JSON.stringify(this.state)),
        conversation_id: this.conversation_id,
      };
    }

    get_conversation_id() {
      return this.conversation_id;
    }

    is_dirty_since_sync() {
      return this.state.dirty_since_sync;
    }

    mark_synced() {
      this.state.dirty_since_sync = false;
    }

    get_state_version() {
      return this.state.version;
    }

    adopt_state(data: { state: FakeState }) {
      this.state = JSON.parse(JSON.stringify(data.state));
    }

    advance_send() {
      this.state.send_message_number += 1;
      this.state.dirty_since_sync = true;
    }

    advance_receive() {
      this.state.receive_message_number += 1;
      this.state.dirty_since_sync = true;
    }
  }

  return { store: new Map<string, unknown>(), FakeRatchet };
});

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "user-1",
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  on_keys_ready: () => () => {},
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => null,
  has_vault_in_memory: () => true,
}));

vi.mock("@/services/crypto/storage_write_key", () => ({
  load_storage_write_key_bytes: async () => new Uint8Array(32).fill(9),
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_unreadable: () => false,
  get_current_account_id: async () => "user-1",
}));

vi.mock("./double_ratchet", () => ({ DoubleRatchet: h.FakeRatchet }));

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => false),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { post: vi.fn(), put: vi.fn(), get: vi.fn(), delete: vi.fn() },
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: vi.fn(async () => null),
  decrypt_with_legacy_derived_keys: vi.fn(async () => null),
  get_fallback_key_set_epoch: () => 0,
}));

import {
  hand_off_sync,
  sync_all_ratchet_states,
  sync_ratchet_to_server,
  type RatchetSyncKey,
} from "./ratchet_sync";
import {
  clear_all_ratchet_states,
  load_ratchet_state,
  save_ratchet_state,
} from "./ratchet_state_store";
import { run_serialized_for_conversation } from "./ratchet_conversation";
import {
  RATCHET_STATE_PREFIX,
  scoped_get,
  scoped_set,
} from "./storage_key_names";

import { api_client } from "@/services/api/client";

type Fake = InstanceType<typeof h.FakeRatchet>;

const CONVERSATION = "conv-ordering";
const mock_get = api_client.get as unknown as ReturnType<typeof vi.fn>;
const mock_put = api_client.put as unknown as ReturnType<typeof vi.fn>;
const mock_post = api_client.post as unknown as ReturnType<typeof vi.fn>;

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });

  return { promise, resolve };
}

async function settle_ticks(count = 20): Promise<void> {
  for (let i = 0; i < count; i++) {
    await new Promise((r) => setTimeout(r, 0));
  }
}

function server_record(version: number) {
  return {
    data: {
      id: "1",
      conversation_id: btoa(CONVERSATION),
      encrypted_state: "x",
      state_nonce: "x",
      state_version: version,
      updated_at: "now",
    },
  };
}

async function storage_key(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new Uint8Array(32).fill(9),
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function sync_key(): Promise<RatchetSyncKey> {
  const key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(32),
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"],
  );

  return { state_key: key, compat_key: key, user_id: "user-1" };
}

async function seed(dirty: boolean): Promise<void> {
  await save_ratchet_state(
    h.FakeRatchet.deserialize({
      conversation_id: CONVERSATION,
      state: {
        send_message_number: 4,
        receive_message_number: 7,
        dirty_since_sync: dirty,
        version: 3,
      },
    }) as never,
  );
}

async function stored_state(): Promise<Fake["state"]> {
  const ratchet = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;

  return ratchet.state;
}

function locked_step(step: (ratchet: Fake) => void): Promise<void> {
  return run_serialized_for_conversation(CONVERSATION, async () => {
    const ratchet = (await load_ratchet_state(
      CONVERSATION,
    )) as unknown as Fake;

    step(ratchet);
    await save_ratchet_state(ratchet as never);
  });
}

describe("ratchet state sync ordering", () => {
  beforeEach(() => {
    h.store.clear();
    mock_get.mockReset();
    mock_put.mockReset();
    mock_post.mockReset();
  });

  it("keeps a send that lands while sync waits on the network", async () => {
    await seed(true);

    const post_gate = deferred<unknown>();

    mock_get.mockImplementation(async (path: string) =>
      path.endsWith("/states")
        ? { data: [] }
        : { error: "not found", code: "NOT_FOUND" },
    );
    mock_post.mockImplementation(() => post_gate.promise);

    const sync = sync_all_ratchet_states(await sync_key());

    await settle_ticks();
    expect(mock_post).toHaveBeenCalledTimes(1);

    const send = locked_step((ratchet) => ratchet.advance_send());

    await settle_ticks();
    post_gate.resolve(server_record(1));

    const result = await sync;

    await send;

    const final = await stored_state();

    expect(final.send_message_number).toBe(5);
    expect(final.receive_message_number).toBe(7);
    expect(result.errors).toEqual([]);
  });

  it("keeps a decrypt that lands while sync waits on the network", async () => {
    await seed(true);

    const put_gate = deferred<unknown>();

    mock_get.mockImplementation(async (path: string) =>
      path.endsWith("/states")
        ? {
            data: [
              {
                id: "1",
                conversation_id: btoa(CONVERSATION),
                state_version: 3,
                updated_at: "now",
              },
            ],
          }
        : { error: "not found", code: "NOT_FOUND" },
    );
    mock_put.mockImplementation(() => put_gate.promise);

    const sync = sync_all_ratchet_states(await sync_key());

    await settle_ticks();
    expect(mock_put).toHaveBeenCalledTimes(1);

    const decrypt = locked_step((ratchet) => ratchet.advance_receive());

    await settle_ticks();
    put_gate.resolve(server_record(4));

    await sync;
    await decrypt;

    const final = await stored_state();

    expect(final.receive_message_number).toBe(8);
    expect(final.send_message_number).toBe(4);
  });

  it("refuses a stale writer that loaded before a newer save", async () => {
    await seed(false);

    const stale = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;
    const fresh = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;

    fresh.advance_send();
    fresh.advance_send();
    await save_ratchet_state(fresh as never);

    stale.advance_receive();

    await expect(save_ratchet_state(stale as never)).rejects.toMatchObject({
      name: "StaleRatchetStateError",
    });

    const final = await stored_state();

    expect(final.send_message_number).toBe(6);
    expect(final.receive_message_number).toBe(7);
  });

  it("lets only one of two overlapping saves from the same revision land", async () => {
    await seed(false);

    const first = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;
    const second = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;

    first.advance_send();
    second.advance_receive();

    const outcomes = await Promise.allSettled([
      save_ratchet_state(first as never),
      save_ratchet_state(second as never),
    ]);
    const rejected = outcomes.filter((o) => o.status === "rejected");

    expect(rejected).toHaveLength(1);
    expect((rejected[0] as PromiseRejectedResult).reason).toMatchObject({
      name: "StaleRatchetStateError",
    });

    const final = await stored_state();

    expect(final.send_message_number + final.receive_message_number).toBe(12);
  });

  it("refuses a copy loaded before a clear once a new session is saved", async () => {
    await seed(false);

    const old_copy = (await load_ratchet_state(
      CONVERSATION,
    )) as unknown as Fake;

    await clear_all_ratchet_states();

    const new_session = h.FakeRatchet.deserialize({
      conversation_id: CONVERSATION,
      state: {
        send_message_number: 0,
        receive_message_number: 0,
        dirty_since_sync: false,
        version: 1,
      },
    });

    await save_ratchet_state(new_session as never);

    old_copy.advance_send();

    await expect(
      save_ratchet_state(old_copy as never),
    ).rejects.toMatchObject({ name: "StaleRatchetStateError" });

    const final = await stored_state();

    expect(final.send_message_number).toBe(0);
    expect(final.receive_message_number).toBe(0);
  });

  it("skips a server sync for a session handed off to its own lock", async () => {
    await seed(true);

    const ratchet = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;

    hand_off_sync(ratchet as never);
    await sync_ratchet_to_server(ratchet as never, await sync_key());

    expect(mock_get).not.toHaveBeenCalled();
    expect(mock_put).not.toHaveBeenCalled();
    expect(mock_post).not.toHaveBeenCalled();
  });

  it("loads and saves a stored state written before revisions existed", async () => {
    await scoped_set(
      RATCHET_STATE_PREFIX,
      "user-1",
      CONVERSATION,
      {
        conversation_id: CONVERSATION,
        state: {
          send_message_number: 2,
          receive_message_number: 1,
          dirty_since_sync: false,
          version: 1,
        },
      },
      await storage_key(),
    );

    const legacy = (await load_ratchet_state(CONVERSATION)) as unknown as Fake;

    expect(Object.keys(legacy.state)).not.toContain("write_revision");

    legacy.advance_send();
    await save_ratchet_state(legacy as never);
    legacy.advance_send();
    await save_ratchet_state(legacy as never);

    const raw = await scoped_get<{ write_revision?: number }>(
      RATCHET_STATE_PREFIX,
      "user-1",
      CONVERSATION,
      await storage_key(),
    );

    expect(raw?.write_revision).toBe(2);
    expect((await stored_state()).send_message_number).toBe(4);
  });
});
