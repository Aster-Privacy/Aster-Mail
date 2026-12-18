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

const stored = new Map<string, unknown>();

vi.mock("./ratchet_state_store", () => ({
  list_ratchet_conversations: vi.fn(async () => [...stored.keys()]),
  load_ratchet_state: vi.fn(async (id: string) => stored.get(id) ?? null),
  save_ratchet_state: vi.fn(async () => undefined),
}));

vi.mock("./ratchet_conversation", () => ({
  get_sync_encryption_key: vi.fn(async () => null),
  run_serialized_for_conversation: vi.fn(
    (_id: string, task: () => Promise<unknown>) => task(),
  ),
}));

vi.mock("./ratchet_sync", () => ({
  hand_off_sync: vi.fn(),
  sync_ratchet_to_server: vi.fn(async () => 0),
}));

import {
  decrypt_with_peer_session,
  peer_conversation_ids,
  reset_peer_session_index,
} from "./ratchet_peer_session_fallback";

import type { EncryptedMessage } from "./double_ratchet";

const MESSAGE = {} as EncryptedMessage;

function fake_ratchet(
  remote_identity_key: string | null,
  opens: boolean,
  recipient_identity_key?: string,
) {
  return {
    get_remote_identity_key: () => remote_identity_key,
    get_bootstrap: () =>
      recipient_identity_key ? { recipient_identity_key } : null,
    decrypt: vi.fn(async () => {
      if (!opens) throw new Error("no");

      return "hello";
    }),
  };
}

beforeEach(() => {
  stored.clear();
  reset_peer_session_index();
});

describe("peer session fallback", () => {
  it("lists matching sessions in a fixed order", async () => {
    stored.set("conv-c", fake_ratchet("peer", false));
    stored.set("conv-a", fake_ratchet("peer", false));
    stored.set("conv-b", fake_ratchet("other", false));

    expect(await peer_conversation_ids("derived", "peer")).toEqual([
      "conv-a",
      "conv-c",
    ]);
  });

  it("labels the result with the identity the session stored", async () => {
    stored.set("conv-a", fake_ratchet("peer", true));

    const opened = await decrypt_with_peer_session("derived", "peer", MESSAGE);

    expect(opened?.plaintext).toBe("hello");
    expect(opened?.peer_identity_key).toBe("peer");
  });

  it("uses the peer identity of a session this device started", async () => {
    stored.set("conv-a", fake_ratchet(null, true, "peer"));

    const opened = await decrypt_with_peer_session("derived", "peer", MESSAGE);

    expect(opened?.peer_identity_key).toBe("peer");
  });

  it("skips sessions with another peer", async () => {
    stored.set("conv-a", fake_ratchet("other", true));

    expect(
      await decrypt_with_peer_session("derived", "peer", MESSAGE),
    ).toBeNull();
  });

  it("skips the conversation the message already maps to", async () => {
    stored.set("derived", fake_ratchet("peer", true));

    expect(
      await decrypt_with_peer_session("derived", "peer", MESSAGE),
    ).toBeNull();
  });
});
