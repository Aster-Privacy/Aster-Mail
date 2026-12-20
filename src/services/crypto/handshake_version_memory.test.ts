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
import type { PeerDowngradeFloor } from "./ratchet_identity_pin";

import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./crypto_enforcement_policy", async (original) => ({
  ...(await original<typeof import("./crypto_enforcement_policy")>()),
  is_signed_ratchet_keys_required: () => import.meta.env.VITE_REQUIRE_SIGNED_RATCHET_KEYS === "1",
  is_remembered_handshake_floor_enforced: () =>
    ["1", "true"].includes(import.meta.env.VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR),
}));

const h = vi.hoisted(() => ({
  floor: "unreadable" as unknown,
  events: [] as Array<[string, string]>,
  warned: new Set<string>(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  read_peer_downgrade_floor: async () => h.floor,
}));

vi.mock("./ratchet_verification_status", () => ({
  record_peer_identity_event: (peer: string, kind: string) => {
    h.events.push([peer, kind]);
  },
  record_peer_identity_event_once: (peer: string, kind: string) => {
    if (h.warned.has(`${kind}:${peer}`)) return false;

    h.warned.add(`${kind}:${peer}`);
    h.events.push([peer, kind]);

    return true;
  },
}));

import {
  HandshakeFloorRefusedError,
  holds_handshake_floor,
  is_below_remembered_x3dh,
  opened_below_handshake_floor,
  note_handshake_downgrade,
  note_stripped_lane_pq,
  settle_rejected_bundle,
  started_without_one_time_prekey,
  lowest_accepted_handshake,
} from "./handshake_version_memory";
import { highest_x3dh_seen } from "./ratchet_pin_records";
import {
  KeyPinUnavailableError,
  RecipientPinUnreadableError,
} from "./ratchet_types";
import { HANDSHAKE_DOWNGRADE_ERROR, type PrekeyBundle } from "./x3dh";

const PEER = "peer@astermail.org";

function floor_of(
  x3dh_version: number,
  pq_seen = false,
  pq_signed_seen = false,
): PeerDowngradeFloor {
  return {
    x3dh_version,
    bound_at: {} as PeerDowngradeFloor["bound_at"],
    pq_seen,
    pq_signed_seen,
  };
}

beforeEach(() => {
  h.warned.clear();
  h.floor = "unreadable";
  h.events = [];
});

describe("remembered handshake version", () => {
  it("remembers versions up to the account bound handshake", () => {
    expect(highest_x3dh_seen(3, 5)).toBe(5);
    expect(highest_x3dh_seen(5, 2)).toBe(5);
    expect(highest_x3dh_seen(4, null)).toBe(4);
    expect(highest_x3dh_seen(9, 1)).toBe(5);
    expect(highest_x3dh_seen(undefined, undefined)).toBe(1);
  });

  it("holds a floor only after account bound or post-quantum material was seen", () => {
    expect(holds_handshake_floor(floor_of(5))).toBe(true);
    expect(holds_handshake_floor(floor_of(1, true))).toBe(true);
    expect(holds_handshake_floor(floor_of(1, false, true))).toBe(true);
    expect(holds_handshake_floor(floor_of(1))).toBe(false);
    expect(holds_handshake_floor(floor_of(2))).toBe(false);
    expect(holds_handshake_floor(floor_of(3))).toBe(false);
    expect(holds_handshake_floor(floor_of(4))).toBe(false);
  });
});

describe("recovery lane stripped of its post-quantum key", () => {
  it("records a downgrade and keeps the send for a peer seen with a post-quantum key", async () => {
    for (const floor of [floor_of(3, true), floor_of(1, false, true)]) {
      h.floor = floor;
      h.events = [];

      await expect(
        note_stripped_lane_pq(" Peer@Astermail.org "),
      ).resolves.toBeUndefined();
      expect(h.events).toEqual([[PEER, "downgraded"]]);
    }
  });

  it("records nothing for peers never seen with a post-quantum key", async () => {
    for (const floor of [floor_of(1), floor_of(4), floor_of(5)]) {
      h.floor = floor;

      await expect(note_stripped_lane_pq(PEER)).resolves.toBeUndefined();
    }
    expect(h.events).toEqual([]);
  });

  it("records nothing for the sender's own address", async () => {
    h.floor = floor_of(5, true, true);

    await expect(
      note_stripped_lane_pq(PEER, {} as PrekeyBundle),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([]);
  });

  it("refuses the send when the remembered floor cannot be read", async () => {
    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
    expect(h.events).toEqual([]);
  });

  it("is rethrown by callers that pass pin errors through", () => {
    expect(new HandshakeFloorRefusedError(PEER)).toBeInstanceOf(
      KeyPinUnavailableError,
    );
  });
});

describe("rejected prekey bundle", () => {
  it("refuses a verified bundle that advertises less than the floor", async () => {
    for (const floor of [
      floor_of(5),
      floor_of(1, true),
      floor_of(1, false, true),
    ]) {
      await expect(
        settle_rejected_bundle(PEER, floor, {
          downgraded: true,
          verified: true,
        }),
      ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
    }
    expect(h.events).toHaveLength(3);
  });

  it("records a downgrade and falls back for a bundle that did not verify", async () => {
    await expect(
      settle_rejected_bundle(PEER, floor_of(1, true, true), {
        downgraded: true,
        verified: false,
      }),
    ).resolves.toBeUndefined();
    await expect(
      settle_rejected_bundle(PEER, floor_of(5, true), {
        downgraded: false,
        verified: false,
      }),
    ).resolves.toBeUndefined();
    await expect(
      settle_rejected_bundle(PEER, floor_of(5, true), {
        downgraded: false,
        verified: true,
      }),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([
      [PEER, "downgraded"],
      [PEER, "downgraded"],
      [PEER, "downgraded"],
    ]);
  });

  it("falls back without a record for a peer that holds no floor", async () => {
    await expect(
      settle_rejected_bundle(PEER, floor_of(4), {
        downgraded: false,
        verified: false,
      }),
    ).resolves.toBeUndefined();
    await expect(
      settle_rejected_bundle(PEER, floor_of(1), {
        downgraded: true,
        verified: true,
      }),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });
});

describe("handshake downgrade during a send", () => {
  it("records the event and leaves the fallback to the caller", async () => {
    await expect(
      note_handshake_downgrade(new Error(HANDSHAKE_DOWNGRADE_ERROR), PEER),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("ignores other failures", async () => {
    await note_handshake_downgrade(new Error("network"), PEER);
    await note_handshake_downgrade("text", PEER);
    expect(h.events).toEqual([]);
  });
});

describe("capped bundle for an account bound contact", () => {
  const capped = {
    kem_identity_key: "ik",
    signed_prekey: "spk",
    signed_prekey_signature: "sig",
    x3dh_max_version: 4,
    signing_public_key: "signing",
  } as PrekeyBundle;

  it("accepts the key bound version for a signed bundle and records it", async () => {
    expect(await lowest_accepted_handshake(PEER, 5, capped, true)).toBe(3);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("holds the floor and records it whether or not the signing key is served", async () => {
    expect(
      await lowest_accepted_handshake(
        PEER,
        5,
        { ...capped, signing_public_key: null },
        true,
      ),
    ).toBe(5);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("keeps the floor for a bundle the pinned signature does not cover", async () => {
    expect(await lowest_accepted_handshake(PEER, 5, capped, false)).toBe(5);
    expect(
      await lowest_accepted_handshake(
        PEER,
        5,
        { ...capped, x3dh_max_version: 5, signing_public_key: null },
        false,
      ),
    ).toBe(5);
    expect(h.events).toEqual([]);
  });

  it("leaves account bound bundles and older contacts alone", async () => {
    expect(
      await lowest_accepted_handshake(
        PEER,
        5,
        { ...capped, x3dh_max_version: 5 },
        true,
      ),
    ).toBe(5);
    expect(await lowest_accepted_handshake(PEER, 4, capped, true)).toBe(4);
    expect(await lowest_accepted_handshake(PEER, 1, capped, true)).toBe(1);
    expect(h.events).toEqual([]);
  });
});

describe("handshake floor on receive", () => {
  it("compares against the real remembered version", () => {
    expect(is_below_remembered_x3dh(3, 5)).toBe(true);
    expect(is_below_remembered_x3dh(4, 5)).toBe(true);
    expect(is_below_remembered_x3dh(undefined, 5)).toBe(true);
    expect(is_below_remembered_x3dh(5, 5)).toBe(false);
  });

  it.each([3, 4])(
    "keeps an opening unflagged when only an unsigned %i was remembered",
    (remembered) => {
      expect(is_below_remembered_x3dh(2, remembered)).toBe(false);
    },
  );

  it("keeps older peers and first contact unflagged", () => {
    expect(is_below_remembered_x3dh(undefined, 1)).toBe(false);
    expect(is_below_remembered_x3dh(2, 2)).toBe(false);
    expect(is_below_remembered_x3dh(3, 3)).toBe(false);
    expect(is_below_remembered_x3dh(4, 4)).toBe(false);
    expect(is_below_remembered_x3dh(3, 4)).toBe(false);
  });

  it("marks an account bound start without a one-time prekey as weak", () => {
    expect(opened_below_handshake_floor(5, undefined, 1)).toBe(true);
    expect(opened_below_handshake_floor(5, 0, 1)).toBe(false);
    expect(opened_below_handshake_floor(5, 12, 5)).toBe(false);
  });

  it("does not mark older starts without a one-time prekey", () => {
    expect(opened_below_handshake_floor(undefined, undefined, 1)).toBe(false);
    expect(opened_below_handshake_floor(2, undefined, 2)).toBe(false);
    expect(opened_below_handshake_floor(3, undefined, 3)).toBe(false);
    expect(opened_below_handshake_floor(4, undefined, 4)).toBe(false);
  });
});

describe("account bound start without a one-time prekey on send", () => {
  it("is noticed only for the account bound handshake", () => {
    expect(started_without_one_time_prekey({ x3dh_version: 5 })).toBe(true);
    expect(
      started_without_one_time_prekey({
        x3dh_version: 5,
        one_time_prekey_id: 3,
      }),
    ).toBe(false);
    expect(started_without_one_time_prekey({ x3dh_version: 3 })).toBe(false);
    expect(started_without_one_time_prekey({})).toBe(false);
  });
});
