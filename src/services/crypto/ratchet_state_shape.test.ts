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
import { describe, it, expect, vi } from "vitest";

import { array_to_base64, canonical_base64_to_array } from "./base64";
import {
  DoubleRatchet,
  generate_keypair,
  type EncryptedMessage,
  type RatchetState,
  type SerializedState,
} from "./double_ratchet";
import {
  is_header_counter,
  is_valid_serialized_state,
} from "./ratchet_state_shape";

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(),
  encrypted_set: vi.fn(),
  encrypted_delete: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
}));

async function make_pair(): Promise<{
  alice: DoubleRatchet;
  bob: DoubleRatchet;
}> {
  const shared_secret = new Uint8Array(32).fill(7);
  const bob_keypair = await generate_keypair();
  const bob = await DoubleRatchet.init_receiver(
    shared_secret,
    bob_keypair,
    "conv-1",
  );
  const alice = await DoubleRatchet.init_sender(
    shared_secret,
    bob_keypair.public_key,
    "conv-1",
  );

  return { alice, bob };
}

function state_of(ratchet: DoubleRatchet): RatchetState {
  return (ratchet as unknown as { state: RatchetState }).state;
}

function unbound(message: EncryptedMessage): EncryptedMessage {
  return { ...message, header: { ...message.header, v: 1 } };
}

async function sealed_without_header(
  ratchet: DoubleRatchet,
  text: string,
): Promise<EncryptedMessage> {
  const encrypt = crypto.subtle.encrypt.bind(crypto.subtle);
  const spy = vi
    .spyOn(crypto.subtle, "encrypt")
    .mockImplementation(async (algorithm, key, data) => {
      const without_header = { ...(algorithm as AesGcmParams) };

      delete without_header.additionalData;

      return encrypt(without_header, key, data);
    });

  try {
    return await ratchet.encrypt(text);
  } finally {
    spy.mockRestore();
  }
}

describe("ratchet state shape", () => {
  it("accepts a real session", async () => {
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));
    const snapshot = await bob.serialize();

    expect(() => DoubleRatchet.deserialize(snapshot)).not.toThrow();
  });

  it.each([
    [
      "root_key",
      (s: RatchetState) => (s.root_key = array_to_base64(new Uint8Array(31))),
    ],
    [
      "chain_key_send",
      (s: RatchetState) =>
        (s.chain_key_send = array_to_base64(new Uint8Array(16))),
    ],
    [
      "dh_remote_public",
      (s: RatchetState) =>
        (s.dh_remote_public = array_to_base64(new Uint8Array(33))),
    ],
    [
      "dh_keypair.public_key",
      (s: RatchetState) => (s.dh_keypair.public_key = "not base64!"),
    ],
  ])("rejects a stored state with a bad %s length", async (_, corrupt) => {
    const { alice } = await make_pair();
    const serialized = await alice.serialize();

    corrupt(serialized.state);

    expect(() => DoubleRatchet.deserialize(serialized)).toThrow();
  });
});

