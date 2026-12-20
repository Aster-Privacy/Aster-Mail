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
import { afterEach, describe, it, expect, vi } from "vitest";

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

function without_additional_data(): void {
  const encrypt = crypto.subtle.encrypt.bind(crypto.subtle);

  vi.spyOn(crypto.subtle, "encrypt").mockImplementation((params, key, data) => {
    const { name, iv } = params as AesGcmParams;

    return encrypt({ name, iv }, key, data);
  });
}

afterEach(() => {
  vi.restoreAllMocks();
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

  it("refuses unbound ciphertext in a session with a session binding", async () => {
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(3));

    without_additional_data();
    const first = await alice.encrypt("one");

    vi.restoreAllMocks();

    await expect(bob.decrypt(first)).rejects.toThrow();
  });

  it("keeps the pin from a session binding through serialization", async () => {
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(3));

    const restored = DoubleRatchet.deserialize(await bob.serialize());

    expect(state_of(restored).header_bound).toBe(true);
    expect(await restored.decrypt(await alice.encrypt("one"))).toBe("one");
  });

  for (const x3dh_version of [2, 3]) {
    it(`leaves a v${x3dh_version} handshake session without a binding unpinned`, async () => {
      const { alice, bob } = await make_pair();

      alice.set_bootstrap({ ephemeral_key: "eph", x3dh_version });

      expect(state_of(alice).header_bound).toBeUndefined();
      expect(state_of(bob).header_bound).toBeUndefined();
    });

    it(`refuses unbound ciphertext under a v2 header in a v${x3dh_version} session without a binding`, async () => {
      const { alice, bob } = await make_pair();

      alice.set_bootstrap({ ephemeral_key: "eph", x3dh_version });
      without_additional_data();
      const first = await alice.encrypt("one");

      vi.restoreAllMocks();

      expect(first.header.v).toBe(2);
      await expect(bob.decrypt(first)).rejects.toThrow();
      expect(state_of(bob).header_bound).toBeUndefined();
      await expect(bob.decrypt(unbound(first))).rejects.toThrow();
      expect(state_of(bob).header_bound).toBeUndefined();
    });
  }

  it("pins a session without a binding after its first bound message", async () => {
    const { alice, bob } = await make_pair();

    expect(await bob.decrypt(await alice.encrypt("one"))).toBe("one");
    expect(state_of(bob).header_bound).toBe(true);
  });
});
