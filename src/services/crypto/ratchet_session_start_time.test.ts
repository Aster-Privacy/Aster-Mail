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
import type { SerializedState } from "./double_ratchet";

import { describe, it, expect } from "vitest";

import { DoubleRatchet } from "./double_ratchet";
import {
  merge_ratchet_states,
  server_replacement_supersedes,
} from "./ratchet_state_merge";
import { clone_state } from "./ratchet_state_shape";

const CONVERSATION = "conversation-token-abc";
const OPENED_AT = 1_700_000_000_000;

async function receiver(opened_message_at?: number): Promise<SerializedState> {
  const ratchet = await DoubleRatchet.init_receiver(
    new Uint8Array(32).fill(1),
    {
      public_key: new Uint8Array(65).fill(4),
      secret_key: new Uint8Array(32).fill(2),
    },
    CONVERSATION,
    "peer-identity",
    null,
    opened_message_at,
  );

  return ratchet.serialize();
}

function advanced(fresh: SerializedState): SerializedState {
  return {
    conversation_id: CONVERSATION,
    state: {
      ...clone_state(fresh.state),
      root_key: "advanced-root",
      dh_remote_public: "advanced-remote",
      epoch: 4,
      created_at: OPENED_AT + 5_000,
      built_at: undefined,
      updated_at: OPENED_AT + 60_000,
    },
  };
}

describe("receiver session start time", () => {
  it("uses the opening message time and remembers when it was built", async () => {
    const before = Date.now();
    const { state } = await receiver(OPENED_AT);

    expect(state.created_at).toBe(OPENED_AT);
    expect(state.built_at).toBeGreaterThanOrEqual(before);
    expect(state.updated_at).toBeGreaterThanOrEqual(before);
    expect(clone_state(state).built_at).toBe(state.built_at);
  });

  it("is never later than now", async () => {
    const before = Date.now();
    const { state } = await receiver(before + 3_600_000);

    expect(state.created_at).toBeGreaterThanOrEqual(before);
    expect(state.created_at).toBeLessThanOrEqual(Date.now());
    expect(state.built_at).toBeUndefined();
  });

  it.each([undefined, 0, -1, Number.NaN])(
    "falls back to now for %s",
    async (value) => {
      const before = Date.now();
      const { state } = await receiver(value);

      expect(state.created_at).toBeGreaterThanOrEqual(before);
    },
  );

  it("keeps an advanced session over one rebuilt from an old message", async () => {
    const fresh = await receiver(OPENED_AT);
    const stored = advanced(fresh);

    expect(merge_ratchet_states(stored, fresh).state.root_key).toBe(
      "advanced-root",
    );
    expect(merge_ratchet_states(fresh, stored).state.root_key).toBe(
      "advanced-root",
    );
    expect(server_replacement_supersedes(fresh, stored)).toBe(false);
  });
});
