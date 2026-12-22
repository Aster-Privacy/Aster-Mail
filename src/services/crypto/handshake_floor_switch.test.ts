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
  warned: new Set<string>(),
  floor: "unreadable" as unknown,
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

vi.mock("./crypto_enforcement_policy", async (original) => ({
  ...(await original<typeof import("./crypto_enforcement_policy")>()),
  is_remembered_handshake_floor_enforced: () => h.enforced,
  is_signed_ratchet_keys_required: () => false,
  is_handshake_v5_advertised: () => h.speaks_v5,
}));

import {
  enforce_started_handshake_floor,
  HandshakeFloorRefusedError,
  note_handshake_downgrade,
  note_stripped_lane_pq,
  refuse_classical_fallback,
  account_binding_stripped,
  clear_signed_handshake_drops,
  remembered_x3dh_from_bundle,
  reused_session_below_floor,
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

function started(fields: { x3dh_version?: number }, advertised: number | null) {
  return { started: fields, bundle: { x3dh_max_version: advertised } };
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
  h.warned.clear();
  h.enforced = false;
  h.speaks_v5 = true;
  h.events = [];
  h.floor = "unreadable";
  clear_signed_handshake_drops();
});

describe("remembered version taken from a bundle with the switch off", () => {
  it("remembers an unbound bundle at no more than the one-time bound handshake", () => {
    expect(remembered_x3dh_from_bundle(unbound, true)).toBe(4);
    expect(
      remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 3 }, true),
    ).toBe(3);
    expect(remembered_x3dh_from_bundle(bound, true)).toBe(5);
  });

  it("remembers a transcript bound handshake for a signed post-quantum identity", () => {
    for (const [x3dh_max_version, remembered] of [
      [2, 2],
      [3, 3],
      [4, 4],
      [5, 4],
    ]) {
      expect(
        remembered_x3dh_from_bundle(
          { ...unbound, x3dh_max_version, pq_kem_public_key: PQ_KEY },
          true,
        ),
      ).toBe(remembered);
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
      remembered_x3dh_from_bundle(
        { ...unbound, x3dh_max_version: undefined },
        true,
      ),
    ).toBeNull();
  });
});

describe("remembered version taken from a bundle with the switch on", () => {
  beforeEach(() => {
    h.enforced = true;
  });

  it("remembers the account bound version only for a bound bundle", () => {
    expect(remembered_x3dh_from_bundle(unbound, true)).toBe(4);
    expect(
      remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 9 }, true),
    ).toBe(4);
    expect(
      remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 4 }, true),
    ).toBe(4);
    expect(
      remembered_x3dh_from_bundle({ ...unbound, x3dh_max_version: 3 }, true),
    ).toBe(3);
  });

  it("remembers the advertised version of a bound bundle", () => {
    expect(remembered_x3dh_from_bundle(bound, true)).toBe(5);
  });

  it("remembers nothing for a bundle the signature does not cover", () => {
    expect(remembered_x3dh_from_bundle(bound, false)).toBeNull();
    expect(
      remembered_x3dh_from_bundle(
        { ...bound, x3dh_max_version: undefined },
        true,
      ),
    ).toBeNull();
  });
});

