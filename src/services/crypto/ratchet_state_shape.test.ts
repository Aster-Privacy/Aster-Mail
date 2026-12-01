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

import { array_to_base64 } from "./base64";
import {
  DoubleRatchet,
  generate_keypair,
  type EncryptedMessage,
  type RatchetState,
} from "./double_ratchet";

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

describe("sender session binding", () => {
  it("binds the session that starts the conversation", async () => {
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));
    const reply = await bob.encrypt("two");

    expect(state_of(alice).header_bound).toBe(true);
    await expect(alice.decrypt(unbound(reply))).rejects.toThrow(
      /unbound header/,
    );
    expect(await alice.decrypt(reply)).toBe("two");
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
});
