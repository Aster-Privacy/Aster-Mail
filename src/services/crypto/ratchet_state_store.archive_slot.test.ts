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
import type { SerializedState } from "@/services/crypto/double_ratchet";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  locked: new Set<string>(),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => {
  const copy = (value: unknown) => JSON.parse(JSON.stringify(value));
  const read = (key: string) =>
    h.store.has(key) && !h.locked.has(key) ? copy(h.store.get(key)) : null;

  return {
    ...(
      await import("@/tests/fixtures/storage_name_support")
    ).storage_name_support(h.store),
    encrypted_get: vi.fn(async (key: string) => read(key)),
    encrypted_set: vi.fn(async (key: string, value: unknown) => {
      h.store.set(key, copy(value));
    }),
    encrypted_update: vi.fn(
      async (key: string, build: (current: unknown) => unknown) => {
        const next = copy(build(read(key)));

        h.locked.delete(key);
        h.store.set(key, next);
      },
    ),
    encrypted_delete: vi.fn(async (key: string) => {
      h.locked.delete(key);
      h.store.delete(key);
    }),
  };
});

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

vi.mock("@/services/crypto/double_ratchet", () => ({
  DoubleRatchet: {
    deserialize: (data: SerializedState) => ({
      serialize: async () => data,
      data,
    }),
  },
}));

import {
  archive_ratchet_state,
  delete_ratchet_state,
  load_archived_ratchet_states,
} from "@/services/crypto/ratchet_state_store";
import {
  archive_slot_name,
  MAX_ARCHIVE_SLOTS,
} from "@/services/crypto/ratchet_archive_slot";
import {
  RATCHET_STATE_PREFIX,
  scoped_storage_name,
} from "@/services/crypto/storage_key_names";

const CONVERSATION = "conv-1";

function make_state(tag: string): SerializedState {
  return {
    conversation_id: CONVERSATION,
    state: {
      dh_keypair: { public_key: `pub-${tag}`, private_key: `priv-${tag}` },
      root_key: `root-${tag}`,
    },
  } as unknown as SerializedState;
}

function slot_key(slot = 0): Promise<string> {
  return scoped_storage_name(
    RATCHET_STATE_PREFIX,
    "user-1",
    archive_slot_name(CONVERSATION, slot),
  );
}

async function loaded_tags(): Promise<string[]> {
  const loaded = (await load_archived_ratchet_states(
    CONVERSATION,
  )) as unknown as Array<{ data: SerializedState }>;

  return loaded.map((entry) => entry.data.state.root_key);
}

function session_entries(): string[] {
  return [...h.store.keys()].filter((key) =>
    key.startsWith(RATCHET_STATE_PREFIX),
  );
}

describe("archived sessions stored under another key", () => {
  beforeEach(() => {
    h.store.clear();
    h.locked.clear();
  });

  it("keeps an archive it cannot open when another session is archived", async () => {
    await archive_ratchet_state(make_state("a"));
    const first = await slot_key();
    const before = JSON.stringify(h.store.get(first));

    h.locked.add(first);
    await archive_ratchet_state(make_state("b"));

    expect(JSON.stringify(h.store.get(first))).toBe(before);
    expect(await loaded_tags()).toEqual(["root-b"]);
  });

  it("joins both archives once the first one opens again", async () => {
    await archive_ratchet_state(make_state("a"));
    const first = await slot_key();

    h.locked.add(first);
    await archive_ratchet_state(make_state("b"));
    h.locked.clear();

    expect(await loaded_tags()).toEqual(["root-a", "root-b"]);
    expect(session_entries()).toEqual([first]);
    expect(await loaded_tags()).toEqual(["root-a", "root-b"]);
  });

  it("joins closed archives up to the archive limit when the key changes more than once", async () => {
    await archive_ratchet_state(make_state("a"));
    h.locked.add(await slot_key(0));
    await archive_ratchet_state(make_state("b"));
    h.locked.add(await slot_key(1));
    await archive_ratchet_state(make_state("c"));

    expect(await loaded_tags()).toEqual(["root-c"]);

    h.locked.delete(await slot_key(0));
    expect(await loaded_tags()).toEqual(["root-a", "root-c"]);

    h.locked.clear();
    expect((await loaded_tags()).sort()).toEqual(["root-b", "root-c"]);
    expect(session_entries()).toEqual([await slot_key(0)]);
  });

  it("keeps archiving when every slot is closed", async () => {
    for (let slot = 0; slot < MAX_ARCHIVE_SLOTS; slot++) {
      await archive_ratchet_state(make_state(`closed-${slot}`));
      h.locked.add(await slot_key(slot));
    }

    const first = JSON.stringify(h.store.get(await slot_key(0)));

    expect(await loaded_tags()).toEqual([]);

    await archive_ratchet_state(make_state("latest"));

    expect(await loaded_tags()).toEqual(["root-latest"]);
    expect(session_entries()).toHaveLength(MAX_ARCHIVE_SLOTS);
    expect(JSON.stringify(h.store.get(await slot_key(0)))).toBe(first);
  });

  it("uses one entry while the archive opens", async () => {
    await archive_ratchet_state(make_state("a"));
    await archive_ratchet_state(make_state("b"));

    expect(await loaded_tags()).toEqual(["root-a", "root-b"]);
    expect(session_entries()).toEqual([await slot_key()]);
  });

  it("removes every archive with the conversation", async () => {
    await archive_ratchet_state(make_state("a"));
    h.locked.add(await slot_key());
    await archive_ratchet_state(make_state("b"));

    await delete_ratchet_state(CONVERSATION);

    expect(session_entries()).toEqual([]);
  });
});
