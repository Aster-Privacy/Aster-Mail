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
import type { SerializedState, SkippedMessageKey } from "./double_ratchet";

import { describe, it, expect } from "vitest";

import { array_to_base64 } from "./base64";
import {
  archived_session_supersedes,
  merge_discards_local_epoch,
  merge_ratchet_states,
  server_replacement_supersedes,
  server_session_predates,
  session_dropped_by_merge,
} from "./ratchet_state_merge";

const CONVERSATION = "conversation-token-abc";
const BINDING = array_to_base64(new Uint8Array(32).fill(5));

function skipped(
  dh_public: string,
  message_number: number,
  timestamp: number,
): SkippedMessageKey {
  return {
    dh_public,
    message_number,
    message_key: `key-${dh_public}-${message_number}`,
    timestamp,
  };
}

function make_state(overrides: Record<string, unknown> = {}): SerializedState {
  return {
    conversation_id: CONVERSATION,
    state: {
      dh_keypair: { public_key: "local-dh-pub", secret_key: "local-dh-sec" },
      dh_remote_public: "remote-dh-pub",
      root_key: "root-key-epoch-1",
      chain_key_send: "send-chain-0",
      chain_key_recv: "recv-chain-0",
      send_message_number: 0,
      recv_message_number: 0,
      previous_chain_length: 0,
      epoch: 0,
      skipped_message_keys: [],
      version: 2,
      dirty_since_sync: false,
      created_at: 1_000,
      updated_at: 1_000,
      ...overrides,
    },
  } as SerializedState;
}

describe("session dropped by a merge", () => {
  const kept = make_state({
    remote_identity_key: "a",
    root_key: "root-key-epoch-9",
    epoch: 9,
    received_chains: [{ dh_public: "dh-b", next: 2 }],
  });
  const dropped = make_state({
    remote_identity_key: "b",
    dh_remote_public: "dh-b",
    recv_message_number: 1,
    skipped_message_keys: [skipped("dh-b", 0, 20), skipped("dh-c", 0, 20)],
  });

  it("closes a chain that was received further here", () => {
    const result = session_dropped_by_merge(kept, dropped)?.state;

    expect(result?.chain_key_recv).toBeNull();
    expect(result?.skipped_message_keys).toEqual([skipped("dh-c", 0, 20)]);
  });

  it("returns nothing for a copy without a proven version", () => {
    expect(session_dropped_by_merge(kept, dropped, false)).toBeNull();
  });
});

