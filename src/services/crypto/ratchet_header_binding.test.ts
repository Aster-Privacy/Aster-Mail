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

import {
  DoubleRatchet,
  generate_keypair,
  type EncryptedMessage,
  type RatchetState,
} from "./double_ratchet";
import { handshake_writes_bound_headers } from "./ratchet_header_binding";
import { X3DH_VERSION_TRANSCRIPT_BOUND } from "./x3dh";

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(),
  encrypted_set: vi.fn(),
  encrypted_delete: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
}));

const SHARED_SECRET = new Uint8Array(32).fill(7);

async function make_pair(session_binding?: Uint8Array) {
  const bob_keypair = await generate_keypair();
  const bob = await DoubleRatchet.init_receiver(
    SHARED_SECRET,
    bob_keypair,
    "conv-1",
    undefined,
    session_binding,
  );
  const alice = await DoubleRatchet.init_sender(
    SHARED_SECRET,
    bob_keypair.public_key,
    "conv-1",
    undefined,
    session_binding,
  );

  return { alice, bob };
}

function state_of(ratchet: DoubleRatchet): RatchetState {
  return (ratchet as unknown as { state: RatchetState }).state;
}

function unbound(message: EncryptedMessage): EncryptedMessage {
  return { ...message, header: { ...message.header, v: 1 } };
}

describe("handshake versions that always write bound headers", () => {
  it("starts at the transcript bound handshake", () => {
    expect(handshake_writes_bound_headers(X3DH_VERSION_TRANSCRIPT_BOUND)).toBe(
      true,
    );
    expect(handshake_writes_bound_headers(5)).toBe(true);
    expect(handshake_writes_bound_headers(1)).toBe(false);
    expect(handshake_writes_bound_headers(undefined)).toBe(false);
    expect(handshake_writes_bound_headers("2")).toBe(false);
    expect(handshake_writes_bound_headers(2.5)).toBe(false);
    expect(handshake_writes_bound_headers(Number.NaN)).toBe(false);
  });
});

describe("ratchet header binding at session start", () => {
  it("pins a session that carries a session binding", async () => {
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(3));

    expect(state_of(bob).header_bound).toBe(true);
    expect(state_of(alice).header_bound).toBe(true);

    const first = await alice.encrypt("one");

    await expect(bob.decrypt(unbound(first))).rejects.toThrow(/unbound header/);
    expect(await bob.decrypt(first)).toBe("one");
  });

  it("pins a receiver opened from a bound handshake before its first message", async () => {
    const { alice, bob } = await make_pair();

    bob.note_handshake_version(X3DH_VERSION_TRANSCRIPT_BOUND);

    const first = await alice.encrypt("one");
    const before = JSON.stringify(state_of(bob));

    await expect(bob.decrypt(unbound(first))).rejects.toThrow(/unbound header/);
    expect(JSON.stringify(state_of(bob))).toBe(before);
    expect(await bob.decrypt(first)).toBe("one");
  });

  it("pins a sender whose bootstrap used a bound handshake", async () => {
    const { alice } = await make_pair();

    alice.set_bootstrap({ ephemeral_key: "eph", x3dh_version: 4 });

    expect(state_of(alice).header_bound).toBe(true);
  });

  it("leaves sessions from the first handshake unpinned", async () => {
    const { alice, bob } = await make_pair();

    alice.set_bootstrap({ ephemeral_key: "eph" });
    bob.note_handshake_version(undefined);
    bob.note_handshake_version(1);

    expect(state_of(alice).header_bound).toBeUndefined();
    expect(state_of(bob).header_bound).toBeUndefined();
    expect(await bob.decrypt(await alice.encrypt("one"))).toBe("one");
  });

  it("keeps the pin set at session start through serialization", async () => {
    const { alice, bob } = await make_pair();

    bob.note_handshake_version(2);

    const restored = DoubleRatchet.deserialize(await bob.serialize());

    await expect(
      restored.decrypt(unbound(await alice.encrypt("one"))),
    ).rejects.toThrow(/unbound header/);
  });
});
