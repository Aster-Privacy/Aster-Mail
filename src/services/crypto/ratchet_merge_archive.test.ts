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
import type { SerializedState } from "./double_ratchet";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ store: new Map<string, unknown>() }));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? structuredClone(h.store.get(key)) : undefined,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, structuredClone(value));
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
  has_vault_in_memory: () => true,
}));

vi.mock("@/services/crypto/storage_write_key", () => ({
  load_storage_write_key_bytes: async () => new Uint8Array(32).fill(9),
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_unreadable: () => false,
  get_current_account_id: async () => "user-1",
}));

import { DoubleRatchet, generate_keypair } from "./double_ratchet";
import { archive_session_left_by_merge } from "./ratchet_merge_archive";
import {
  archived_session_supersedes,
  merge_ratchet_states,
  seen_chains,
} from "./ratchet_state_merge";
import {
  archive_ratchet_state,
  load_archived_ratchet_states,
} from "./ratchet_state_store";

const CONVERSATION = "conversation-1";

async function open_session(identity: string) {
  const shared_secret = crypto.getRandomValues(new Uint8Array(32));
  const keypair = await generate_keypair();
  const sender = await DoubleRatchet.init_sender(
    shared_secret,
    keypair.public_key,
    CONVERSATION,
  );
  const receiver = await DoubleRatchet.init_receiver(
    shared_secret,
    keypair,
    CONVERSATION,
    identity,
  );

  return { sender, receiver };
}

async function receive_out_of_order(identity: string) {
  const { sender, receiver } = await open_session(identity);
  const delayed = await sender.encrypt("delayed");

  await receiver.decrypt(await sender.encrypt("on time"));

  return { delayed, state: await receiver.serialize() };
}

function with_epoch(state: SerializedState, epoch: number): SerializedState {
  return { ...state, state: { ...state.state, epoch } };
}

function with_updated_at(
  state: SerializedState,
  updated_at: number,
): SerializedState {
  return { ...state, state: { ...state.state, updated_at } };
}

function with_created_at(
  state: SerializedState,
  created_at: number,
): SerializedState {
  return { ...state, state: { ...state.state, created_at } };
}

async function open_archived(
  message: Awaited<ReturnType<DoubleRatchet["encrypt"]>>,
) {
  for (const session of await load_archived_ratchet_states(CONVERSATION)) {
    const plaintext = await session.decrypt(message).catch(() => null);

    if (plaintext !== null) return { plaintext, session };
  }

  return null;
}