describe("ratchet state merge", () => {
  it("keeps the furthest send chain so a message key is never reused", () => {
    const local = make_state({
      chain_key_send: "send-chain-5",
      send_message_number: 5,
    });
    const remote = make_state({
      chain_key_send: "send-chain-2",
      send_message_number: 2,
    });

    expect(merge_ratchet_states(local, remote).state).toMatchObject({
      chain_key_send: "send-chain-5",
      send_message_number: 5,
    });

    expect(merge_ratchet_states(remote, local).state).toMatchObject({
      chain_key_send: "send-chain-5",
      send_message_number: 5,
    });
  });

  it("keeps this device's receive chain", () => {
    const local = make_state({
      chain_key_recv: "recv-chain-7",
      recv_message_number: 7,
    });
    const remote = make_state({
      chain_key_recv: "recv-chain-3",
      recv_message_number: 3,
    });

    expect(merge_ratchet_states(local, remote).state).toMatchObject({
      chain_key_recv: "recv-chain-7",
      recv_message_number: 7,
    });

    expect(merge_ratchet_states(remote, local).state).toMatchObject({
      chain_key_recv: "recv-chain-3",
      recv_message_number: 3,
    });
  });

  it("an older stored copy does not rewind the receive chain", () => {
    const local = make_state({
      chain_key_recv: "recv-chain-2",
      recv_message_number: 2,
      skipped_message_keys: [skipped("remote-dh-pub", 0, 10)],
    });
    const stale = make_state({
      chain_key_recv: "recv-chain-1",
      recv_message_number: 1,
      skipped_message_keys: [skipped("remote-dh-pub", 0, 10)],
    });

    expect(merge_ratchet_states(local, stale).state).toMatchObject({
      chain_key_recv: "recv-chain-2",
      recv_message_number: 2,
    });
  });

  it("does not bring back a key this device already used", () => {
    const local = make_state({
      chain_key_recv: "recv-chain-3",
      recv_message_number: 3,
    });
    const stale = make_state({
      chain_key_recv: "recv-chain-0",
      recv_message_number: 0,
      skipped_message_keys: [
        skipped("remote-dh-pub", 1, 10),
        skipped("remote-dh-pub", 5, 20),
        skipped("older-dh-pub", 1, 30),
      ],
    });

    expect(
      merge_ratchet_states(local, stale).state.skipped_message_keys.map(
        (key) => `${key.dh_public}:${key.message_number}`,
      ),
    ).toEqual([]);
  });

  it("never takes a key from the other copy on a chain this device holds", () => {
    const local = make_state({
      chain_key_recv: "recv-chain-2",
      recv_message_number: 2,
      skipped_message_keys: [skipped("older-dh-pub", 4, 40)],
    });
    const remote = make_state({
      chain_key_recv: "recv-chain-6",
      recv_message_number: 6,
      skipped_message_keys: [
        skipped("older-dh-pub", 3, 30),
        skipped("older-dh-pub", 4, 40),
        skipped("remote-dh-pub", 3, 50),
      ],
    });

    const merged = merge_ratchet_states(local, remote).state;

    expect(merged).toMatchObject({
      chain_key_recv: "recv-chain-2",
      recv_message_number: 2,
    });
    expect(
      merged.skipped_message_keys.map(
        (key) => `${key.dh_public}:${key.message_number}`,
      ),
    ).toEqual(["older-dh-pub:4"]);
    expect(
      merge_ratchet_states(local, remote, false).state.skipped_message_keys,
    ).toHaveLength(1);
  });

  it("a device behind keeps its own chain so mail read elsewhere stays readable", () => {
    const local = make_state({
      chain_key_recv: "recv-chain-1",
      recv_message_number: 1,
      skipped_message_keys: [skipped("remote-dh-pub", 0, 10)],
    });
    const remote = make_state({
      chain_key_recv: "recv-chain-3",
      recv_message_number: 3,
    });

    const merged = merge_ratchet_states(local, remote).state;

    expect(merged).toMatchObject({
      chain_key_recv: "recv-chain-1",
      recv_message_number: 1,
    });
    expect(
      merged.skipped_message_keys.map(
        (key) => `${key.dh_public}:${key.message_number}`,
      ),
    ).toEqual(["remote-dh-pub:0"]);
  });

  it("a device that moved ahead drops keys it already used", () => {
    const ahead = make_state({
      chain_key_recv: "recv-chain-3",
      recv_message_number: 3,
    });
    const lagging = make_state({
      chain_key_recv: "recv-chain-3",
      recv_message_number: 3,
      skipped_message_keys: [
        skipped("remote-dh-pub", 1, 10),
        skipped("remote-dh-pub", 2, 10),
      ],
    });

    expect(
      merge_ratchet_states(ahead, lagging).state.skipped_message_keys,
    ).toHaveLength(0);
    expect(
      merge_ratchet_states(lagging, ahead).state.skipped_message_keys,
    ).toHaveLength(2);
  });

  it("adopts a receive chain the other device established first", () => {
    const local = make_state({ chain_key_recv: null, recv_message_number: 0 });
    const remote = make_state({
      chain_key_recv: "recv-chain-4",
      recv_message_number: 4,
    });

    expect(merge_ratchet_states(local, remote).state).toMatchObject({
      chain_key_recv: "recv-chain-4",
      recv_message_number: 4,
    });
  });

  it("unions skipped message keys while this device has no receive chain", () => {
    const local = make_state({
      chain_key_recv: null,
      skipped_message_keys: [skipped("dh-a", 1, 10), skipped("dh-a", 2, 20)],
    });
    const remote = make_state({
      skipped_message_keys: [skipped("dh-a", 2, 20), skipped("dh-b", 1, 30)],
    });

    const merged = merge_ratchet_states(local, remote);

    expect(
      merged.state.skipped_message_keys.map(
        (key) => `${key.dh_public}:${key.message_number}`,
      ),
    ).toEqual(["dh-a:1", "dh-a:2", "dh-b:1"]);
  });

  it("never drops a skipped key this device holds", () => {
    const local = make_state({
      skipped_message_keys: [skipped("dh-a", 9, 90)],
    });
    const remote = make_state({ skipped_message_keys: [] });

    expect(
      merge_ratchet_states(local, remote).state.skipped_message_keys,
    ).toHaveLength(1);
  });

  it("carries skipped keys across a diverged dh epoch", () => {
    const local = make_state({
      skipped_message_keys: [skipped("dh-a", 1, 10)],
      epoch: 1,
      updated_at: 5_000,
    });
    const remote = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-epoch-2",
      chain_key_send: "send-chain-epoch-2",
      skipped_message_keys: [skipped("dh-b", 1, 20)],
      epoch: 2,
      updated_at: 9_000,
    });

    const merged = merge_ratchet_states(local, remote);

    expect(merged.state.root_key).toBe("root-key-epoch-2");
    expect(merged.state.skipped_message_keys).toHaveLength(2);
    expect(merged.state.updated_at).toBe(9_000);
  });

  function diverged(
    local: Record<string, unknown>,
    remote: Record<string, unknown>,
  ) {
    return merge_ratchet_states(
      make_state({
        skipped_message_keys: [skipped("dh-a", 1, 10)],
        epoch: 1,
        ...local,
      }),
      make_state({
        dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
        root_key: "root-key-epoch-2",
        skipped_message_keys: [skipped("dh-b", 1, 20)],
        epoch: 2,
        ...remote,
      }),
    ).state;
  }

  it.each([
    ["two senders", { remote_identity_key: "a" }, { remote_identity_key: "b" }],
    [
      "an unknown sender and a later session",
      {},
      { remote_identity_key: "b", created_at: 2_000 },
    ],
  ])(
    "keeps only the kept session's skipped keys for %s",
    (_, local, remote) => {
      const merged = diverged(local, remote);

      expect(merged.skipped_message_keys.map((key) => key.dh_public)).toEqual([
        "dh-b",
      ]);
      expect(merged.received_chains).toContainEqual({
        dh_public: "dh-a",
        next: 2,
      });
    },
  );

  it("leaves out a kept session's key that was already received here", () => {
    const merged = diverged(
      {
        remote_identity_key: "a",
        received_chains: [{ dh_public: "dh-b", next: 2 }],
      },
      {
        remote_identity_key: "b",
        skipped_message_keys: [skipped("dh-b", 1, 20), skipped("dh-b", 2, 20)],
      },
    );

    expect(merged.skipped_message_keys).toEqual([skipped("dh-b", 2, 20)]);
  });

  it("keeps the skipped keys of both sessions of one sender", () => {
    const merged = diverged(
      { remote_identity_key: "a" },
      { remote_identity_key: "a", created_at: 2_000 },
    );

    expect(merged.skipped_message_keys).toHaveLength(2);
  });

  it("does not name a sender for the kept session from another session", () => {
    expect(
      diverged({ remote_identity_key: "a" }, { created_at: 2_000 })
        .remote_identity_key,
    ).toBeUndefined();
    expect(diverged({ remote_identity_key: "a" }, {}).remote_identity_key).toBe(
      "a",
    );
  });

  it("keeps the higher epoch even when the other side was written later", () => {
    const local = make_state({
      root_key: "root-key-epoch-3",
      epoch: 3,
      updated_at: 2_000,
    });
    const remote = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-epoch-2",
      epoch: 2,
      updated_at: 9_000,
    });

    expect(merge_ratchet_states(local, remote).state.root_key).toBe(
      "root-key-epoch-3",
    );
    expect(merge_ratchet_states(remote, local).state.root_key).toBe(
      "root-key-epoch-3",
    );
  });

  it("falls back to the newer write when both sides report the same epoch", () => {
    const local = make_state({ epoch: 4, updated_at: 2_000 });
    const remote = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-epoch-other",
      epoch: 4,
      updated_at: 9_000,
    });

    expect(merge_ratchet_states(local, remote).state.root_key).toBe(
      "root-key-epoch-other",
    );
  });

  it("resolves a full tie the same way on both devices", () => {
    const local = make_state({ epoch: 4, updated_at: 7_000 });
    const remote = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-zzz",
      epoch: 4,
      updated_at: 7_000,
    });

    expect(merge_ratchet_states(local, remote).state.root_key).toBe(
      merge_ratchet_states(remote, local).state.root_key,
    );
  });

  it("treats a state written before epochs existed as epoch zero", () => {
    const legacy = make_state({ epoch: undefined, updated_at: 9_000 });
    const current = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-epoch-1",
      epoch: 1,
      updated_at: 2_000,
    });

    expect(merge_ratchet_states(legacy, current).state.root_key).toBe(
      "root-key-epoch-1",
    );
  });

  it("keeps the highest epoch when both devices are on the same chain", () => {
    const local = make_state({ epoch: 2 });
    const remote = make_state({ epoch: 5 });

    expect(merge_ratchet_states(local, remote).state.epoch).toBe(5);
  });

  it("keeps a bootstrap known to only one device", () => {
    const local = make_state();
    const remote = make_state({
      bootstrap: { ephemeral_key: "eph-key" },
    });

    expect(merge_ratchet_states(local, remote).state.bootstrap).toEqual({
      ephemeral_key: "eph-key",
    });
  });

  it("keeps the session sender key known to only one device", () => {
    const local = make_state();
    const remote = make_state({ remote_identity_key: "peer-identity" });

    expect(merge_ratchet_states(local, remote).state.remote_identity_key).toBe(
      "peer-identity",
    );
    expect(merge_ratchet_states(remote, local).state.remote_identity_key).toBe(
      "peer-identity",
    );
  });

  it("marks the merged state as needing another push", () => {
    const merged = merge_ratchet_states(make_state(), make_state());

    expect(merged.state.dirty_since_sync).toBe(true);
  });

  it("refuses to merge states from different conversations", () => {
    const other = make_state();

    other.conversation_id = "a-different-conversation";

    expect(() => merge_ratchet_states(make_state(), other)).toThrow();
  });
});

