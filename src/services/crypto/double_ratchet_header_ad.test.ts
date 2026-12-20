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

import { array_to_base64, base64_to_array } from "./base64";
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

const SHARED_SECRET = new Uint8Array(32).fill(9);

async function make_pair(session_binding?: Uint8Array) {
  const bob_keypair = await generate_keypair();
  const bob = await DoubleRatchet.init_receiver(
    SHARED_SECRET,
    bob_keypair,
    "conv-header-ad",
    undefined,
    session_binding,
  );
  const alice = await DoubleRatchet.init_sender(
    SHARED_SECRET,
    bob_keypair.public_key,
    "conv-header-ad",
    undefined,
    session_binding,
  );

  return { alice, bob };
}

function state_of(ratchet: DoubleRatchet): RatchetState {
  return (ratchet as unknown as { state: RatchetState }).state;
}

function with_header(
  message: EncryptedMessage,
  changes: Partial<EncryptedMessage["header"]>,
): EncryptedMessage {
  return { ...message, header: { ...message.header, ...changes } };
}

async function legacy_message(
  alice: DoubleRatchet,
  plaintext: string,
): Promise<{ message: EncryptedMessage; message_key: Uint8Array }> {
  const { message, message_key } =
    await alice.encrypt_returning_message_key(plaintext);
  const key = await crypto.subtle.importKey(
    "raw",
    message_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: base64_to_array(message.nonce) },
    key,
    new TextEncoder().encode(plaintext),
  );
  const header = { ...message.header };

  delete header.v;

  return {
    message: {
      ...message,
      header,
      ciphertext: array_to_base64(new Uint8Array(sealed)),
    },
    message_key,
  };
}

describe("versioned ratchet headers are always authenticated", () => {
  it("refuses a sealed-without-header message relabeled as v2 on a new session", async () => {
    const { alice, bob } = await make_pair();
    const { message } = await legacy_message(alice, "relabeled");

    await expect(bob.decrypt(with_header(message, { v: 2 }))).rejects.toThrow();
    expect(state_of(bob).header_bound).toBeUndefined();
  });

  it("refuses a relabeled v2 message whose previous chain length was changed", async () => {
    const { alice, bob } = await make_pair();
    const { message } = await legacy_message(alice, "counter");

    await expect(
      bob.decrypt(with_header(message, { v: 2, previous_chain_length: 5 })),
    ).rejects.toThrow();
  });

  it("refuses a relabeled v2 message through a stored skipped key", async () => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_RATCHET_UNBOUND", "accept");
    const { alice, bob } = await make_pair();
    const { message } = await legacy_message(alice, "skipped");
    const later = await legacy_message(alice, "later");

    expect(await bob.decrypt(later.message)).toBe("later");
    expect(state_of(bob).header_bound).not.toBe(true);
    await expect(bob.decrypt(with_header(message, { v: 2 }))).rejects.toThrow();
    expect(await bob.decrypt(message)).toBe("skipped");
  });

  it("refuses a relabeled v2 message opened with a message key", async () => {
    const { alice } = await make_pair();
    const { message, message_key } = await legacy_message(alice, "lane");

    await expect(
      DoubleRatchet.decrypt_with_message_key(
        with_header(message, { v: 2 }),
        message_key,
      ),
    ).rejects.toThrow();
  });

  it("refuses an honest v2 message with a lowered version or a changed field", async () => {
    const { alice, bob } = await make_pair();
    const honest = await alice.encrypt("honest");
    const other = await generate_keypair();

    for (const changes of [
      { v: 1 },
      { v: undefined },
      { previous_chain_length: 3 },
      { dh_public: array_to_base64(other.public_key) },
    ]) {
      await expect(bob.decrypt(with_header(honest, changes))).rejects.toThrow();
    }
    expect(await bob.decrypt(honest)).toBe("honest");
  });

  it("refuses a v3 message lowered to v2", async () => {
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(4));
    const honest = await alice.encrypt("bound");

    expect(honest.header.v).toBe(3);
    await expect(bob.decrypt(with_header(honest, { v: 2 }))).rejects.toThrow();
    expect(await bob.decrypt(honest)).toBe("bound");
  });
});

describe("honest messages in every current format still open", () => {
  it("opens v2 messages from a session without a binding", async () => {
    const { alice, bob } = await make_pair();
    const first = await alice.encrypt("one");
    const second = await alice.encrypt("two");

    expect(first.header.v).toBe(2);
    expect(await bob.decrypt(second)).toBe("two");
    expect(await bob.decrypt(first)).toBe("one");
    expect(state_of(bob).header_bound).toBe(true);
  });

  it("opens v3 messages from a session with a binding", async () => {
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(4));
    const message = await alice.encrypt("three");

    expect(message.header.v).toBe(3);
    expect(await bob.decrypt(message)).toBe("three");
  });

  it("opens a v2 message with its message key", async () => {
    const { alice } = await make_pair();
    const { message, message_key } =
      await alice.encrypt_returning_message_key("keyed");

    await expect(
      DoubleRatchet.decrypt_with_message_key(message, message_key),
    ).resolves.toBe("keyed");
  });
});

describe("old stored mail and old sessions", () => {
  it("refuses an old unversioned message on a session that was never bound", async () => {
    const { alice, bob } = await make_pair();
    const { message } = await legacy_message(alice, "old mail");

    await expect(bob.decrypt(message)).rejects.toThrow();
    expect(state_of(bob).header_bound).not.toBe(true);
    expect(await bob.decrypt(await alice.encrypt("new mail"))).toBe("new mail");
    expect(state_of(bob).header_bound).toBe(true);
  });

  it("refuses an old unversioned message with its message key", async () => {
    const { alice } = await make_pair();
    const { message, message_key } = await legacy_message(alice, "old copy");

    await expect(
      DoubleRatchet.decrypt_with_message_key(message, message_key),
    ).rejects.toThrow();
  });

  it("opens only new mail on a restored session stored without the pin", async () => {
    const { alice, bob } = await make_pair();
    const serialized = JSON.parse(JSON.stringify(await bob.serialize()));

    delete serialized.state.header_bound;

    const restored = DoubleRatchet.deserialize(serialized);
    const { message } = await legacy_message(alice, "stored");

    await expect(restored.decrypt(message)).rejects.toThrow();
    expect(await restored.decrypt(await alice.encrypt("fresh"))).toBe("fresh");
    expect(state_of(restored).header_bound).toBe(true);
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
});