describe("classical fallback for a contact seen with a signed post-quantum key", () => {
  it("keeps the fallback with the switch off", async () => {
    h.floor = floor_of(1, true, true);

    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
    await expect(note_stripped_lane_pq(PEER)).resolves.toBeUndefined();
    await expect(
      settle_rejected_bundle(PEER, floor_of(1, true, true), {
        downgraded: false,
        verified: false,
      }),
    ).resolves.toBeUndefined();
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
    await expect(
      settle_rejected_bundle(PEER, floor_of(1, true, true), {
        downgraded: false,
        verified: false,
      }),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
  });

  it("keeps the fallback with the switch on for other contacts", async () => {
    h.enforced = true;

    h.floor = floor_of(3, true, false);
    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
    await expect(note_stripped_lane_pq(PEER)).resolves.toBeUndefined();

    h.floor = floor_of(1);
    await expect(refuse_classical_fallback(PEER)).resolves.toBeUndefined();
  });

  it("records the fallback for a contact seen with an unsigned post-quantum key", async () => {
    h.enforced = true;
    h.floor = floor_of(3, true, false);

    await refuse_classical_fallback(PEER);

    expect(h.events).toEqual([[PEER, "downgraded"]]);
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

  it("only records the event with the switch off", async () => {
    await expect(
      note_handshake_downgrade(downgrade, PEER),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("refuses the send with the switch on", async () => {
    h.enforced = true;

    await expect(
      note_handshake_downgrade(downgrade, PEER),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("ignores unrelated failures with the switch on", async () => {
    h.enforced = true;

    await expect(
      note_handshake_downgrade(new Error("other"), PEER),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([]);
  });
});

describe("remembered handshake floor switch off", () => {
  it("keeps the legacy first contact floor", () => {
    expect(minimum_x3dh_version()).toBe(1);
  });

  it("holds the remembered v5 floor for a capped bundle without the account signature", async () => {
    const capped = { ...unbound, x3dh_max_version: 4 } as PrekeyBundle;

    expect(await lowest_accepted_handshake(PEER, 5, capped, true)).toBe(5);
  });

  it("lowers the send ceiling only when this client does not speak v5", async () => {
    const capped = { ...unbound, x3dh_max_version: 4 } as PrekeyBundle;

    h.speaks_v5 = false;
    expect(await lowest_accepted_handshake(PEER, 5, capped, true)).toBe(4);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("falls back for an unverified downgrade", async () => {
    await expect(
      settle_rejected_bundle(PEER, floor_of(1, true), {
        downgraded: true,
        verified: false,
      }),
    ).resolves.toBeUndefined();
  });

  it("allows a start below the remembered version", async () => {
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 3 }, 5), 5),
    ).resolves.toBeUndefined();
  });
});

describe("remembered handshake floor switch on", () => {
  beforeEach(() => {
    h.enforced = true;
  });

  it("raises the first contact floor to the transcript bound handshake", () => {
    expect(minimum_x3dh_version()).toBe(2);
  });

  it("still starts with a transcript bound contact on first contact", async () => {
    const transcript_bound = {
      ...unbound,
      x3dh_max_version: 2,
    } as PrekeyBundle;
    const remembered = remembered_x3dh_from_bundle(transcript_bound, true);

    expect(negotiate_x3dh_version(2, remembered)).toBe(2);
    await expect(
      enforce_started_handshake_floor(
        PEER,
        started({ x3dh_version: 2 }, remembered),
        remembered,
      ),
    ).resolves.toBeUndefined();
  });

  it("refuses a capped bundle without the account signature for an account bound contact", async () => {
    const capped = { ...unbound, x3dh_max_version: 4 } as PrekeyBundle;

    await expect(
      lowest_accepted_handshake(PEER, 5, capped, true),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("accepts a capped bundle that carries the account signature", async () => {
    const capped = { ...bound, x3dh_max_version: 4 } as PrekeyBundle;

    expect(await lowest_accepted_handshake(PEER, 5, capped, true)).toBe(3);
  });

  it("refuses the fallback for a peer seen with a post-quantum key", async () => {
    await expect(
      settle_rejected_bundle(PEER, floor_of(1, true), {
        downgraded: true,
        verified: false,
      }),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
  });

  it("still falls back for a peer that holds no floor", async () => {
    await expect(
      settle_rejected_bundle(PEER, floor_of(1), {
        downgraded: true,
        verified: false,
      }),
    ).resolves.toBeUndefined();
  });

  it("refuses a start below the remembered version", async () => {
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 3 }, 5), 5),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
    await expect(
      enforce_started_handshake_floor(PEER, started({}, 2), 2),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
  });

  it("allows a start at or above the remembered version", async () => {
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 5 }, 5), 5),
    ).resolves.toBeUndefined();
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 4 }, 4), 4),
    ).resolves.toBeUndefined();
    await expect(
      enforce_started_handshake_floor(
        PEER,
        started({ x3dh_version: 1 }, 1),
        null,
      ),
    ).resolves.toBeUndefined();
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 5 }, 9), 9),
    ).resolves.toBeUndefined();
  });
});

