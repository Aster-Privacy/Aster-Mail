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
import type { PrekeyBundle } from "./x3dh";

import { beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";

const h = vi.hoisted(() => ({
  floor: "unreadable" as unknown,
  events: [] as Array<[string, string]>,
  warned: new Set<string>(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  read_peer_downgrade_floor: async () => {
    if (h.floor instanceof Error) throw h.floor;

    return h.floor;
  },
  open_pin_contact: async () => null,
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
  get_peer_identity_event: () => null,
  dismiss_peer_identity_event: () => undefined,
}));

import {
  lowest_accepted_handshake,
  note_stripped_lane_pq,
} from "./handshake_version_memory";
import { RecipientPinUnreadableError } from "./ratchet_types";

const PEER = "peer@astermail.org";

const served_v4 = {
  kem_identity_key: "ik",
  signed_prekey: "spk",
  signed_prekey_signature: "sig",
  x3dh_max_version: 4,
  signing_public_key: "signing",
  account_signature: "account-signature",
} as PrekeyBundle;

beforeEach(() => {
  h.warned.clear();
  h.floor = "unreadable";
  h.events = [];
});

describe("account bound contact served a lower version", () => {
  it("accepts the key bound version and records it when the account signature is served", async () => {
    expect(await lowest_accepted_handshake(PEER, 5, served_v4, true)).toBe(3);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("records a signed change once per contact", async () => {
    for (const version of [4, 3, 2]) {
      await lowest_accepted_handshake(
        PEER,
        5,
        { ...served_v4, x3dh_max_version: version },
        true,
      );
    }

    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("keeps the remembered version and records it when the signing key is withheld", async () => {
    expect(
      await lowest_accepted_handshake(
        PEER,
        5,
        { ...served_v4, signing_public_key: null, account_signature: null },
        true,
      ),
    ).toBe(5);
    expect(h.events).toEqual([[PEER, "downgraded"]]);
  });

  it("refuses to lower a remembered floor when the signing key is withheld and the floor is enforced", async () => {
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "1");
    onTestFinished(() => {
      vi.unstubAllEnvs();
    });

    await expect(
      lowest_accepted_handshake(
        PEER,
        5,
        { ...served_v4, signing_public_key: null, account_signature: null },
        true,
      ),
    ).rejects.toThrow(/key pin unavailable/);
  });

  it("never settles on the transcript bound handshake for an account bound contact", async () => {
    for (const version of [4, 3, 2]) {
      h.events = [];
      h.warned.clear();
      const ceiling = await lowest_accepted_handshake(
        PEER,
        5,
        { ...served_v4, x3dh_max_version: version },
        true,
      );

      expect(ceiling).toBe(3);
      expect(h.events).toEqual([[PEER, "downgraded"]]);
    }
  });
});

describe("recovery lane without a post-quantum key", () => {
  it("refuses the send when the remembered floor is unreadable", async () => {
    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
  });

  it("refuses the send when reading the remembered floor fails", async () => {
    h.floor = new Error("store closed");

    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
  });

  it("refuses the send when no floor is stored", async () => {
    h.floor = null;

    await expect(note_stripped_lane_pq(PEER)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
  });
});
