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

const h = vi.hoisted(() => ({
  enforced: false,
  speaks_v5: true,
  events: [] as Array<[string, string]>,
  floor: "unreadable" as unknown,
}));

vi.mock("./ratchet_identity_pin", () => ({
  read_peer_downgrade_floor: async () => h.floor,
}));

vi.mock("./ratchet_verification_status", () => ({
  record_peer_identity_event: (peer: string, kind: string) => {
    h.events.push([peer, kind]);
  },
}));

vi.mock("./crypto_enforcement_policy", async (original) => ({
  ...(await original<typeof import("./crypto_enforcement_policy")>()),
  is_remembered_handshake_floor_enforced: () => h.enforced,
  is_handshake_v5_advertised: () => h.speaks_v5,
}));

import {
  enforce_started_handshake_floor,
  HandshakeFloorRefusedError,
  note_handshake_downgrade,
  note_stripped_lane_pq,
  refuse_classical_fallback,
  remembered_x3dh_from_bundle,
  settle_rejected_bundle,
  lowest_accepted_handshake,
} from "./handshake_version_memory";
import { RecipientPinUnreadableError } from "./ratchet_types";
import {
  HANDSHAKE_DOWNGRADE_ERROR,
  minimum_x3dh_version,
  negotiate_x3dh_version,
  type PrekeyBundle,
} from "./x3dh";

const PEER = "peer@astermail.org";
const PQ_KEY = btoa(String.fromCharCode(...new Uint8Array(1184).fill(3)));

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

const unbound = {
  kem_identity_key: "ik",
  signed_prekey: "spk",
  signed_prekey_signature: "sig",
  x3dh_max_version: 5,
  signing_public_key: null,
} as PrekeyBundle;

const bound = { ...unbound, signing_public_key: "signing" } as PrekeyBundle;

beforeEach(() => {
  h.enforced = false;
  h.speaks_v5 = true;
  h.events = [];
  h.floor = "unreadable";
});

describe("remembered version taken from a bundle with the switch off", () => {
  it("remembers no number the account signature does not cover", () => {
    expect(remembered_x3dh_from_bundle(unbound, true)).toBeNull();
    expect(
      remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 3 }, true),
    ).toBeNull();
    expect(remembered_x3dh_from_bundle(bound, true)).toBe(5);
  });

  it("remembers a transcript bound handshake for a signed post-quantum identity", () => {
    for (const x3dh_max_version of [2, 3, 4, 5]) {
      expect(
        remembered_x3dh_from_bundle(
          { ...unbound, x3dh_max_version, pq_kem_public_key: PQ_KEY },
          true,
        ),
      ).toBe(2);
    }
  });

  it("leaves a legacy recipient without a remembered version", () => {
    expect(
      remembered_x3dh_from_bundle(
        { ...unbound, x3dh_max_version: 1, pq_kem_public_key: PQ_KEY },
        true,
      ),
    ).toBeNull();
    expect(
      remembered_x3dh_from_bundle(
        {
          ...unbound,
          x3dh_max_version: undefined,
          pq_kem_public_key: PQ_KEY,
        },
        true,
      ),
    ).toBeNull();
  });

  it("remembers nothing for a bundle the signature does not cover", () => {
    expect(remembered_x3dh_from_bundle(bound, false)).toBeNull();
    expect(
      remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: undefined }, true),
    ).toBeNull();
  });
});

describe("remembered version taken from a bundle with the switch on", () => {
  beforeEach(() => {
    h.enforced = true;
  });

  it("remembers only a version the account signature covers", () => {
    expect(remembered_x3dh_from_bundle(unbound, true)).toBeNull();
    expect(remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 9 }, true)).toBeNull();
    expect(remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 4 }, true)).toBeNull();
    expect(remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 3 }, true)).toBeNull();
  });

  it("remembers the advertised version of a bound bundle", () => {
    expect(remembered_x3dh_from_bundle(bound, true)).toBe(5);
  });

  it("remembers nothing for a bundle the signature does not cover", () => {
    expect(remembered_x3dh_from_bundle(bound, false)).toBeNull();
    expect(
      remembered_x3dh_from_bundle({ ...bound, x3dh_max_version: undefined }, true),
    ).toBeNull();
  });
});