describe("the session a merge leaves behind", () => {
  beforeEach(() => h.store.clear());

  it("opens delayed mail of the earlier identity when the local session is kept", async () => {
    const server = await receive_out_of_order("identity-a");
    const local = await receive_out_of_order("identity-b");

    await archive_session_left_by_merge(
      with_epoch(local.state, 5),
      with_epoch(server.state, 1),
      true,
    );

    expect((await open_archived(server.delayed))?.plaintext).toBe("delayed");
  });

  it("does not hand back a key that was used since the last merge", async () => {
    const server = await receive_out_of_order("identity-a");
    const local = await receive_out_of_order("identity-b");
    const merge = () =>
      archive_session_left_by_merge(
        with_epoch(local.state, 5),
        with_epoch(server.state, 1),
        true,
      );

    await merge();

    const opened = await open_archived(server.delayed);

    expect(opened?.plaintext).toBe("delayed");
    await archive_ratchet_state(await opened!.session.serialize());
    await merge();

    expect(await open_archived(server.delayed)).toBeNull();
    expect(await load_archived_ratchet_states(CONVERSATION)).toHaveLength(1);
  });

  it("keeps the local session when the server copy is kept", async () => {
    const server = await receive_out_of_order("identity-a");
    const local = await receive_out_of_order("identity-b");

    await archive_session_left_by_merge(
      with_created_at(with_epoch(local.state, 1), 1_000),
      with_created_at(with_epoch(server.state, 5), 2_000),
      true,
    );

    expect((await open_archived(local.delayed))?.plaintext).toBe("delayed");
    expect(await open_archived(server.delayed)).toBeNull();
  });

  it("archives nothing when both copies belong to one sender", async () => {
    const server = await receive_out_of_order("identity-a");
    const local = await receive_out_of_order("identity-a");

    await archive_session_left_by_merge(
      with_created_at(with_epoch(local.state, 5), 1_000),
      with_created_at(with_epoch(server.state, 1), 1_000),
      true,
    );

    expect(await load_archived_ratchet_states(CONVERSATION)).toHaveLength(0);
  });

  it("opens delayed mail of an older session of the same sender", async () => {
    const earlier = await receive_out_of_order("identity-a");
    const restarted = await receive_out_of_order("identity-a");
    const local = with_created_at(with_epoch(restarted.state, 1), 2_000);
    const server = with_updated_at(
      with_created_at(with_epoch(earlier.state, 5), 1_000),
      1_500,
    );
    const archived = await archive_session_left_by_merge(local, server, true);
    const merged = merge_ratchet_states(local, server, true, archived);

    expect(merged.state.root_key).toBe(local.state.root_key);
    expect((await open_archived(earlier.delayed))?.plaintext).toBe("delayed");
    expect(
      await DoubleRatchet.deserialize(merged).decrypt(restarted.delayed),
    ).toBe("delayed");
  });

  it("does not replace a newer archived copy of the same session", async () => {
    const server = await receive_out_of_order("identity-a");
    const local = await receive_out_of_order("identity-b");
    const newer = with_epoch(server.state, 3);

    await archive_ratchet_state({
      ...newer,
      state: { ...newer.state, skipped_message_keys: [] },
    });
    await archive_session_left_by_merge(
      with_epoch(local.state, 5),
      with_epoch(server.state, 1),
      true,
    );

    const archived = await load_archived_ratchet_states(CONVERSATION);

    expect(archived).toHaveLength(1);
    expect((await archived[0].serialize()).state.epoch).toBe(3);
    expect(await open_archived(server.delayed)).toBeNull();
  });

  it("does not let an earlier server copy take over the active session", async () => {
    const server = await receive_out_of_order("identity-a");
    const local = await receive_out_of_order("identity-b");
    const active = with_created_at(with_epoch(local.state, 5), 2_000);

    await archive_session_left_by_merge(
      active,
      with_created_at(with_epoch(server.state, 1), 1_000),
      true,
    );

    const opened = await open_archived(server.delayed);

    expect(opened?.plaintext).toBe("delayed");
    expect(
      archived_session_supersedes(await opened!.session.serialize(), active),
    ).toBe(false);
  });

  async function replace_session() {
    const earlier = await receive_out_of_order("identity-a");
    const next = await open_session("identity-b");

    await next.receiver.decrypt(await next.sender.encrypt("restarted"));

    const opened = await next.receiver.serialize();
    const server = with_updated_at(
      with_epoch(earlier.state, 7),
      opened.state.created_at + 1,
    );
    const current = {
      ...opened,
      state: { ...opened.state, received_chains: seen_chains(server.state) },
    };

    await archive_ratchet_state(server);

    return { delayed: earlier.delayed, server, current };
  }

  async function absorb(local: SerializedState, server: SerializedState) {
    const archived = await archive_session_left_by_merge(local, server, true);

    return merge_ratchet_states(local, server, true, archived);
  }

  it("opens delayed mail after the server copy of a replaced session wins", async () => {
    const { delayed, server, current } = await replace_session();
    const merged = await absorb(current, server);

    expect(await DoubleRatchet.deserialize(merged).decrypt(delayed)).toBe(
      "delayed",
    );

    await archive_ratchet_state(merged);

    expect((await open_archived(delayed))?.plaintext).toBe("delayed");
  });

  it("keeps a used key closed after the server copy of a replaced session wins", async () => {
    const { delayed, server, current } = await replace_session();
    const opened = await open_archived(delayed);

    expect(opened?.plaintext).toBe("delayed");
    await archive_ratchet_state(await opened!.session.serialize());

    const merged = await absorb(current, server);

    expect(merged.state.skipped_message_keys).toEqual([]);
    await expect(
      DoubleRatchet.deserialize(merged).decrypt(delayed),
    ).rejects.toThrow();
  });
});