describe("ratchet states with and without reached positions", () => {
  function earlier_skipped_key(value: Record<string, unknown>): boolean {
    const is_sized = (key: unknown, length: number): boolean =>
      typeof key === "string" &&
      canonical_base64_to_array(key)?.length === length;

    return (
      is_sized(value.dh_public, 65) &&
      is_header_counter(value.message_number) &&
      is_sized(value.message_key, 32) &&
      typeof value.timestamp === "number" &&
      Number.isFinite(value.timestamp)
    );
  }

  function read_with_earlier_rules(
    stored: SerializedState,
  ): SerializedState | null {
    const { state, conversation_id } = stored;
    const keys = state.skipped_message_keys;
    const rest = { ...stored, state: { ...state, skipped_message_keys: [] } };

    return is_valid_serialized_state(rest) &&
      keys.length <= 2000 &&
      keys.every((key) => earlier_skipped_key({ ...key }))
      ? { state, conversation_id }
      : null;
  }

  async function stored_out_of_order() {
    const { alice, bob } = await make_pair();
    const one = await alice.encrypt("one");
    const two = await alice.encrypt("two");

    await bob.decrypt(await alice.encrypt("three"));

    const stored: SerializedState = JSON.parse(
      JSON.stringify(await bob.serialize()),
    );

    expect(stored.reached_chains).toHaveLength(1);
    expect(stored.state.skipped_message_keys).toHaveLength(2);

    return { alice, one, two, stored };
  }

  it("keeps a session usable for a reader that does not know the new fields", async () => {
    const { alice, one, two, stored } = await stored_out_of_order();

    stored.state.skipped_message_keys[0].replayed = true;

    const kept = read_with_earlier_rules(stored);

    expect(kept).not.toBeNull();
    expect(kept).not.toHaveProperty("reached_chains");

    const reopened = DoubleRatchet.deserialize(kept!);

    expect(await reopened.decrypt(two)).toBe("two");
    expect(await reopened.decrypt(one)).toBe("one");
    expect(await reopened.decrypt(await alice.encrypt("four"))).toBe("four");

    stored.state.skipped_message_keys[0].message_key = "AA==";
    expect(read_with_earlier_rules(stored)).toBeNull();
  });

  it("accepts a state without the new fields", async () => {
    const { alice, one, two, stored } = await stored_out_of_order();

    delete stored.reached_chains;
    for (const key of stored.state.skipped_message_keys) delete key.replayed;

    expect(is_valid_serialized_state(stored)).toBe(true);

    const reopened = DoubleRatchet.deserialize(stored);

    expect((await reopened.serialize()).reached_chains).toBeUndefined();
    expect(await reopened.decrypt(one)).toBe("one");
    expect(await reopened.decrypt(await alice.encrypt("four"))).toBe("four");
    expect(await reopened.decrypt(two)).toBe("two");
  });
});

describe("sender session binding", () => {
  it("refuses a v1 reply on a session this side started", async () => {
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));
    const reply = unbound(await sealed_without_header(bob, "two"));

    expect(state_of(alice).header_bound).toBeUndefined();
    await expect(alice.decrypt(reply)).rejects.toThrow();
    expect(state_of(alice).header_bound).toBeUndefined();
  });

  it("refuses a bound reply sealed without its header and binds after a bound one", async () => {
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));

    const relabeled = await sealed_without_header(bob, "two");

    await expect(alice.decrypt(relabeled)).rejects.toThrow();
    await expect(alice.decrypt(unbound(relabeled))).rejects.toThrow();
    expect(state_of(alice).header_bound).toBeUndefined();
    expect(await alice.decrypt(await bob.encrypt("three"))).toBe("three");
    expect(state_of(alice).header_bound).toBe(true);
    await expect(
      alice.decrypt(unbound(await sealed_without_header(bob, "four"))),
    ).rejects.toThrow(/unbound header/);
  });
});

describe("repeated failed openings", () => {
  it("does not redo the key work for a message that already failed", async () => {
    const { alice, bob } = await make_pair();
    const message = await alice.encrypt("one");
    const forged = {
      ...message,
      header: { ...message.header, message_number: 900 },
    };
    const spy = vi.spyOn(crypto.subtle, "importKey");

    await expect(bob.decrypt(forged)).rejects.toThrow();
    const first_attempt = spy.mock.calls.length;

    await expect(bob.decrypt(forged)).rejects.toThrow();

    expect(first_attempt).toBeGreaterThan(500);
    expect(spy.mock.calls.length).toBe(first_attempt);
    expect(await bob.decrypt(message)).toBe("one");
    spy.mockRestore();
  });

  it("retries a message whose opening failed for a reason other than authentication", async () => {
    const { alice, bob } = await make_pair();
    const message = await alice.encrypt("one");
    const spy = vi
      .spyOn(crypto.subtle, "decrypt")
      .mockRejectedValueOnce(new TypeError("transient"));

    await expect(bob.decrypt(message)).rejects.toThrow(/transient/);
    expect(await bob.decrypt(message)).toBe("one");
    spy.mockRestore();
  });

  it("redoes the key work once a remembered failure has expired", async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000, toFake: ["Date"] });

    try {
      const { alice, bob } = await make_pair();
      const message = await alice.encrypt("one");
      const forged = {
        ...message,
        header: { ...message.header, message_number: 40 },
      };
      const spy = vi.spyOn(crypto.subtle, "importKey");

      await expect(bob.decrypt(forged)).rejects.toThrow();
      const first_attempt = spy.mock.calls.length;

      vi.setSystemTime(1_800_000_000_000 + 61_000);
      await expect(bob.decrypt(forged)).rejects.toThrow();

      expect(spy.mock.calls.length).toBeGreaterThan(first_attempt);
      spy.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });
});