describe("detecting a merge that discards the local epoch", () => {
  it("reports a discard when the remote epoch wins and drops the local receiving chain", () => {
    const local = make_state({
      root_key: "root-key-epoch-1",
      chain_key_recv: "local-recv-chain",
      epoch: 1,
    });
    const remote = make_state({
      root_key: "root-key-epoch-2",
      dh_remote_public: "remote-dh-pub-rotated",
      chain_key_recv: "remote-recv-chain",
      epoch: 2,
    });

    expect(merge_discards_local_epoch(local, remote)).toBe(true);
    expect(merge_ratchet_states(local, remote).state.chain_key_recv).toBe(
      "remote-recv-chain",
    );
  });

  it("reports no discard when the local epoch wins", () => {
    const local = make_state({ root_key: "root-key-epoch-3", epoch: 3 });
    const remote = make_state({ root_key: "root-key-epoch-2", epoch: 2 });

    expect(merge_discards_local_epoch(local, remote)).toBe(false);
  });

  it("reports no discard when both sides are on the same epoch", () => {
    const local = make_state({ send_message_number: 4 });
    const remote = make_state({ send_message_number: 1 });

    expect(merge_discards_local_epoch(local, remote)).toBe(false);
  });

  it("takes only the send chain from a state without a version", () => {
    const local = make_state({
      chain_key_send: "send-chain-3",
      send_message_number: 3,
      chain_key_recv: "recv-chain-6",
      recv_message_number: 6,
      skipped_message_keys: [skipped("remote-dh-pub", 2, 10)],
    });
    const remote = make_state({
      chain_key_send: "send-chain-8",
      send_message_number: 8,
      chain_key_recv: "recv-chain-1",
      recv_message_number: 1,
      skipped_message_keys: [skipped("remote-dh-pub", 0, 5)],
      updated_at: 9_000,
    });

    const merged = merge_ratchet_states(local, remote, false).state;

    expect(merged).toMatchObject({
      chain_key_send: "send-chain-8",
      send_message_number: 8,
      chain_key_recv: "recv-chain-6",
      recv_message_number: 6,
    });
    expect(merged.skipped_message_keys).toEqual([
      skipped("remote-dh-pub", 2, 10),
    ]);
  });

  it("fills a missing receive chain from a state without a version", () => {
    const local = make_state({ chain_key_recv: null, recv_message_number: 0 });
    const remote = make_state({
      chain_key_recv: "recv-chain-2",
      recv_message_number: 2,
    });

    expect(merge_ratchet_states(local, remote, false).state).toMatchObject({
      chain_key_recv: "recv-chain-2",
      recv_message_number: 2,
    });
  });

  it("keeps local skipped keys when a state without a version loses", () => {
    const local = make_state({
      root_key: "root-key-epoch-3",
      epoch: 3,
      skipped_message_keys: [skipped("a", 1, 10)],
    });
    const remote = make_state({
      root_key: "root-key-epoch-1",
      epoch: 1,
      updated_at: 99_000,
      skipped_message_keys: [skipped("b", 1, 20)],
    });

    const merged = merge_ratchet_states(local, remote, false).state;

    expect(merged.root_key).toBe("root-key-epoch-3");
    expect(merged.skipped_message_keys).toEqual([skipped("a", 1, 10)]);
    expect(merge_discards_local_epoch(local, remote, false)).toBe(false);
  });

  it("adopts a newer epoch from a state without a version", () => {
    const local = make_state({ root_key: "root-key-epoch-1", epoch: 1 });
    const remote = make_state({
      root_key: "root-key-epoch-2",
      epoch: 2,
      updated_at: 5_000,
    });

    expect(merge_ratchet_states(local, remote, false).state.root_key).toBe(
      "root-key-epoch-2",
    );
    expect(merge_discards_local_epoch(local, remote, false)).toBe(true);
  });

  it("never lets a state without a version from an older session win", () => {
    const local = make_state({
      root_key: "root-key-new-session",
      epoch: 0,
      created_at: 9_000,
      updated_at: 9_000,
    });
    const remote = make_state({
      root_key: "root-key-old-session",
      chain_key_send: "send-chain-old",
      send_message_number: 40,
      epoch: 7,
      created_at: 1_000,
      updated_at: 8_000,
    });
    const merged = merge_ratchet_states(local, remote, false).state;

    expect(merged.root_key).toBe("root-key-new-session");
    expect(merged.chain_key_send).toBe("send-chain-0");
    expect(merge_discards_local_epoch(local, remote, false)).toBe(false);
  });

  it("never lets a state without a version or a session time win", () => {
    const local = make_state({ root_key: "root-key-epoch-1", epoch: 1 });
    const remote = make_state({
      root_key: "root-key-epoch-2",
      epoch: 2,
      created_at: undefined,
      updated_at: 5_000,
    });

    expect(merge_ratchet_states(local, remote, false).state.root_key).toBe(
      "root-key-epoch-1",
    );
    expect(merge_discards_local_epoch(local, remote, false)).toBe(false);
  });

  it("still lets a versioned state from a newer epoch win", () => {
    const local = make_state({ root_key: "root-key-epoch-1", epoch: 1 });
    const remote = make_state({
      root_key: "root-key-epoch-2",
      epoch: 2,
      created_at: undefined,
    });

    expect(merge_ratchet_states(local, remote).state.root_key).toBe(
      "root-key-epoch-2",
    );
  });

  it("reports no discard for a mismatched conversation", () => {
    const local = make_state({ epoch: 1 });
    const remote = {
      ...make_state({ root_key: "other", epoch: 9 }),
      conversation_id: "different-conversation",
    };

    expect(merge_discards_local_epoch(local, remote)).toBe(false);
  });
});

