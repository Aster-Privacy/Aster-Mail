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
import type { RatchetState, SerializedState } from "./double_ratchet";

import { describe, it, expect, vi } from "vitest";

import {
  settle_archive,
  trim_archive,
  with_archived_session,
  with_promoted_session,
} from "./ratchet_archive_entries";
import { merge_discards_local_epoch } from "./ratchet_state_merge";
import { MAX_TOTAL_SKIPPED_KEYS } from "./ratchet_state_shape";

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(),
  encrypted_set: vi.fn(),
  encrypted_delete: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
}));

function make_session(
  tag: string,
  pending: number[],
  overrides: Partial<RatchetState> = {},
): SerializedState {
  return {
    conversation_id: "conversation-archive-entries",
    state: {
      dh_keypair: { public_key: `pub-${tag}`, secret_key: `priv-${tag}` },
      dh_remote_public: "remote",
      root_key: `root-${tag}`,
      chain_key_recv: `chain-${tag}`,
      remote_identity_key: "identity",
      created_at: 1_000,
      updated_at: 1_000,
      epoch: 1,
      skipped_message_keys: pending.map((message_number) => ({
        dh_public: "chain",
        message_number,
        message_key: `key-${message_number}`,
        timestamp: 1_000,
      })),
      ...overrides,
    },
  } as unknown as SerializedState;
}

function number_range(from: number, count: number): number[] {
  return Array.from({ length: count }, (_, index) => from + index);
}

function pending_numbers({ state }: SerializedState): number[] {
  return (state.skipped_message_keys ?? []).map((key) => key.message_number);
}

describe("archived sessions next to the current one", () => {
  it("keeps an archived epoch that a merge set aside", () => {
    const local = make_session("local", [1, 2]);
    const remote = make_session("remote", [2], { epoch: 2 });

    expect(merge_discards_local_epoch(local, remote, true)).toBe(true);

    const { kept, changed } = settle_archive([local], remote, null);

    expect(changed).toBe(true);
    expect(kept).toHaveLength(1);
    expect(kept[0].state.root_key).toBe("root-local");
    expect(kept[0].state.chain_key_recv).toBe("chain-local");
    expect(pending_numbers(kept[0])).toEqual([1]);
  });

  it("drops an archived copy of the current epoch", () => {
    const current = make_session("current", [1]);

    expect(settle_archive([current], current, null)).toEqual({
      kept: [],
      changed: true,
    });
  });

  it("keeps only the pending keys the current epoch lacks", () => {
    const archived = make_session("current", [1, 2]);
    const current = make_session("current", [2]);
    const { kept, changed } = settle_archive([archived], current, null);

    expect(changed).toBe(true);
    expect(kept.map(pending_numbers)).toEqual([[1]]);
    expect(kept[0].state.chain_key_recv).toBeNull();
    expect(settle_archive(kept, current, null)).toEqual({
      kept,
      changed: false,
    });
  });

  it("drops an archived copy whose missing key the replaced state still held", () => {
    const archived = make_session("current", [1, 2]);
    const current = make_session("current", [2]);

    expect(settle_archive([archived], current, archived).kept).toEqual([]);
  });

  it("keeps the oldest pending key when the current session had no room for it", () => {
    const archived = make_session("current", [0, 1]);
    const replaced = make_session(
      "current",
      number_range(0, MAX_TOTAL_SKIPPED_KEYS),
    );
    const current = make_session(
      "current",
      number_range(1, MAX_TOTAL_SKIPPED_KEYS),
    );
    const { kept } = settle_archive([archived], current, replaced);

    expect(kept.map(pending_numbers)).toEqual([[0]]);
  });

  it("drops the copy of a used key while the current session is full", () => {
    const archived = make_session("current", [1_500]);
    const replaced = make_session(
      "current",
      number_range(0, MAX_TOTAL_SKIPPED_KEYS),
    );
    const current = make_session(
      "current",
      number_range(0, MAX_TOTAL_SKIPPED_KEYS + 1).filter(
        (message_number) => message_number !== 1_500,
      ),
    );

    expect(settle_archive([archived], current, replaced).kept).toEqual([]);
  });

  it("makes room by dropping a session without pending keys first", () => {
    const pending = make_session("pending", [1], { created_at: 1 });
    const empty = make_session("empty", [], { created_at: 2 });
    const newest = make_session("newest", [], { created_at: 3 });

    expect(
      trim_archive([pending, empty, newest]).map(({ state }) => state.root_key),
    ).toEqual(["root-pending", "root-newest"]);
  });

  it("makes room by dropping a finished session before any other", () => {
    const empty = make_session("empty", [], { created_at: 1 });
    const finished = make_session("finished", [], {
      created_at: 2,
      chain_key_recv: null,
    });
    const newest = make_session("newest", [1], { created_at: 3 });

    expect(
      trim_archive([empty, finished, newest]).map(({ state }) => state.root_key),
    ).toEqual(["root-empty", "root-newest"]);
  });

  it("leaves pending keys with a session the current one cannot open for", () => {
    const archived = make_session("archived", [1], { session_binding: "one" });
    const current = make_session("current", [1], { session_binding: "two" });
    const { kept, changed } = settle_archive([archived], current, null);

    expect(changed).toBe(false);
    expect(kept.map(pending_numbers)).toEqual([[1]]);
  });
});

