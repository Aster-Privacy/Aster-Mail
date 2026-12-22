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
import { describe, expect, it, vi } from "vitest";

const floor = vi.hoisted(() => ({ bound_at: 5000 }));

vi.mock("./ratchet_identity_pin", () => ({
  read_peer_downgrade_floor: async () => ({
    bound_at: { "me@astermail.org": floor.bound_at },
  }),
}));

vi.mock("./sender_identity_authentication", () => ({
  sender_key_standing: async () => "current",
}));

vi.mock("@/lib/sender_trust_store", () => ({
  get_sender_trust_context: () => ({ own_addresses: [] }),
}));

vi.mock("./own_address_lookup", () => ({
  own_address_standing: async () => "other",
}));

import { judge_first_opening, judge_opening } from "./ratchet_opening_verdict";

const ACCOUNT = "me@astermail.org";
const PEER = "peer@astermail.org";

describe("an unbound opening from a peer with a bound floor", () => {
  it("shows unknown only when the session predates the floor", async () => {
    const opening = await judge_first_opening(
      ACCOUNT,
      PEER,
      true,
      9000,
      4000,
    );

    expect(opening).toEqual({ standing: "unknown", saved_sent_at: 4000 });
    expect(
      await judge_opening(ACCOUNT, PEER, true, 9000, opening.saved_sent_at),
    ).toBe("unknown");
  });

  it("shows downgraded on a session created after the floor", async () => {
    const opening = await judge_first_opening(
      ACCOUNT,
      PEER,
      true,
      9000,
      7000,
    );

    expect(opening).toEqual({
      standing: "downgraded",
      saved_sent_at: undefined,
    });
    expect(
      await judge_opening(ACCOUNT, PEER, true, 9000, opening.saved_sent_at),
    ).toBe("downgraded");
  });

  it("shows downgraded when no session time is known", async () => {
    const opening = await judge_first_opening(
      ACCOUNT,
      PEER,
      true,
      9000,
      undefined,
    );

    expect(opening.standing).toBe("downgraded");
  });

  it("never lets a cached server time turn downgraded into unknown", async () => {
    const opening = await judge_first_opening(ACCOUNT, PEER, true, 9000, 7000);

    expect(opening.standing).toBe("downgraded");
    expect(await judge_opening(ACCOUNT, PEER, true, 9000, undefined)).toBe(
      "downgraded",
    );
  });

  it("keeps a session that predates the floor weak whatever the time", async () => {
    for (const session_start of [1, 4999]) {
      const opening = await judge_first_opening(
        ACCOUNT,
        PEER,
        true,
        9000,
        session_start,
      );

      expect(opening.standing).toBe("unknown");
    }
  });

  it("leaves a bound opening clean", async () => {
    const opening = await judge_first_opening(ACCOUNT, PEER, false, 9000, 7000);

    expect(opening).toEqual({ standing: "clean", saved_sent_at: undefined });
  });
});