describe("retaining skipped message keys across devices", () => {
  it("keeps the same number of keys a mobile device can hold", () => {
    const local = make_state({
      skipped_message_keys: Array.from({ length: 1500 }, (_, index) =>
        skipped("local-dh-pub", index, 1_000 + index),
      ),
    });
    const remote = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-epoch-2",
      epoch: 1,
      skipped_message_keys: Array.from({ length: 1500 }, (_, index) =>
        skipped("remote-dh-pub", index, 10_000 + index),
      ),
    });

    const merged = merge_ratchet_states(local, remote);

    expect(merged.state.skipped_message_keys).toHaveLength(2000);
  });

  it("drops the oldest keys first when the merged set overflows", () => {
    const local = make_state({
      skipped_message_keys: Array.from({ length: 1500 }, (_, index) =>
        skipped("local-dh-pub", index, 1_000 + index),
      ),
    });
    const remote = make_state({
      dh_keypair: { public_key: "other-dh-pub", secret_key: "other-dh-sec" },
      root_key: "root-key-epoch-2",
      epoch: 1,
      skipped_message_keys: Array.from({ length: 1500 }, (_, index) =>
        skipped("remote-dh-pub", index, 10_000 + index),
      ),
    });

    const merged = merge_ratchet_states(local, remote);
    const timestamps = merged.state.skipped_message_keys.map(
      (k) => k.timestamp,
    );

    expect(Math.min(...timestamps)).toBe(1_000 + 1000);
    expect(Math.max(...timestamps)).toBe(10_000 + 1499);
  });
});

