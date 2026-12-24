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
import type { RatchetState } from "@/services/crypto/double_ratchet";

import { describe, it, expect } from "vitest";

import {
  join_reached_chains,
  MAX_REACHED_CHAINS,
  reached_by_opening,
  reached_lookup,
  reached_under_session,
  read_reached_chains,
  type ReachedChain,
} from "@/services/crypto/ratchet_reached_chains";

const SESSION = { session_binding: "session", remote_identity_key: "sender" };

function range(
  from: number,
  to: number,
  dh_public = "chain",
  session: Partial<ReachedChain> = SESSION,
): ReachedChain {
  return { ...session, dh_public, from, to };
}

function state(fields: Partial<RatchetState>): RatchetState {
  return { ...SESSION, ...fields } as RatchetState;
}

describe("reached chains", () => {
  it("joins ranges that touch and keeps the ones that do not", () => {
    expect(join_reached_chains([range(0, 2)], [range(2, 4)])).toEqual([
      range(0, 4),
    ]);
    expect(join_reached_chains([range(0, 2)], [range(3, 4)])).toEqual([
      range(0, 2),
      range(3, 4),
    ]);
    expect(
      join_reached_chains([range(0, 2), range(4, 6)], [range(1, 5)]),
    ).toEqual([range(0, 6)]);
  });

  it("keeps other chains and other sessions apart", () => {
    const other = { ...SESSION, session_binding: "other" };
    const chains = [
      range(0, 2),
      range(0, 2, "next"),
      range(0, 2, "chain", other),
    ];

    expect(join_reached_chains(chains)).toEqual(chains);

    const is_reached = reached_lookup([range(0, 2)], SESSION);

    expect(is_reached("chain", 1)).toBe(true);
    expect(is_reached("chain", 2)).toBe(false);
    expect(is_reached("next", 1)).toBe(false);
    expect(reached_lookup([range(0, 2)], other)("chain", 1)).toBe(false);
  });

  it("matches a session without a binding by the identity of its sender", () => {
    const chains = [range(0, 2, "chain", { remote_identity_key: "sender" })];

    expect(
      reached_lookup(chains, { remote_identity_key: "sender" })("chain", 1),
    ).toBe(true);
    expect(
      reached_lookup(chains, { remote_identity_key: "someone" })("chain", 1),
    ).toBe(false);
  });

  it("drops the oldest chain when it is full", () => {
    const chains = Array.from({ length: MAX_REACHED_CHAINS + 1 }, (_, index) =>
      range(0, 1, `chain-${index}`),
    );
    const kept = join_reached_chains(chains);

    expect(kept).toHaveLength(MAX_REACHED_CHAINS);
    expect(reached_lookup(kept, SESSION)("chain-0", 0)).toBe(false);
    expect(
      reached_lookup(kept, SESSION)(`chain-${MAX_REACHED_CHAINS}`, 0),
    ).toBe(true);
  });

  it("ignores stored values it cannot use", () => {
    expect(read_reached_chains(undefined)).toEqual([]);
    expect(read_reached_chains({ 0: range(0, 1) })).toEqual([]);
    expect(
      read_reached_chains([
        null,
        range(2, 2),
        range(-1, 2),
        { ...range(0, 1), to: "1" },
        { ...range(0, 1), session_binding: 5 },
        range(0, 1),
      ]),
    ).toEqual([range(0, 1)]);
  });

  it("records only the positions an opening passes", () => {
    const before = state({
      chain_key_recv: "key-1",
      dh_remote_public: "chain",
      recv_message_number: 2,
    });

    expect(
      reached_by_opening(before, state({ chain_key_recv: "key-1" }), {
        dh_public: "chain",
        message_number: 0,
        previous_chain_length: 0,
      }),
    ).toEqual([range(0, 1)]);
    expect(
      reached_by_opening(before, state({ chain_key_recv: "key-2" }), {
        dh_public: "chain",
        message_number: 4,
        previous_chain_length: 0,
      }),
    ).toEqual([range(2, 5)]);
    expect(
      reached_by_opening(before, state({ chain_key_recv: "key-3" }), {
        dh_public: "next",
        message_number: 1,
        previous_chain_length: 3,
      }),
    ).toEqual([range(2, 3), range(0, 2, "next")]);
  });

  it("carries the positions of a replaced session to the next one", () => {
    const next = { ...SESSION, session_binding: "next" };
    const carried = reached_under_session(
      { state: SESSION, reached_chains: [range(0, 2)] },
      next,
    );

    expect(reached_lookup(carried, SESSION)("chain", 1)).toBe(true);
    expect(reached_lookup(carried, next)("chain", 1)).toBe(true);
  });
});
