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
  floor_unreadable: false,
  standing: vi.fn(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  read_peer_downgrade_floor: async () =>
    h.floor_unreadable
      ? "unreadable"
      : { bound_at: { "me@astermail.org": 5000 } },
}));

vi.mock("./sender_identity_authentication", () => ({
  sender_key_standing: async () => "current",
}));

vi.mock("@/lib/sender_trust_store", () => ({
  get_sender_trust_context: () => ({ own_addresses: ["peer@astermail.org"] }),
}));

vi.mock("./own_address_lookup", () => ({
  own_address_standing: (address: string) => h.standing(address),
}));

import { judge_first_opening, judge_opening } from "./ratchet_opening_verdict";

const ACCOUNT = "me@astermail.org";
const PEER = "peer@astermail.org";

describe("an unbound opening from a listed address", () => {
  beforeEach(() => {
    h.floor_unreadable = false;
    h.standing.mockReset();
  });

  it.each(["other", "unknown"])(
    "keeps its mark when the address standing is %s",
    async (standing) => {
      h.standing.mockResolvedValue(standing);

      expect(await judge_opening(ACCOUNT, PEER, true, 9000, undefined)).toBe(
        "downgraded",
      );
    },
  );

  it("keeps its mark when the address lookup fails", async () => {
    h.standing.mockRejectedValue(new Error("offline"));

    expect(await judge_opening(ACCOUNT, PEER, true, 9000, undefined)).toBe(
      "downgraded",
    );
  });

  it("carries no mark for a confirmed alias", async () => {
    h.standing.mockResolvedValue("own");

    expect(await judge_opening(ACCOUNT, PEER, true, 9000, undefined)).toBe(
      "clean",
    );
    expect(await judge_first_opening(ACCOUNT, PEER, true, 9000, 4000)).toEqual({
      standing: "clean",
      saved_sent_at: undefined,
    });
  });

  it("carries no mark for a confirmed alias when the floor is unreadable", async () => {
    h.floor_unreadable = true;
    h.standing.mockResolvedValue("own");

    expect(await judge_opening(ACCOUNT, PEER, true, 9000, undefined)).toBe(
      "clean",
    );
  });

  it("carries no mark for the account address and needs no lookup", async () => {
    expect(
      await judge_opening(ACCOUNT, "m.e@astermail.org", true, 9000, undefined),
    ).toBe("clean");
    expect(h.standing).not.toHaveBeenCalled();
  });

  it("needs no lookup for a bound opening", async () => {
    expect(await judge_opening(ACCOUNT, PEER, false, 9000, undefined)).toBe(
      "clean",
    );
    expect(h.standing).not.toHaveBeenCalled();
  });
});