describe("archived session promotion", () => {
  it("keeps the current session when an older one has ratcheted further", () => {
    const current = make_state({ created_at: 5_000, epoch: 1 });
    const older = make_state({
      root_key: "older-root",
      created_at: 1_000,
      epoch: 40,
    });

    expect(archived_session_supersedes(older, current)).toBe(false);
  });

  it("promotes a newer archived session only once it turned the ratchet", () => {
    const current = make_state({ created_at: 1_000, epoch: 9 });
    const newer = make_state({
      root_key: "newer-root",
      created_at: 5_000,
      epoch: 0,
    });

    expect(archived_session_supersedes(newer, current)).toBe(false);
    expect(archived_session_supersedes(newer, current, true)).toBe(true);
  });

  it("never promotes an archived session without a creation time", () => {
    const current = make_state({ created_at: 1_000 });
    const undated = make_state({ created_at: undefined, epoch: 99 });

    expect(archived_session_supersedes(undated, current)).toBe(false);
  });

  it("promotes an archived session when no current session exists", () => {
    expect(archived_session_supersedes(make_state(), null)).toBe(true);
  });
});

describe("server state replacement", () => {
  it("accepts the server state when there is no local session", () => {
    expect(server_replacement_supersedes(make_state(), null)).toBe(true);
  });

  it("refuses an older copy of the same epoch so a used message key stays used", () => {
    const loaded = make_state({
      chain_key_recv: "recv-chain-4",
      recv_message_number: 4,
      updated_at: 2_000,
    });
    const server = make_state({
      chain_key_recv: "recv-chain-1",
      recv_message_number: 1,
      updated_at: 1_500,
    });

    expect(server_replacement_supersedes(server, loaded)).toBe(false);
  });

  it("refuses a server state from an earlier epoch", () => {
    const loaded = make_state({ root_key: "root-key-epoch-3", epoch: 3 });
    const server = make_state({
      root_key: "root-key-epoch-2",
      dh_remote_public: "older-remote-dh",
      epoch: 2,
      updated_at: 9_000,
    });

    expect(server_replacement_supersedes(server, loaded)).toBe(false);
  });

  it("accepts a server state another device moved to a later epoch", () => {
    const loaded = make_state({ root_key: "root-key-epoch-2", epoch: 2 });
    const server = make_state({
      root_key: "root-key-epoch-3",
      dh_remote_public: "newer-remote-dh",
      epoch: 3,
    });

    expect(server_replacement_supersedes(server, loaded)).toBe(true);
  });

  it("refuses a server state for another conversation", () => {
    const server = {
      ...make_state({ root_key: "root-key-epoch-9", epoch: 9 }),
      conversation_id: "another-conversation",
    } as SerializedState;

    expect(server_replacement_supersedes(server, make_state())).toBe(false);
  });
});

