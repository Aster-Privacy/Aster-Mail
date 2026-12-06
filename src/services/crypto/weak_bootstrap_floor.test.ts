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

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  noted: [] as Array<[string, string, string, number]>,
  note_outcome: "recorded" as
    "recorded" | "covered" | "refused" | "retry" | "throws",
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(),
  encrypted_set: vi.fn(),
  encrypted_delete: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
}));

vi.mock("./contact_entries", () => ({
  read_contact_entry: async (prefix: string) =>
    h.store.has(prefix)
      ? { state: "found", value: h.store.get(prefix), conflict: false }
      : { state: "absent" },
  write_contact_entry: async (
    prefix: string,
    _slot: unknown,
    value: unknown,
  ) => {
    h.store.set(prefix, value);
  },
  delete_contact_entry: async (prefix: string) => {
    h.store.delete(prefix);
  },
  with_contact_lock: async (_slot: unknown, task: () => Promise<unknown>) =>
    task(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  open_pin_contact: async (pin_id: string) => ({
    contact: { id: pin_id },
    uid: "u",
  }),
  note_account_bound_opening: async (
    pin_id: string,
    floor_key: string,
    identity_key: string,
    at: number,
  ) => {
    h.noted.push([pin_id, floor_key, identity_key, at]);

    return true;
  },
  settle_account_bound_opening: async (
    pin_id: string,
    floor_key: string,
    identity_key: string,
    at: number,
  ) => {
    if (h.note_outcome === "throws") throw new Error("pin storage closed");
    h.noted.push([pin_id, floor_key, identity_key, at]);

    return h.note_outcome;
  },
}));

import { DoubleRatchet, generate_keypair } from "./double_ratchet";
import { merge_ratchet_states } from "./ratchet_state_merge";
import {
  record_bound_opening,
  settle_answered_floor,
} from "./weak_bootstrap_floor";

const PEER = "peer@astermail.org";
const PEER_KEY = "peer-identity";

let session_count = 0;

async function empty_pool_session() {
  session_count += 1;

  const conversation_id = `conv_weak_${session_count}`;
  const shared_secret = crypto.getRandomValues(new Uint8Array(32));
  const signed_prekey = await generate_keypair();
  const sender = await DoubleRatchet.init_sender(
    shared_secret,
    signed_prekey.public_key,
    conversation_id,
  );
  const receiver = await DoubleRatchet.init_receiver(
    shared_secret,
    signed_prekey,
    conversation_id,
    PEER_KEY,
  );

  receiver.mark_weak_bootstrap();

  const first = await sender.encrypt("first");

  expect(await receiver.decrypt(first)).toBe("first");

  return {
    sender,
    receiver,
    first,
    shared_secret,
    signed_prekey,
    conversation_id,
  };
}

beforeEach(() => {
  h.store.clear();
  h.noted = [];
  h.note_outcome = "recorded";
});

describe("a session opened without a one-time prekey", () => {
  it("stays unconfirmed until the peer answers our ratchet key", async () => {
    const { sender, receiver } = await empty_pool_session();

    expect(await receiver.decrypt(await sender.encrypt("second"))).toBe(
      "second",
    );
    expect(receiver.is_weak_bootstrap()).toBe(true);

    expect(await sender.decrypt(await receiver.encrypt("reply"))).toBe("reply");
    expect(receiver.is_weak_bootstrap()).toBe(true);

    expect(await receiver.decrypt(await sender.encrypt("answer"))).toBe(
      "answer",
    );
    expect(receiver.is_weak_bootstrap()).toBe(false);

    const saved = await receiver.serialize();

    expect(DoubleRatchet.deserialize(saved).is_weak_bootstrap()).toBe(false);
    expect(merge_ratchet_states(saved, saved).state.peer_answered).toBe(true);
  });

  it("keeps a replayed first message unconfirmed", async () => {
    const {
      sender,
      receiver,
      first,
      shared_secret,
      signed_prekey,
      conversation_id,
    } = await empty_pool_session();
    const replayed = await DoubleRatchet.init_receiver(
      shared_secret,
      signed_prekey,
      conversation_id,
      PEER_KEY,
    );

    replayed.mark_weak_bootstrap();

    expect(await replayed.decrypt(first)).toBe("first");
    expect(replayed.is_weak_bootstrap()).toBe(true);

    await expect(receiver.decrypt(first)).rejects.toThrow();
    expect(receiver.is_weak_bootstrap()).toBe(true);

    expect(await sender.decrypt(await receiver.encrypt("reply"))).toBe("reply");
    await expect(receiver.decrypt(first)).rejects.toThrow();
    expect(receiver.is_weak_bootstrap()).toBe(true);
  });
});

describe("the account bound floor for a weak start", () => {
  it("waits for the answer and then records the floor from the opening", async () => {
    const { sender, receiver } = await empty_pool_session();

    expect(
      await record_bound_opening(
        true,
        PEER,
        "me@astermail.org",
        PEER_KEY,
        1000,
      ),
    ).toBe(true);
    expect(h.noted).toEqual([]);

    await receiver.decrypt(await sender.encrypt("second"));
    await settle_answered_floor(PEER, receiver);
    expect(h.noted).toEqual([]);

    await sender.decrypt(await receiver.encrypt("reply"));
    await receiver.decrypt(await sender.encrypt("answer"));
    await settle_answered_floor(` ${PEER.toUpperCase()}`, receiver);

    expect(h.noted).toEqual([[PEER, "me@astermail.org", PEER_KEY, 1000]]);
    expect(h.store.size).toBe(0);
  });

  it("never records a deferred floor for a different identity", async () => {
    const { sender, receiver } = await empty_pool_session();

    await record_bound_opening(
      true,
      PEER,
      "me@astermail.org",
      "other-key",
      1000,
    );
    await sender.decrypt(await receiver.encrypt("reply"));
    await receiver.decrypt(await sender.encrypt("answer"));
    await settle_answered_floor(PEER, receiver);

    expect(h.noted).toEqual([]);
    expect(h.store.size).toBe(1);
  });

  it("keeps the deferred floor when recording fails and settles it on a later message", async () => {
    for (const outcome of ["retry", "throws"] as const) {
      h.store.clear();
      h.noted = [];

      const { sender, receiver } = await empty_pool_session();

      await record_bound_opening(
        true,
        PEER,
        "me@astermail.org",
        PEER_KEY,
        1000,
      );
      await sender.decrypt(await receiver.encrypt("reply"));

      h.note_outcome = outcome;
      await receiver.decrypt(await sender.encrypt("answer"));
      await settle_answered_floor(PEER, receiver);
      expect(h.store.size).toBe(1);

      h.note_outcome = "recorded";
      await receiver.decrypt(await sender.encrypt("later"));
      await settle_answered_floor(PEER, receiver);

      expect(h.noted.at(-1)).toEqual([
        PEER,
        "me@astermail.org",
        PEER_KEY,
        1000,
      ]);
      expect(h.store.size).toBe(0);
    }
  });

  it("drops a deferred floor the pin already covers or will never accept", async () => {
    for (const outcome of ["covered", "refused"] as const) {
      h.store.clear();
      h.note_outcome = outcome;

      const { sender, receiver } = await empty_pool_session();

      await record_bound_opening(
        true,
        PEER,
        "me@astermail.org",
        PEER_KEY,
        1000,
      );
      await sender.decrypt(await receiver.encrypt("reply"));
      await receiver.decrypt(await sender.encrypt("answer"));
      await settle_answered_floor(PEER, receiver);

      expect(h.store.size).toBe(0);

      const attempts = h.noted.length;

      await receiver.decrypt(await sender.encrypt("later"));
      await settle_answered_floor(PEER, receiver);
      expect(h.noted).toHaveLength(attempts);
    }
  });

  it("stops retrying a deferred floor after five failed attempts", async () => {
    const { sender, receiver } = await empty_pool_session();

    await record_bound_opening(true, PEER, "me@astermail.org", PEER_KEY, 1000);
    await sender.decrypt(await receiver.encrypt("reply"));

    h.note_outcome = "retry";

    for (let i = 0; i < 7; i += 1) {
      await receiver.decrypt(await sender.encrypt(`message ${i}`));
      await settle_answered_floor(PEER, receiver);
    }

    expect(h.noted).toHaveLength(5);
    expect(h.store.size).toBe(0);
  });

  it("settles the floor when the answer opens on an archived copy of the session", async () => {
    const { sender, receiver } = await empty_pool_session();

    await record_bound_opening(true, PEER, "me@astermail.org", PEER_KEY, 1000);
    await sender.decrypt(await receiver.encrypt("reply"));

    const archived = DoubleRatchet.deserialize(await receiver.serialize());

    expect(await archived.decrypt(await sender.encrypt("answer"))).toBe(
      "answer",
    );
    await settle_answered_floor(PEER, archived);

    expect(h.noted).toEqual([[PEER, "me@astermail.org", PEER_KEY, 1000]]);
    expect(h.store.size).toBe(0);
  });

  it("leaves a deferred floor alone for a session that never started weak", async () => {
    await record_bound_opening(true, PEER, "me@astermail.org", PEER_KEY, 1000);

    const shared_secret = crypto.getRandomValues(new Uint8Array(32));
    const signed_prekey = await generate_keypair();
    const sender = await DoubleRatchet.init_sender(
      shared_secret,
      signed_prekey.public_key,
      "conv_strong",
    );
    const receiver = await DoubleRatchet.init_receiver(
      shared_secret,
      signed_prekey,
      "conv_strong",
      PEER_KEY,
    );

    await receiver.decrypt(await sender.encrypt("first"));
    await settle_answered_floor(PEER, receiver);

    expect(h.noted).toEqual([]);
    expect(h.store.size).toBe(1);
  });

  it("records the floor at once for a start with a one-time prekey", async () => {
    await record_bound_opening(false, PEER, "me@astermail.org", PEER_KEY, 1000);

    expect(h.noted).toEqual([[PEER, "me@astermail.org", PEER_KEY, 1000]]);
    expect(h.store.size).toBe(0);
  });
});
