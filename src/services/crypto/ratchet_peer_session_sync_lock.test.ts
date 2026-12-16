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
  stored: new Map<string, unknown>(),
  held: new Set<string>(),
  synced_while_held: [] as Array<{ id: string; held: boolean }>,
  handed_off: new Set<unknown>(),
}));

vi.mock("./ratchet_state_store", () => ({
  list_ratchet_conversations: vi.fn(async () => [...h.stored.keys()]),
  load_ratchet_state: vi.fn(async (id: string) => h.stored.get(id) ?? null),
  save_ratchet_state: vi.fn(async () => undefined),
}));

vi.mock("./ratchet_conversation", () => ({
  get_sync_encryption_key: vi.fn(async () => ({})),
  run_serialized_for_conversation: vi.fn(
    async (id: string, task: () => Promise<unknown>) => {
      h.held.add(id);

      try {
        return await task();
      } finally {
        h.held.delete(id);
      }
    },
  ),
}));

vi.mock("./ratchet_sync", () => ({
  hand_off_sync: vi.fn((ratchet: unknown) => h.handed_off.add(ratchet)),
  sync_ratchet_to_server: vi.fn(
    async (ratchet: { get_conversation_id: () => string }) => {
      const id = ratchet.get_conversation_id();

      h.synced_while_held.push({ id, held: h.held.has(id) });

      return 1;
    },
  ),
}));

import {
  decrypt_with_peer_session,
  reset_peer_session_index,
} from "./ratchet_peer_session_fallback";

import type { EncryptedMessage } from "./double_ratchet";

function peer_ratchet(conversation_id: string) {
  return {
    get_conversation_id: () => conversation_id,
    get_remote_identity_key: () => "peer",
    get_bootstrap: () => null,
    decrypt: vi.fn(async () => "hello"),
  };
}

beforeEach(() => {
  h.stored.clear();
  h.held.clear();
  h.synced_while_held.length = 0;
  h.handed_off.clear();
  reset_peer_session_index();
});

describe("peer session sync ordering", () => {
  it("syncs the peer session only while holding that session's lock", async () => {
    h.stored.set("conv-y", peer_ratchet("conv-y"));

    const opened = await decrypt_with_peer_session(
      "conv-x",
      "peer",
      {} as EncryptedMessage,
    );

    await vi.waitFor(() => expect(h.synced_while_held).toHaveLength(1));

    expect(opened?.plaintext).toBe("hello");
    expect(h.synced_while_held).toEqual([{ id: "conv-y", held: true }]);
  });

  it("hands the opened session off so the caller cannot sync it unlocked", async () => {
    h.stored.set("conv-y", peer_ratchet("conv-y"));

    const opened = await decrypt_with_peer_session(
      "conv-x",
      "peer",
      {} as EncryptedMessage,
    );

    expect(h.handed_off.has(opened?.ratchet)).toBe(true);
  });
});