describe("session binding across merges", () => {
  it("keeps the binding when one copy of the same epoch lacks it", () => {
    const local = make_state();
    const remote = make_state({ session_binding: BINDING });

    expect(merge_ratchet_states(local, remote).state.session_binding).toBe(
      BINDING,
    );
    expect(merge_ratchet_states(remote, local).state.session_binding).toBe(
      BINDING,
    );
  });

  it("keeps the binding when a newer epoch of the same session lacks it", () => {
    const bound = make_state({ session_binding: BINDING });
    const stepped = make_state({
      root_key: "root-key-epoch-2",
      dh_remote_public: "remote-dh-pub-2",
      epoch: 1,
      updated_at: 2_000,
    });

    const merged = merge_ratchet_states(bound, stepped).state;

    expect(merged.root_key).toBe("root-key-epoch-2");
    expect(merged.session_binding).toBe(BINDING);
  });

  it("does not move a binding onto a different session", () => {
    const bound = make_state({ session_binding: BINDING });
    const other = make_state({
      root_key: "root-key-other",
      dh_remote_public: "remote-dh-pub-other",
      epoch: 1,
      created_at: 5_000,
      updated_at: 5_000,
    });

    const merged = merge_ratchet_states(bound, other).state;

    expect(merged.root_key).toBe("root-key-other");
    expect(merged.session_binding).toBeUndefined();
  });
});

