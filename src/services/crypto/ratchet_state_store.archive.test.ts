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
import type {
  DoubleRatchet,
  SerializedState,
} from "@/services/crypto/double_ratchet";

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  failing_read: null as string | null,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
    if (h.failing_read === key) {
      h.failing_read = null;
      throw new Error("storage closed");
    }

    return h.store.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : undefined;
  }),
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

import { encrypted_delete } from "@/services/crypto/encrypted_storage";
import {
  ARCHIVED_RATCHET_STATE_MAX_AGE_MS,
  archive_ratchet_state,
  load_archived_ratchet_states,
  load_ratchet_state,
  prune_ratchet_archives,
  read_ratchet_index,
  save_ratchet_state,
} from "@/services/crypto/ratchet_state_store";
import {
  RATCHET_STATE_PREFIX,
  scoped_get,
  scoped_set,
} from "@/services/crypto/storage_key_names";

const CONVERSATION = "conv-1";
const DAY_MS = 24 * 60 * 60 * 1000;
const START = Date.UTC(2026, 10, 1);

type StoredArchive = SerializedState & {
  archived_at?: number;
  promoted_to?: string;
};

function make_state(tag: string, created_at?: number): SerializedState {
  return {
    conversation_id: CONVERSATION,
    state: {
      dh_keypair: { public_key: `pub-${tag}`, private_key: `priv-${tag}` },
      root_key: `root-${tag}`,
      created_at,
    },
  } as unknown as SerializedState;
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

async function read_raw(): Promise<StoredArchive[] | null | undefined> {
  return scoped_get<StoredArchive[]>(
    RATCHET_STATE_PREFIX,
    "user-1",
    `${CONVERSATION}_archive`,
    await storage_key(),
    { include_unscoped: false },
  );
}

async function write_raw(entries: StoredArchive[]): Promise<void> {
  await scoped_set(
    RATCHET_STATE_PREFIX,
    "user-1",
    `${CONVERSATION}_archive`,
    entries,
    await storage_key(),
  );
}

async function loaded_tags(): Promise<string[]> {
  const loaded = (await load_archived_ratchet_states(
    CONVERSATION,
  )) as unknown as Array<{ data: SerializedState }>;

  return loaded.map((entry) => entry.data.state.root_key);
}

describe("archived ratchet state expiry", () => {
  beforeEach(() => {
    h.store.clear();
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(START);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("matches the 30 day skipped key window", () => {
    expect(ARCHIVED_RATCHET_STATE_MAX_AGE_MS).toBe(30 * DAY_MS);
  });

  it("stamps each archived state with the time it was archived", async () => {
    await archive_ratchet_state(make_state("a"));

    const raw = await read_raw();

    expect(raw).toHaveLength(1);
    expect(raw![0].archived_at).toBe(START);
  });

  it("keeps an archived state inside the window for late messages", async () => {
    await archive_ratchet_state(make_state("a"));
    vi.setSystemTime(START + 29 * DAY_MS);

    expect(await loaded_tags()).toEqual(["root-a"]);
  });

  it("drops an archived state once the window has passed and deletes it from storage", async () => {
    await archive_ratchet_state(make_state("a"));
    vi.setSystemTime(START + 31 * DAY_MS);

    expect(await loaded_tags()).toEqual([]);
    expect(await read_raw()).toEqual([]);
  });

  it("keeps a state that is archived while an expired one is removed", async () => {
    await archive_ratchet_state(make_state("a"));
    vi.setSystemTime(START + 31 * DAY_MS);

    let late: Promise<unknown> | null = null;
    const archive_late = () =>
      (late ??= archive_ratchet_state(make_state("b")));

    vi.mocked(encrypted_delete).mockImplementationOnce(async (key) => {
      await archive_late();
      h.store.delete(key);
    });

    await loaded_tags();
    await archive_late();
    vi.mocked(encrypted_delete).mockReset();
    vi.mocked(encrypted_delete).mockImplementation(async (key) => {
      h.store.delete(key);
    });

    expect(await loaded_tags()).toEqual(["root-b"]);
  });

  it("prunes expired states when a new state is archived", async () => {
    await archive_ratchet_state(make_state("a"));
    vi.setSystemTime(START + 20 * DAY_MS);
    await archive_ratchet_state(make_state("b"));
    vi.setSystemTime(START + 31 * DAY_MS);
    await archive_ratchet_state(make_state("c"));

    const raw = await read_raw();

    expect(raw!.map((entry) => entry.state.root_key)).toEqual([
      "root-b",
      "root-c",
    ]);
  });

  it("keeps the original archive time when the same state is archived again", async () => {
    await archive_ratchet_state(make_state("a"));
    vi.setSystemTime(START + 10 * DAY_MS);
    await archive_ratchet_state(make_state("a"));

    const raw = await read_raw();

    expect(raw).toHaveLength(1);
    expect(raw![0].archived_at).toBe(START);
  });

  it("keeps the first archive time when the archived session steps forward", async () => {
    await archive_ratchet_state(make_state("a", 1));
    vi.setSystemTime(START + 20 * DAY_MS);
    await archive_ratchet_state(make_state("a2", 1));

    const raw = await read_raw();

    expect(raw!.map((entry) => entry.state.root_key)).toEqual(["root-a2"]);
    expect(raw![0].archived_at).toBe(START);

    vi.setSystemTime(START + 31 * DAY_MS);
    expect(await loaded_tags()).toEqual([]);
  });

  it("keeps a different session that shares a start time", async () => {
    const first = make_state("a", 1);
    const second = make_state("b", 1);

    (first.state as { remote_identity_key?: string }).remote_identity_key =
      "peer-1";
    (second.state as { remote_identity_key?: string }).remote_identity_key =
      "peer-2";
    await archive_ratchet_state(first);
    await archive_ratchet_state(second);

    expect(await loaded_tags()).toEqual(["root-a", "root-b"]);
  });

  it("does not replace an archived session with an earlier step of it", async () => {
    const ahead = make_state("a2", 1);
    const behind = make_state("a", 1);

    (ahead.state as { epoch?: number }).epoch = 4;
    (behind.state as { epoch?: number }).epoch = 2;
    await archive_ratchet_state(ahead);
    await archive_ratchet_state(behind);

    expect(await loaded_tags()).toEqual(["root-a2"]);
  });

  it("treats legacy archives without a time as archived now instead of deleting them", async () => {
    await write_raw([make_state("old")]);

    expect(await loaded_tags()).toEqual(["root-old"]);
    expect((await read_raw())![0].archived_at).toBe(START);

    vi.setSystemTime(START + 29 * DAY_MS);
    expect(await loaded_tags()).toEqual(["root-old"]);

    vi.setSystemTime(START + 31 * DAY_MS);
    expect(await loaded_tags()).toEqual([]);
  });

  it("counts an archive time ahead of the clock from now", async () => {
    await write_raw([
      { ...make_state("ahead"), archived_at: START + 400 * DAY_MS },
    ]);

    expect(await loaded_tags()).toEqual(["root-ahead"]);
    expect((await read_raw())![0].archived_at).toBe(START);

    vi.setSystemTime(START + 31 * DAY_MS);
    expect(await loaded_tags()).toEqual([]);
  });

  it("keeps only the two most recent archived states", async () => {
    for (const tag of ["a", "b", "c", "d"]) {
      await archive_ratchet_state(make_state(tag));
    }

    expect(await loaded_tags()).toEqual(["root-c", "root-d"]);
  });

  it("keeps an archived state that still holds keys for late messages", async () => {
    const waiting = make_state("a");

    waiting.state.skipped_message_keys = [
      {
        dh_public: "dh-a",
        message_number: 0,
        message_key: "key-a",
        timestamp: START,
      },
    ];
    await archive_ratchet_state(waiting);

    for (const tag of ["b", "c", "d"]) {
      await archive_ratchet_state(make_state(tag));
    }

    expect(await loaded_tags()).toEqual(["root-a", "root-d"]);
  });

  it("keeps pending keys while the sender changes keys several times", async () => {
    const finished = make_state("b");
    const receiving = ["a", "c", "d"].map((tag) => {
      const session = make_state(tag);

      session.state.chain_key_recv = `chain-${tag}`;

      return session;
    });

    await archive_ratchet_state(receiving[0]);
    await archive_ratchet_state(finished);
    await archive_ratchet_state(receiving[1]);

    expect(await loaded_tags()).toEqual(["root-a", "root-c"]);

    await archive_ratchet_state(receiving[2]);

    expect(await loaded_tags()).toEqual(["root-c", "root-d"]);
  });

  it("deletes an expired archive of an untouched conversation on the scheduled sweep", async () => {
    h.store.set("ratchet_conversation_index_user-1", [CONVERSATION]);
    await archive_ratchet_state(make_state("a"));
    vi.setSystemTime(START + 31 * DAY_MS);

    await prune_ratchet_archives();

    expect(await read_raw()).toEqual([]);
  });

  it("trims an archive written by an older release to the cap on the sweep", async () => {
    h.store.set("ratchet_conversation_index_user-1", [CONVERSATION]);
    await write_raw(
      ["a", "b", "c"].map((tag) => ({
        ...make_state(tag),
        archived_at: START,
      })),
    );

    await prune_ratchet_archives();

    expect((await read_raw())!.map((entry) => entry.state.root_key)).toEqual([
      "root-b",
      "root-c",
    ]);
  });

  it("keeps both states when two are archived at the same time", async () => {
    await Promise.all([
      archive_ratchet_state(make_state("a")),
      archive_ratchet_state(make_state("b")),
    ]);

    expect((await loaded_tags()).sort()).toEqual(["root-a", "root-b"]);
  });

  it("lists both conversations when two are indexed at the same time", async () => {
    const key = await storage_key();

    for (const id of ["conv-1", "conv-2"]) {
      await scoped_set(
        RATCHET_STATE_PREFIX,
        "user-1",
        id,
        { ...make_state(id), conversation_id: id },
        key,
      );
    }

    await Promise.all([
      load_ratchet_state("conv-1"),
      load_ratchet_state("conv-2"),
    ]);

    expect((await read_ratchet_index()).sort()).toEqual(["conv-1", "conv-2"]);
  });

  it("hands the ratchet only the serialized state, not the archive time", async () => {
    await archive_ratchet_state(make_state("a"));

    const loaded = (await load_archived_ratchet_states(
      CONVERSATION,
    )) as unknown as Array<{ data: Record<string, unknown> }>;

    expect(Object.keys(loaded[0].data).sort()).toEqual([
      "conversation_id",
      "state",
    ]);
  });
});

describe("an archive that cannot be read while its session is saved", () => {
  beforeEach(() => {
    h.store.clear();
    h.failing_read = null;
  });

  it("stays whole until a later save has read it", async () => {
    const session = make_state("a", 1);
    const reached_chains = [{ dh_public: "chain-a", from: 0, to: 4 }];
    const learned = vi.fn();
    const ratchet = {
      serialize: async () => session,
      learn_reached_chains: learned,
    } as unknown as DoubleRatchet;

    await write_raw([{ ...session, reached_chains, archived_at: Date.now() }]);

    const archive_key = [...h.store].find(([, value]) =>
      Array.isArray(value),
    )![0];
    const before = JSON.stringify(h.store.get(archive_key));

    h.failing_read = archive_key;
    await save_ratchet_state(ratchet);

    expect(h.failing_read).toBeNull();
    expect(JSON.stringify(h.store.get(archive_key))).toBe(before);
    expect(learned).not.toHaveBeenCalled();

    await save_ratchet_state(ratchet);

    expect(learned).toHaveBeenLastCalledWith(reached_chains);
    expect((await read_raw())?.length ?? 0).toBe(0);
  });
});

describe("an archived session saved as the current one", () => {
  const PROMOTION = "promotion-1";

  function make_step(pending: number[]): SerializedState {
    const session = make_state("a", 1);

    session.state.skipped_message_keys = pending.map((message_number) => ({
      dh_public: "chain-a",
      message_number,
      message_key: `key-${message_number}`,
      timestamp: START,
    }));

    return session;
  }

  function as_ratchet(session: SerializedState): DoubleRatchet {
    return {
      serialize: async () => session,
      learn_reached_chains: vi.fn(),
    } as unknown as DoubleRatchet;
  }

  function archive_storage_key(): string {
    return [...h.store].find(([, value]) => Array.isArray(value))![0];
  }

  async function pending_in_archive(): Promise<number[][]> {
    return ((await read_raw()) ?? []).map(({ state }) =>
      (state.skipped_message_keys ?? []).map((key) => key.message_number),
    );
  }

  beforeEach(() => {
    h.store.clear();
    h.failing_read = null;
  });

  it("keeps its pending key when only another copy of the session is saved", async () => {
    await archive_ratchet_state(make_step([1]), {
      promoted: make_step([]),
      promotion: PROMOTION,
    });
    await save_ratchet_state(as_ratchet(make_step([])));

    expect(await pending_in_archive()).toEqual([[1]]);
  });

  it("drops the used key at a later save when the archive could not be read before", async () => {
    await archive_ratchet_state(make_step([1]), {
      promoted: make_step([]),
      promotion: PROMOTION,
    });

    const archive_key = archive_storage_key();

    h.failing_read = archive_key;
    await save_ratchet_state(as_ratchet(make_step([])), PROMOTION);
    h.failing_read = archive_key;
    await save_ratchet_state(as_ratchet(make_step([])));
    expect(h.failing_read).toBeNull();
    expect(await pending_in_archive()).toEqual([[1]]);

    await save_ratchet_state(as_ratchet(make_step([])));
    expect(await pending_in_archive()).toEqual([]);
  });

  it("hands the ratchet only the serialized state, not the saved promotion", async () => {
    await save_ratchet_state(as_ratchet(make_step([])), PROMOTION);

    const loaded = (await load_ratchet_state(CONVERSATION)) as unknown as {
      data: Record<string, unknown>;
    };

    expect(Object.keys(loaded.data).sort()).toEqual([
      "conversation_id",
      "state",
    ]);
  });

  it("loads and settles sessions stored without a named promotion", async () => {
    await scoped_set(
      RATCHET_STATE_PREFIX,
      "user-1",
      CONVERSATION,
      make_step([]),
      await storage_key(),
    );
    await write_raw([
      {
        ...make_step([1]),
        archived_at: Date.now(),
        promoted_to: "pub-a",
      },
    ]);

    expect(await load_ratchet_state(CONVERSATION)).not.toBeNull();
    expect(await loaded_tags()).toEqual(["root-a"]);

    await save_ratchet_state(as_ratchet(make_step([])));
    expect(await pending_in_archive()).toEqual([]);
  });
});