describe("classical fallback for a contact seen with a signed post-quantum key", () => {
  it("keeps the fallback with the switch off", async () => {
    h.floor = floor_of(1, true, true);

    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
    await expect(note_stripped_lane_pq(PEER)).resolves.toBeUndefined();
    expect(() =>
      settle_rejected_bundle(PEER, floor_of(1, true, true), {
        downgraded: false,
        verified: false,
      }),
    ).not.toThrow();
  });

  it("refuses the fallback with the switch on", async () => {
    h.enforced = true;
    h.floor = floor_of(1, true, true);

    await expect(refuse_classical_fallback(PEER)).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
    expect(() =>
      settle_rejected_bundle(PEER, floor_of(1, true, true), {
        downgraded: false,
        verified: false,
      }),
    ).toThrow(HandshakeFloorRefusedError);
  });

  it("keeps the fallback with the switch on for other contacts", async () => {
    h.enforced = true;

    h.floor = floor_of(3, true, false);
    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
    await expect(note_stripped_lane_pq(PEER)).resolves.toBeUndefined();

    h.floor = floor_of(1);
    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
  });

  it("refuses the fallback with the switch on when the remembered floor cannot be read", async () => {
    h.enforced = true;
    h.floor = "unreadable";

    await expect(refuse_classical_fallback(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );

    h.floor = Promise.reject(new Error("store closed"));
    (h.floor as Promise<unknown>).catch(() => {});

    await expect(refuse_classical_fallback(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
  });

  it("keeps the fallback but refuses a stripped lane with the switch off when the remembered floor cannot be read", async () => {
    h.floor = "unreadable";

    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
    expect(h.events).toEqual([]);
  });

  it("keeps the fallback for the own copy", async () => {
    h.enforced = true;
    h.floor = floor_of(1, true, true);

    await expect(
      refuse_classical_fallback(PEER, bound),
    ).resolves.toBeUndefined();
  });
});

describe("handshake refused for a remembered account bound contact", () => {
  const downgrade = new Error(HANDSHAKE_DOWNGRADE_ERROR);

  it("only records the event with the switch off", () => {
    expect(() => note_handshake_downgrade(downgrade, PEER)).not.toThrow();
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("refuses the send with the switch on", () => {
    h.enforced = true;

    expect(() => note_handshake_downgrade(downgrade, PEER)).toThrow(
      HandshakeFloorRefusedError,
    );
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("ignores unrelated failures with the switch on", () => {
    h.enforced = true;

    expect(() => note_handshake_downgrade(new Error("other"), PEER)).not.toThrow();
    expect(h.events).toEqual([]);
  });
});

describe("remembered handshake floor switch off", () => {
  it("keeps the legacy first contact floor", () => {
    expect(minimum_x3dh_version()).toBe(1);
  });

  it("holds the remembered v5 floor for a capped bundle", () => {
    const capped = { ...bound, x3dh_max_version: 4 } as PrekeyBundle;

    expect(lowest_accepted_handshake(PEER, 5, capped, true)).toBe(5);
  });

  it("lowers the send ceiling only when this client does not speak v5", () => {
    const capped = { ...bound, x3dh_max_version: 4 } as PrekeyBundle;

    h.speaks_v5 = false;
    expect(lowest_accepted_handshake(PEER, 5, capped, true)).toBe(4);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("falls back for an unverified downgrade", () => {
    expect(() =>
      settle_rejected_bundle(PEER, floor_of(1, true), {
        downgraded: true,
        verified: false,
      }),
    ).not.toThrow();
  });

  it("allows a start below the remembered version", () => {
    expect(() => enforce_started_handshake_floor(PEER, 3, 5)).not.toThrow();
  });
});

describe("remembered handshake floor switch on", () => {
  beforeEach(() => {
    h.enforced = true;
  });

  it("raises the first contact floor to the transcript bound handshake", () => {
    expect(minimum_x3dh_version()).toBe(2);
  });

  it("still starts with a transcript bound contact on first contact", () => {
    const transcript_bound = { ...unbound, x3dh_max_version: 2 } as PrekeyBundle;
    const remembered = remembered_x3dh_from_bundle(transcript_bound, true);

    expect(negotiate_x3dh_version(2, remembered)).toBe(2);
    expect(() =>
      enforce_started_handshake_floor(PEER, 2, remembered),
    ).not.toThrow();
  });

  it("refuses a capped bundle for an account bound contact", () => {
    const capped = { ...bound, x3dh_max_version: 4 } as PrekeyBundle;

    expect(() => lowest_accepted_handshake(PEER, 5, capped, true)).toThrow(
      HandshakeFloorRefusedError,
    );
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("refuses the fallback for a peer seen with a post-quantum key", () => {
    expect(() =>
      settle_rejected_bundle(PEER, floor_of(1, true), {
        downgraded: true,
        verified: false,
      }),
    ).toThrow(HandshakeFloorRefusedError);
  });

  it("still falls back for a peer that holds no floor", () => {
    expect(() =>
      settle_rejected_bundle(PEER, floor_of(1), {
        downgraded: true,
        verified: false,
      }),
    ).not.toThrow();
  });

  it("refuses a start below the remembered version", () => {
    expect(() => enforce_started_handshake_floor(PEER, 3, 5)).toThrow(
      HandshakeFloorRefusedError,
    );
    expect(() => enforce_started_handshake_floor(PEER, undefined, 2)).toThrow(
      HandshakeFloorRefusedError,
    );
  });

  it("allows a start at or above the remembered version", () => {
    expect(() => enforce_started_handshake_floor(PEER, 5, 5)).not.toThrow();
    expect(() => enforce_started_handshake_floor(PEER, 4, 4)).not.toThrow();
    expect(() => enforce_started_handshake_floor(PEER, 1, null)).not.toThrow();
    expect(() => enforce_started_handshake_floor(PEER, 5, 9)).not.toThrow();
  });
});

describe("contact with a lower bundle for a remembered account bound peer", () => {
  const capped = { ...bound, x3dh_max_version: 4 } as PrekeyBundle;

  it("records the event and keeps the floor with the switch off", () => {
    const ceiling = lowest_accepted_handshake(PEER, 5, capped, true);

    expect(ceiling).toBe(5);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("records the event and refuses with the switch on", () => {
    h.enforced = true;

    expect(() => lowest_accepted_handshake(PEER, 5, capped, true)).toThrow(
      HandshakeFloorRefusedError,
    );
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("keeps the floor when the account signature did not verify", () => {
    const unproven = { ...capped, signing_public_key: null } as PrekeyBundle;

    expect(lowest_accepted_handshake(PEER, 5, unproven, true)).toBe(5);
    expect(h.events).toEqual([[PEER, "downgraded"]]);

    h.enforced = true;
    expect(() => lowest_accepted_handshake(PEER, 5, unproven, true)).toThrow(
      HandshakeFloorRefusedError,
    );
  });

  it("keeps the remembered version for an account bound bundle", () => {
    expect(lowest_accepted_handshake(PEER, 5, bound, true)).toBe(5);
    expect(h.events).toEqual([]);
  });
});
