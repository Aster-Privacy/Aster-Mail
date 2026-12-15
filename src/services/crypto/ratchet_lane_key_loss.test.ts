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

const server = vi.hoisted(() => ({
  recipient_record: null as string | null,
  lane_key_pins: new Set<string>(),
  missing_for: new Set<string>(),
  lane_key_pin_unreadable: false,
  recipient_unavailable: false,
  recipient_empty: false,
  recipient_bare: false,
  recipient_not_found_500: false,
  recipient_network_down: false,
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("./ratchet_lane_sender_pin", () => ({
  lookup_lane_key_pin: async (email: string) => {
    if (server.lane_key_pin_unreadable) return "unreadable";

    return server.lane_key_pins.has(email) ? "pinned" : "unpinned";
  },
  pin_lane_key: async (email: string) => {
    server.lane_key_pins.add(email);
  },
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) => {
      if (!url.includes("/lane-key?identity=")) return { error: "unexpected" };
      if (server.recipient_network_down) throw new TypeError("offline");
      if (server.recipient_unavailable) {
        return { error: "unavailable", status: 503 };
      }
      if (server.recipient_not_found_500) {
        return { error: "missing", status: 500, code: "NOT_FOUND" };
      }
      if (server.recipient_empty) return { data: { record: "" } };
      if (server.recipient_bare) return { data: {} };

      const email = decodeURIComponent(url.split("email=")[1] ?? "");

      return server.recipient_record && !server.missing_for.has(email)
        ? { data: { record: server.recipient_record } }
        : { error: "not found", code: "NOT_FOUND", status: 404 };
    },
    put: async () => ({ data: { success: true } }),
  },
}));

import { clear_vault_from_memory } from "./memory_key_store";
import { LANE_KEY_LIFETIME_SECONDS } from "./ratchet_lane_key";
import { LaneKeyLookupUnavailableError } from "./ratchet_lane_key_store";
import { RECOVERY_LANE_VERSION } from "./ratchet_recovery_lane";
import { seal_lane_with_heal } from "./ratchet_send_io";
import {
  clear_ratchet_verification_status,
  get_peer_identity_event,
  has_lane_drop,
  arm_lane_drop,
  disarm_lane_drop,
  hold_lane_arms,
  LANE_ARM_HOLD_MS,
  mark_lane_drop_seen,
  note_peer_alias,
  note_unbound_opening,
  record_peer_identity_event,
} from "./ratchet_verification_status";
import vectors from "./recovery_lane_keyed_vectors.json";

const inputs = vectors.inputs;
const expected = vectors.expected;
const NOW = inputs.not_after - LANE_KEY_LIFETIME_SECONDS;
const PEER = "peer@astermail.org";
const SECOND = "second@astermail.org";
const sender = {
  identity_jwk: inputs.sender_identity_jwk,
  identity_public: inputs.sender_identity_public,
};

function send(peer = PEER) {
  return seal_lane_with_heal(
    inputs.plaintext,
    inputs.conversation_id,
    sender,
    peer,
    { identity_public: inputs.recipient_identity_public },
    inputs.transcript,
  );
}

function acknowledge_in_compose(peer: string) {
  mark_lane_drop_seen(peer, "compose-a");
  arm_lane_drop(peer, "compose-a");
}

function serve_key_again() {
  vi.useFakeTimers({ now: NOW * 1000, toFake: ["Date"] });
  clear_vault_from_memory();
  server.recipient_record = expected.record;
}

function withhold_key_again() {
  clear_vault_from_memory();
  server.recipient_record = null;
}

beforeEach(() => {
  clear_vault_from_memory();
  clear_ratchet_verification_status();
  server.recipient_record = null;
  server.lane_key_pins.clear();
  server.missing_for.clear();
  server.lane_key_pin_unreadable = false;
  server.recipient_unavailable = false;
  server.recipient_empty = false;
  server.recipient_bare = false;
  server.recipient_not_found_500 = false;
  server.recipient_network_down = false;
  vi.useRealTimers();
});

describe("a pinned recipient whose lane key goes missing", () => {
  it("sends no long-term lane and raises a notice when the server says gone", async () => {
    server.lane_key_pins.add(PEER);

    expect(await send()).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(true);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });

  it("treats an empty record the same way", async () => {
    server.lane_key_pins.add(PEER);
    server.recipient_empty = true;

    expect(await send()).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("treats an answer with no record field the same way", async () => {
    server.lane_key_pins.add(PEER);
    server.recipient_bare = true;

    expect(await send()).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("treats a server error that says not found the same way", async () => {
    server.lane_key_pins.add(PEER);
    server.recipient_not_found_500 = true;

    expect(await send()).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("treats an expired lane key the same way", async () => {
    vi.useFakeTimers({
      now: (inputs.not_after + 60) * 1000,
      toFake: ["Date"],
    });
    server.lane_key_pins.add(PEER);
    server.recipient_record = expected.record;

    expect(await send()).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("matches the notice to the address however it is written", async () => {
    server.lane_key_pins.add(PEER);

    await send();

    expect(has_lane_drop(" Peer@AsterMail.org ")).toBe(true);
  });

  it("clears the notice once it was shown and the lane key is back", async () => {
    server.lane_key_pins.add(PEER);
    await send();
    expect(has_lane_drop(PEER)).toBe(true);

    acknowledge_in_compose(PEER);
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("raises the notice again on every drop after the key came back", async () => {
    server.lane_key_pins.add(PEER);

    for (let round = 0; round < 3; round += 1) {
      withhold_key_again();
      expect(await send()).toBeUndefined();
      expect(has_lane_drop(PEER)).toBe(true);

      acknowledge_in_compose(PEER);
      serve_key_again();
      expect((await send())?.v).toBe(2);
      expect(has_lane_drop(PEER)).toBe(false);
    }
  });

  it("keeps a notice that was seen in a compose that did not send", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    mark_lane_drop_seen(PEER, "compose-a");
    arm_lane_drop(PEER, "compose-b");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps a notice whose send ended before the key came back", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    disarm_lane_drop(PEER, "compose-a");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("lets only the compose that armed a notice release it", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    disarm_lane_drop(PEER, "compose-b");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("clears the notice when the same compose sends again with the key", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    disarm_lane_drop(PEER, "compose-a");
    arm_lane_drop(PEER, "compose-a");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("keeps the acknowledgment while that compose's send is still sealing", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    const release = hold_lane_arms("compose-a");

    disarm_lane_drop(PEER, "compose-a");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
    release();
  });

  it("releases a held acknowledgment once that send settles", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    const release = hold_lane_arms("compose-a");

    disarm_lane_drop(PEER, "compose-a");
    release();
    release();
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps a held acknowledgment that the same compose armed again", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    const release = hold_lane_arms("compose-a");

    disarm_lane_drop(PEER, "compose-a");
    arm_lane_drop(PEER, "compose-a");
    release();
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
  });

  it("does not let another compose's send hold this acknowledgment", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    const release = hold_lane_arms("compose-b");

    disarm_lane_drop(PEER, "compose-a");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
    release();
  });

  it("releases a held acknowledgment when a send never settles", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    acknowledge_in_compose(PEER);
    vi.useFakeTimers({
      now: NOW * 1000,
      toFake: ["Date", "setTimeout", "clearTimeout"],
    });
    hold_lane_arms("compose-a");
    disarm_lane_drop(PEER, "compose-a");
    vi.advanceTimersByTime(LANE_ARM_HOLD_MS);
    clear_vault_from_memory();
    server.recipient_record = expected.record;

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps a notice that was seen but not sent from", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    mark_lane_drop_seen(PEER, "compose-a");
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps a notice nobody saw when a later send has the key", async () => {
    server.lane_key_pins.add(PEER);
    expect(await send()).toBeUndefined();

    serve_key_again();
    expect((await send())?.v).toBe(2);

    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("lets a drop win over another address of the same contact in one send", async () => {
    const PLUS = "peer+x@astermail.org";

    note_peer_alias(PEER, "contact-peer");
    note_peer_alias(PLUS, "contact-peer");
    server.lane_key_pins.add(PEER);
    server.lane_key_pins.add(PLUS);
    server.missing_for.add(PLUS);
    serve_key_again();

    expect(await send(PLUS)).toBeUndefined();
    expect((await send(PEER))?.v).toBe(2);
    expect(has_lane_drop(PLUS)).toBe(true);
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("lets a drop win in the same send even after an earlier notice was shown", async () => {
    const PLUS = "peer+x@astermail.org";

    note_peer_alias(PEER, "contact-peer");
    note_peer_alias(PLUS, "contact-peer");
    server.lane_key_pins.add(PEER);
    server.lane_key_pins.add(PLUS);
    await send(PEER);
    acknowledge_in_compose(PEER);
    server.missing_for.add(PLUS);
    serve_key_again();

    expect((await send(PEER))?.v).toBe(2);
    expect(await send(PLUS)).toBeUndefined();
    expect((await send(PEER))?.v).toBe(2);
    expect(has_lane_drop(PLUS)).toBe(true);
  });

  it("gives each recipient its own notice", async () => {
    server.lane_key_pins.add(PEER);
    server.lane_key_pins.add(SECOND);
    server.missing_for.add(SECOND);
    serve_key_again();

    expect((await send(PEER))?.v).toBe(2);
    expect(await send(SECOND)).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(false);
    expect(has_lane_drop(SECOND)).toBe(true);
  });
});

describe("a lane drop next to other warnings", () => {
  it("leaves a stronger warning as it was", async () => {
    server.lane_key_pins.add(PEER);
    record_peer_identity_event(PEER, "downgraded", "pq_stripped");

    expect(await send()).toBeUndefined();
    expect(get_peer_identity_event(PEER)?.change).toBe("pq_stripped");
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("leaves a key change warning as it was", async () => {
    server.lane_key_pins.add(PEER);
    record_peer_identity_event(PEER, "rotated");

    expect(await send()).toBeUndefined();
    expect(get_peer_identity_event(PEER)?.event).toBe("rotated");
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("keeps an older opening warning recorded before the drop", async () => {
    note_unbound_opening(PEER, true);
    server.lane_key_pins.add(PEER);

    await send();

    expect(get_peer_identity_event(PEER)).toEqual(
      expect.objectContaining({ event: "downgraded", change: "older_opening" }),
    );
  });

  it("keeps an older opening warning recorded after the drop", async () => {
    server.lane_key_pins.add(PEER);
    await send();

    note_unbound_opening(PEER, true);

    expect(get_peer_identity_event(PEER)).toEqual(
      expect.objectContaining({ event: "downgraded", change: "older_opening" }),
    );
    expect(has_lane_drop(PEER)).toBe(true);
  });

  it("clears only the lane drop when the key comes back", async () => {
    note_unbound_opening(PEER, true);
    server.lane_key_pins.add(PEER);
    await send();

    acknowledge_in_compose(PEER);
    serve_key_again();

    expect((await send())?.v).toBe(2);
    expect(has_lane_drop(PEER)).toBe(false);
    expect(get_peer_identity_event(PEER)).toEqual(
      expect.objectContaining({ event: "downgraded", change: "older_opening" }),
    );
  });
});

describe("lookups that cannot reach the server", () => {
  it("fails the send on a 5xx without marking the contact", async () => {
    server.lane_key_pins.add(PEER);
    server.recipient_unavailable = true;

    await expect(send()).rejects.toBeInstanceOf(LaneKeyLookupUnavailableError);
    expect(has_lane_drop(PEER)).toBe(false);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });

  it("fails the send on a network error without marking the contact", async () => {
    server.lane_key_pins.add(PEER);
    server.recipient_network_down = true;

    await expect(send()).rejects.toBeInstanceOf(LaneKeyLookupUnavailableError);
    expect(has_lane_drop(PEER)).toBe(false);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });
});

describe("recipients that never had a lane key", () => {
  it("still get the long-term lane with no notice", async () => {
    const lane = await send();

    expect(lane?.v).toBe(RECOVERY_LANE_VERSION);
    expect(has_lane_drop(PEER)).toBe(false);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });

  it("get no lane and no notice when the pin cannot be read", async () => {
    server.lane_key_pin_unreadable = true;

    expect(await send()).toBeUndefined();
    expect(has_lane_drop(PEER)).toBe(false);
  });
});