describe("marks on archived keys", () => {
  it.each([
    ["the same", 1],
    ["an earlier", 0],
  ])("keeps a mark when %s epoch is archived again", (_name, epoch) => {
    const marked = make_session("one", [1]);
    const plain = make_session("one", [1]);

    marked.state.skipped_message_keys[0].replayed = true;
    (epoch === 0 ? marked : plain).state.epoch = epoch;

    const [previous, next] = epoch === 0 ? [plain, marked] : [marked, plain];
    const [entry] = with_archived_session([previous], next, 2_000);

    expect(entry.state.skipped_message_keys).toMatchObject([
      { message_number: 1, replayed: true },
    ]);
  });
});

describe("an archived session that becomes current", () => {
  const before = make_session("before", [1], { created_at: 3_000 });
  const promoted = make_session("promoted", [], {
    created_at: 3_000,
    epoch: 2,
  });
  const others = ["first", "second"].map((tag, index) =>
    make_session(tag, [index + 5], { created_at: index + 1 }),
  );

  it("stays next to a full archive until it is saved", () => {
    const entries = with_promoted_session(
      [before, ...others],
      before,
      promoted,
    );

    expect(trim_archive(entries)).toHaveLength(3);
    expect(settle_archive(entries, others[1], null).kept[0]).toBe(entries[0]);
  });

  it.each([
    ["the save", promoted, null],
    [
      "a later step",
      make_session("later", [], { created_at: 3_000, epoch: 3 }),
      promoted,
    ],
  ])("is dropped by %s", (_name, active, replaced) => {
    const entries = with_promoted_session([others[0], before], before, promoted);
    const { kept, changed } = settle_archive(entries, active, replaced);

    expect(changed).toBe(true);
    expect(kept.map(({ state }) => state.root_key)).toEqual(["root-first"]);
  });

  it("is not dropped by an unrelated step", () => {
    const entries = with_promoted_session([before], before, promoted);
    const active = make_session("unrelated", [], {
      created_at: 3_000,
      epoch: 3,
    });

    expect(settle_archive(entries, active, null).kept).toHaveLength(1);
  });

  describe("with a named promotion", () => {
    const waiting = make_session("shared", [1, 2], { created_at: 3_000 });
    const opened = make_session("shared", [2], { created_at: 3_000 });
    const entries = with_promoted_session([waiting], waiting, opened, "one");

    it("keeps the pending key when another copy of its session is saved instead", () => {
      const { kept, changed } = settle_archive(entries, opened, null, []);

      expect(changed).toBe(true);
      expect(kept.map(pending_numbers)).toEqual([[1]]);
      expect(kept[0].state.chain_key_recv).toBeNull();
      expect(settle_archive(kept, opened, null, [])).toEqual({
        kept,
        changed: false,
      });
    });

    it("never keeps the used key once the promotion is saved", () => {
      expect(settle_archive(entries, opened, null, ["one"])).toEqual({
        kept: [],
        changed: true,
      });
    });

    it("drops the used key when the promotion is saved after another copy", () => {
      const { kept } = settle_archive(entries, opened, null, []);

      expect(settle_archive(kept, opened, null, ["one"]).kept).toEqual([]);
    });

    it("is dropped when the current session holds every pending key", () => {
      const { kept } = settle_archive(entries, waiting, null, []);

      expect(kept).toEqual([]);
    });

    it("is dropped when the replaced state still held the key", () => {
      expect(settle_archive(entries, opened, waiting, []).kept).toEqual([]);
    });

    it("counts toward the archive limit after another copy is saved", () => {
      const { kept } = settle_archive(entries, opened, null, []);
      const newer = ["first", "second"].map((tag, index) =>
        make_session(tag, [index + 5], { created_at: index + 4_000 }),
      );

      expect(trim_archive([...entries, ...newer])).toHaveLength(3);
      expect(
        trim_archive([...kept, ...newer]).map(({ state }) => state.root_key),
      ).toEqual(["root-first", "root-second"]);
    });
  });
});