describe("contact with a lower bundle for a remembered account bound peer", () => {
  const capped = { ...bound, x3dh_max_version: 4 } as PrekeyBundle;

  it("records the event and accepts the key bound version with the switch off", async () => {
    const ceiling = await lowest_accepted_handshake(PEER, 5, capped, true);

    expect(ceiling).toBe(3);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("records the event and still sends with the switch on", async () => {
    h.enforced = true;

    expect(await lowest_accepted_handshake(PEER, 5, capped, true)).toBe(3);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("records nothing while this client does not speak the account bound version", async () => {
    expect(await lowest_accepted_handshake(PEER, 5, capped, true, true)).toBe(
      3,
    );
    expect(h.events).toEqual([]);
  });

  it("records one event per contact across repeated sends", async () => {
    for (let send = 0; send < 4; send += 1) {
      expect(await lowest_accepted_handshake(PEER, 5, capped, true)).toBe(3);
    }

    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("still records every capped bundle that lost its account signature", async () => {
    const unproven = { ...capped, signing_public_key: null } as PrekeyBundle;

    await lowest_accepted_handshake(PEER, 5, capped, true);
    await lowest_accepted_handshake(PEER, 5, unproven, true);
    await lowest_accepted_handshake(PEER, 5, unproven, true);

    expect(h.events).toEqual([
      [PEER, "downgraded"],
      [PEER, "downgraded"],
      [PEER, "downgraded"],
    ]);
  });

  it("keeps the floor when the account signature did not verify", async () => {
    const unproven = { ...capped, signing_public_key: null } as PrekeyBundle;

    expect(await lowest_accepted_handshake(PEER, 5, unproven, true)).toBe(5);
    expect(h.events).toEqual([[PEER, "downgraded"]]);

    h.enforced = true;
    await expect(
      lowest_accepted_handshake(PEER, 5, unproven, true),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
  });

  it("keeps the remembered version for an account bound bundle", async () => {
    expect(await lowest_accepted_handshake(PEER, 5, bound, true)).toBe(5);
    expect(h.events).toEqual([]);
  });
});

describe("contact remembered below the account bound handshake", () => {
  beforeEach(() => {
    h.enforced = false;
    h.events = [];
  });

  it("stays quiet when a version 4 contact starts at 3 without a one time key", async () => {
    for (const enforced of [false, true]) {
      h.enforced = enforced;

      await expect(
        enforce_started_handshake_floor(
          PEER,
          started({ x3dh_version: 3 }, 4),
          4,
        ),
      ).resolves.toBeUndefined();
    }

    expect(h.events).toEqual([]);
  });

  it("notes a version 4 contact that is offered a version 3 bundle", async () => {
    for (const enforced of [false, true]) {
      h.enforced = enforced;
      h.events = [];

      await expect(
        enforce_started_handshake_floor(
          PEER,
          started({ x3dh_version: 3 }, 3),
          4,
        ),
      ).resolves.toBeUndefined();
      expect(h.events).toEqual([[PEER, "downgraded"]]);
    }
  });

  it("stays quiet for a version 4 bundle served without a one time key", async () => {
    for (const enforced of [false, true]) {
      h.enforced = enforced;
      h.events = [];

      await expect(
        enforce_started_handshake_floor(
          PEER,
          started({ x3dh_version: 3 }, 4),
          4,
        ),
      ).resolves.toBeUndefined();
      expect(h.events).toEqual([]);
    }
  });

  it("notes a version 4 contact served a bundle below the key bound version", async () => {
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 2 }, 2), 4),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("refuses a version 4 contact pushed to version 2 while the switch is on", async () => {
    h.enforced = true;

    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 2 }, 2), 4),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("keeps a version 4 contact quiet when it still starts at version 4", async () => {
    await expect(
      enforce_started_handshake_floor(PEER, started({ x3dh_version: 4 }, 4), 4),
    ).resolves.toBeUndefined();
    expect(h.events).toEqual([]);
  });
});

describe("reused session below the remembered floor", () => {
  it("drops a session started below the floor", async () => {
    h.floor = floor_of(5);
    expect(await reused_session_below_floor({ x3dh_version: 3 }, PEER)).toBe(
      true,
    );
    expect(await reused_session_below_floor({ x3dh_version: 4 }, PEER)).toBe(
      true,
    );
    expect(await reused_session_below_floor({ x3dh_version: 5 }, PEER)).toBe(
      false,
    );

    h.floor = floor_of(4);
    expect(await reused_session_below_floor({ x3dh_version: 3 }, PEER)).toBe(
      false,
    );
    expect(await reused_session_below_floor({ x3dh_version: 2 }, PEER)).toBe(
      true,
    );
    expect(await reused_session_below_floor({}, PEER)).toBe(true);
  });

  it("keeps a key bound session after a signed drop for an account bound contact", async () => {
    h.floor = floor_of(5);
    const signed_drop = { ...bound, x3dh_max_version: 3 } as PrekeyBundle;

    expect(await lowest_accepted_handshake(PEER, 5, signed_drop, true)).toBe(3);

    for (let send = 0; send < 3; send += 1) {
      expect(await reused_session_below_floor({ x3dh_version: 3 }, PEER)).toBe(
        false,
      );
    }

    expect(await reused_session_below_floor({ x3dh_version: 2 }, PEER)).toBe(
      true,
    );
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("drops the key bound session again once the contact serves the account bound version", async () => {
    h.floor = floor_of(5);
    await lowest_accepted_handshake(
      PEER,
      5,
      { ...bound, x3dh_max_version: 3 } as PrekeyBundle,
      true,
    );
    await lowest_accepted_handshake(PEER, 5, bound, true);

    expect(await reused_session_below_floor({ x3dh_version: 3 }, PEER)).toBe(
      true,
    );
  });

  it("drops the key bound session after a capped bundle without the account signature", async () => {
    h.floor = floor_of(5);
    await lowest_accepted_handshake(
      PEER,
      5,
      { ...bound, x3dh_max_version: 3 } as PrekeyBundle,
      true,
    );
    await lowest_accepted_handshake(
      PEER,
      5,
      { ...unbound, x3dh_max_version: 3 } as PrekeyBundle,
      true,
    );

    expect(await reused_session_below_floor({ x3dh_version: 3 }, PEER)).toBe(
      true,
    );
  });

  it("keeps a version 4 session only while a signed drop is fresh", async () => {
    h.floor = floor_of(5);
    await lowest_accepted_handshake(
      PEER,
      5,
      { ...bound, x3dh_max_version: 4 } as PrekeyBundle,
      true,
    );

    expect(await reused_session_below_floor({ x3dh_version: 4 }, PEER)).toBe(
      false,
    );

    clear_signed_handshake_drops();

    expect(await reused_session_below_floor({ x3dh_version: 4 }, PEER)).toBe(
      true,
    );
  });

  it("drops the version 4 session when the served bundle advertises the account bound version", async () => {
    h.floor = floor_of(5);
    await lowest_accepted_handshake(
      PEER,
      5,
      { ...bound, x3dh_max_version: 4 } as PrekeyBundle,
      true,
    );

    expect(
      await reused_session_below_floor({ x3dh_version: 4 }, PEER, bound),
    ).toBe(true);
    expect(await reused_session_below_floor({ x3dh_version: 4 }, PEER)).toBe(
      true,
    );
  });

  it("keeps the session when there is no floor or bootstrap to compare", async () => {
    h.floor = "unreadable";
    expect(await reused_session_below_floor({ x3dh_version: 1 }, PEER)).toBe(
      false,
    );

    h.floor = floor_of(5);
    expect(await reused_session_below_floor(null, PEER)).toBe(false);
  });
});

describe("bundle without the remembered account binding", () => {
  it("is stripped for an account bound contact", async () => {
    h.floor = floor_of(5);

    expect(await account_binding_stripped(PEER, unbound)).toBe(true);
    expect(
      await account_binding_stripped(PEER, {
        ...bound,
        x3dh_max_version: 5,
      } as PrekeyBundle),
    ).toBe(false);
  });

  it("is not stripped when the contact's account signature is served", async () => {
    h.floor = floor_of(5);

    expect(
      await account_binding_stripped(PEER, {
        ...bound,
        x3dh_max_version: 4,
      } as PrekeyBundle),
    ).toBe(false);
  });

  it("is not stripped for a contact remembered below version 5", async () => {
    h.floor = floor_of(4);
    expect(await account_binding_stripped(PEER, unbound)).toBe(false);

    h.floor = "unreadable";
    expect(await account_binding_stripped(PEER, unbound)).toBe(false);
  });
});
