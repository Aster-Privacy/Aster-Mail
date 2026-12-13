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

const flagged = vi.hoisted(() => [] as string[]);

vi.mock("./crypto/ratchet_identity_pin", () => ({
  check_owner_key_pin: vi.fn(),
  flag_recipient_untrusted: async (recipient: string) => {
    flagged.push(recipient);
  },
  identity_pin_presence: async () => "present",
  is_recipient_flagged_untrusted: async () => false,
  lookup_owner_key_pin: async () => null,
}));

import { assert_pgp_fallback_allowed } from "./send_queue_recipients";
import {
  clear_ratchet_verification_status,
  note_lane_drop,
  note_unbound_opening,
  record_peer_identity_event,
} from "./crypto/ratchet_verification_status";

const PEER = "peer@astermail.org";

beforeEach(() => {
  flagged.length = 0;
  clear_ratchet_verification_status();
});

describe("falling back to PGP after a lane key went missing", () => {
  it("refuses the fallback without marking the contact untrusted", async () => {
    note_lane_drop(PEER);

    await expect(
      assert_pgp_fallback_allowed(PEER, false, "present"),
    ).rejects.toBeTruthy();
    expect(flagged).toEqual([]);
  });

  it("still marks the contact untrusted after a protocol downgrade", async () => {
    record_peer_identity_event(PEER, "downgraded", "pq_stripped");

    await expect(
      assert_pgp_fallback_allowed(PEER, false, "present"),
    ).rejects.toBeTruthy();
    expect(flagged).toEqual([PEER]);
  });

  it("marks the contact untrusted after an older opening, with or without a lane drop", async () => {
    note_unbound_opening(PEER, true);

    await expect(
      assert_pgp_fallback_allowed(PEER, false, "present"),
    ).rejects.toBeTruthy();

    note_lane_drop(PEER);

    await expect(
      assert_pgp_fallback_allowed(PEER, false, "present"),
    ).rejects.toBeTruthy();
    expect(flagged).toEqual([PEER, PEER]);
  });

  it("marks the contact untrusted when the lane drop came first", async () => {
    note_lane_drop(PEER);
    note_unbound_opening(PEER, true);

    await expect(
      assert_pgp_fallback_allowed(PEER, false, "present"),
    ).rejects.toBeTruthy();
    expect(flagged).toEqual([PEER]);
  });
});