describe("session protections across merges", () => {
  const protected_session = make_state({
    remote_identity_key: "a",
    header_bound: true,
    key_committed: true,
  });

  it("does not move protections onto the session of another sender", () => {
    const other = make_state({
      remote_identity_key: "b",
      root_key: "root-key-other",
      dh_remote_public: "remote-dh-pub-other",
      epoch: 1,
    });
    const merged = merge_ratchet_states(protected_session, other).state;

    expect(merged.root_key).toBe("root-key-other");
    expect(merged.header_bound).toBeUndefined();
    expect(merged.key_committed).toBeUndefined();
  });

  it("keeps protections when the same sender steps forward", () => {
    const stepped = make_state({
      remote_identity_key: "a",
      root_key: "root-key-epoch-2",
      dh_remote_public: "remote-dh-pub-2",
      epoch: 1,
    });
    const merged = merge_ratchet_states(protected_session, stepped).state;

    expect(merged.root_key).toBe("root-key-epoch-2");
    expect(merged.header_bound).toBe(true);
    expect(merged.key_committed).toBe(true);
  });
});

describe("session binding checks", () => {
  it("does not take a malformed binding from the other copy", () => {
    const local = make_state();
    const remote = make_state({ session_binding: "sb-1" });

    expect(
      merge_ratchet_states(local, remote).state.session_binding,
    ).toBeUndefined();
  });

  it("does not take a binding from a copy with another start time", () => {
    const local = make_state();
    const remote = make_state({ session_binding: BINDING, created_at: 2_000 });

    expect(
      merge_ratchet_states(local, remote).state.session_binding,
    ).toBeUndefined();
  });

  it("keeps its own binding over the other copy", () => {
    const own = array_to_base64(new Uint8Array(32).fill(6));
    const local = make_state({ session_binding: own });
    const remote = make_state({ session_binding: BINDING });

    expect(merge_ratchet_states(local, remote).state.session_binding).toBe(own);
  });
});

describe("skipped key times from the future", () => {
  it("clamps a future time so the key still expires", () => {
    const future = Date.now() + 365 * 24 * 60 * 60 * 1000;
    const local = make_state({
      skipped_message_keys: [skipped("remote-dh-pub", 3, future)],
    });
    const remote = make_state({
      skipped_message_keys: [skipped("remote-dh-pub", 3, future)],
    });
    const merged = merge_ratchet_states(local, remote).state;

    expect(merged.skipped_message_keys).toHaveLength(1);
    expect(merged.skipped_message_keys[0].timestamp).toBeLessThanOrEqual(
      Date.now(),
    );
  });
});

describe("server copies of an older session", () => {
  it("does not let an older session with more steps replace the current one", () => {
    const loaded = make_state({ created_at: 5_000, epoch: 1 });
    const server = make_state({
      root_key: "older-root",
      dh_remote_public: "older-remote-dh",
      created_at: 1_000,
      epoch: 40,
      updated_at: 9_000,
    });

    expect(server_replacement_supersedes(server, loaded)).toBe(false);
    expect(server_session_predates(server, loaded)).toBe(true);
  });

  it("still lets a later step of the same session replace the current one", () => {
    const loaded = make_state({ root_key: "root-key-epoch-2", epoch: 2 });
    const server = make_state({
      root_key: "root-key-epoch-3",
      dh_remote_public: "newer-remote-dh",
      epoch: 3,
    });

    expect(server_session_predates(server, loaded)).toBe(false);
    expect(server_replacement_supersedes(server, loaded)).toBe(true);
  });

  it("does not call an undated server copy older", () => {
    const loaded = make_state({ created_at: 5_000 });
    const server = make_state({ created_at: undefined, root_key: "other" });

    expect(server_session_predates(server, loaded)).toBe(false);
    expect(server_session_predates(server, null)).toBe(false);
  });
});

describe("marks on held keys", () => {
  const plain = skipped("dh-b", 3, 200);
  const marked = { ...skipped("dh-b", 3, 100), replayed: true };

  it.each([
    ["the current copy", marked, plain, {}],
    ["the other copy", plain, marked, {}],
    ["the current copy of an earlier epoch", marked, plain, { epoch: 4 }],
    ["the other copy of a later epoch", plain, marked, { epoch: 4 }],
  ])("keeps a mark that only %s carries", (_name, held, other, change) => {
    const local = make_state({ skipped_message_keys: [held] });
    const remote = make_state({
      skipped_message_keys: [other],
      ...change,
      ...("epoch" in change ? { root_key: "root-key-epoch-4" } : {}),
    });

    expect(
      merge_ratchet_states(local, remote).state.skipped_message_keys,
    ).toMatchObject([{ message_number: 3, replayed: true }]);
  });

  it("adds no mark when neither copy carries one", () => {
    const local = make_state({ skipped_message_keys: [plain] });

    const [key] = merge_ratchet_states(local, local).state.skipped_message_keys;

    expect(key.replayed).toBeUndefined();
  });
});

describe("session started with an earlier key", () => {
  const confirmed = make_state({
    remote_identity_key: "a",
    updated_at: 1_000,
  });
  const unconfirmed = make_state({
    remote_identity_key: "a",
    root_key: "root-key-epoch-2",
    created_at: 5_000,
    updated_at: 5_000,
    unconfirmed_start: true,
    skipped_message_keys: [skipped("dh-x", 0, 20)],
  });

  it.each([true, false])(
    "never displaces a confirmed session (versioned %s)",
    (versioned) => {
      for (const [local, remote] of [
        [confirmed, unconfirmed],
        [unconfirmed, confirmed],
      ]) {
        const { state } = merge_ratchet_states(local, remote, versioned);

        expect(state.root_key).toBe("root-key-epoch-1");
        expect(state.unconfirmed_start).toBeUndefined();
        expect(state.skipped_message_keys).toEqual([]);
      }

      expect(server_replacement_supersedes(unconfirmed, confirmed)).toBe(false);
      expect(archived_session_supersedes(unconfirmed, confirmed)).toBe(false);
    },
  );

  it.each([true, false])(
    "keeps a losing marked session for its late messages (versioned %s)",
    (versioned) => {
      expect(
        session_dropped_by_merge(confirmed, unconfirmed, versioned),
      ).toEqual(unconfirmed);
      expect(
        session_dropped_by_merge(unconfirmed, confirmed, versioned),
      ).toBeNull();
    },
  );

  it("stays marked when a copy of the same session lacks the mark", () => {
    const stripped = make_state({
      remote_identity_key: "a",
      root_key: "root-key-epoch-3",
      created_at: 5_000,
      epoch: 1,
      updated_at: 9_000,
    });

    for (const [local, remote] of [
      [unconfirmed, stripped],
      [stripped, unconfirmed],
    ]) {
      expect(merge_ratchet_states(local, remote).state.unconfirmed_start).toBe(
        true,
      );
    }
  });
});
