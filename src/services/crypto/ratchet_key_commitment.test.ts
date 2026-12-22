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
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  DoubleRatchet,
  generate_keypair,
  type EncryptedMessage,
  type RatchetState,
} from "./double_ratchet";
import {
  KeyCommitmentMismatchError,
  assert_key_commitment,
  decode_key_commitment,
  derive_key_commitment,
} from "./ratchet_key_commitment";
import { merge_ratchet_states } from "./ratchet_state_merge";
import { is_valid_serialized_state } from "./ratchet_state_shape";

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(),
  encrypted_set: vi.fn(),
  encrypted_delete: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
}));

async function make_pair(binding?: Uint8Array): Promise<{
  alice: DoubleRatchet;
  bob: DoubleRatchet;
}> {
  const shared_secret = new Uint8Array(32).fill(7);
  const bob_keypair = await generate_keypair();
  const bob = await DoubleRatchet.init_receiver(
    shared_secret,
    bob_keypair,
    "conv-kc",
    undefined,
    binding,
  );
  const alice = await DoubleRatchet.init_sender(
    shared_secret,
    bob_keypair.public_key,
    "conv-kc",
    undefined,
    binding,
  );

  return { alice, bob };
}

function state_of(ratchet: DoubleRatchet): RatchetState {
  return (ratchet as unknown as { state: RatchetState }).state;
}

function send_commitments(): void {
  vi.stubEnv("VITE_SEND_RATCHET_KEY_COMMITMENT", "1");
}

function flipped_commitment(kc: string): string {
  const bytes = decode_key_commitment(kc);

  bytes[0] ^= 1;

  return btoa(String.fromCharCode(...bytes));
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("ratchet key commitment primitives", () => {
  it("matches the shared cross-platform vectors", async () => {
    const counting = Uint8Array.from({ length: 32 }, (_, index) => index);

    expect(await derive_key_commitment(new Uint8Array(32).fill(7))).toBe(
      "1YNAa3Cn0FMUi5u9T4m8gmB2rBSvt+jp8kU4JkBUKOc=",
    );
    expect(await derive_key_commitment(counting)).toBe(
      "yv7P84ilX9WUWG2QgI17g8spLsfa3VCivc6umQ+yFYw=",
    );
  });

  it("derives a stable 32-byte commitment per key", async () => {
    const key = new Uint8Array(32).fill(3);
    const kc = await derive_key_commitment(key);

    expect(decode_key_commitment(kc)).toHaveLength(32);
    expect(await derive_key_commitment(key)).toBe(kc);
    expect(await derive_key_commitment(new Uint8Array(32).fill(4))).not.toBe(
      kc,
    );
    await expect(assert_key_commitment(key, kc)).resolves.toBeUndefined();
  });

  it("rejects a commitment made for another key", async () => {
    const kc = await derive_key_commitment(new Uint8Array(32).fill(3));

    await expect(
      assert_key_commitment(new Uint8Array(32).fill(4), kc),
    ).rejects.toBeInstanceOf(KeyCommitmentMismatchError);
  });

  it("rejects malformed commitments", async () => {
    const key = new Uint8Array(32).fill(3);
    const bad: unknown[] = [
      42,
      {},
      "",
      "not base64!",
      btoa("short"),
      "A".repeat(200),
      btoa(String.fromCharCode(...new Uint8Array(33))),
    ];

    for (const value of bad) {
      await expect(assert_key_commitment(key, value)).rejects.toBeInstanceOf(
        KeyCommitmentMismatchError,
      );
    }
  });
});

describe("committed ratchet messages", () => {
  it("sends a commitment by default", async () => {
    const { alice, bob } = await make_pair();
    const message = await alice.encrypt("plain");

    expect(typeof message.kc).toBe("string");
    expect(await bob.decrypt(message)).toBe("plain");
    expect(state_of(bob).key_committed).toBe(true);
  });

  it("keeps sending commitments despite a disabled legacy switch", async () => {
    vi.stubEnv("VITE_SEND_RATCHET_KEY_COMMITMENT", "false");
    const { alice, bob } = await make_pair();
    const message = await alice.encrypt("plain");

    expect(typeof message.kc).toBe("string");
    expect(await bob.decrypt(message)).toBe("plain");
    expect(state_of(bob).key_committed).toBe(true);
  });

  it("round-trips a committed message and pins the session", async () => {
    send_commitments();
    const { alice, bob } = await make_pair();
    const message = await alice.encrypt("committed");

    expect(typeof message.kc).toBe("string");
    expect(await bob.decrypt(message)).toBe("committed");
    expect(state_of(bob).key_committed).toBe(true);
  });

  it("refuses a wrong commitment and keeps the receiver state", async () => {
    send_commitments();
    const { alice, bob } = await make_pair();
    const message = await alice.encrypt("committed");
    const before = JSON.stringify(state_of(bob));
    const tampered: EncryptedMessage = {
      ...message,
      kc: flipped_commitment(message.kc!),
    };

    await expect(bob.decrypt(tampered)).rejects.toBeInstanceOf(
      KeyCommitmentMismatchError,
    );
    expect(JSON.stringify(state_of(bob))).toBe(before);
    expect(await bob.decrypt(message)).toBe("committed");
  });

  it("remembers a wrong commitment without redoing the key work", async () => {
    const { alice, bob } = await make_pair();
    await alice.encrypt("skipped");
    const message = await alice.encrypt("committed");
    const tampered: EncryptedMessage = {
      ...message,
      kc: flipped_commitment(message.kc!),
    };
    const spy = vi.spyOn(crypto.subtle, "importKey");

    await expect(bob.decrypt(tampered)).rejects.toBeInstanceOf(
      KeyCommitmentMismatchError,
    );
    const first_attempt = spy.mock.calls.length;

    await expect(bob.decrypt(tampered)).rejects.toBeInstanceOf(
      KeyCommitmentMismatchError,
    );

    expect(first_attempt).toBeGreaterThan(0);
    expect(spy.mock.calls.length).toBe(first_attempt);
    spy.mockRestore();
    expect(await bob.decrypt(message)).toBe("committed");
  });

  it("checks the commitment on skipped message keys", async () => {
    send_commitments();
    const { alice, bob } = await make_pair();
    const first = await alice.encrypt("first");
    const second = await alice.encrypt("second");

    expect(await bob.decrypt(second)).toBe("second");
    await expect(
      bob.decrypt({ ...first, kc: flipped_commitment(first.kc!) }),
    ).rejects.toThrow();
    expect(await bob.decrypt(first)).toBe("first");
  });

  it("opens uncommitted messages on a committed session by default", async () => {
    send_commitments();
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));
    const uncommitted = { ...(await alice.encrypt("two")), kc: undefined };

    expect(await bob.decrypt(uncommitted)).toBe("two");
  });

  it("opens a bound conversation whose sender never commits", async () => {
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(1));

    for (const text of ["first", "second", "third"]) {
      const message = await alice.encrypt(text);

      expect(message.header.v).toBe(3);
      expect(await bob.decrypt({ ...message, kc: undefined })).toBe(text);
    }
  });

  it("still refuses a wrong commitment when commitments are optional", async () => {
    send_commitments();
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(1));
    const message = await alice.encrypt("first");
    const altered = { ...message, kc: flipped_commitment(message.kc!) };

    await expect(bob.decrypt(altered)).rejects.toBeInstanceOf(
      KeyCommitmentMismatchError,
    );
    expect(await bob.decrypt(message)).toBe("first");
  });

  it("refuses uncommitted messages on a committed session when required", async () => {
    send_commitments();
    vi.stubEnv("VITE_REQUIRE_RATCHET_KEY_COMMITMENT", "1");
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));
    const uncommitted = { ...(await alice.encrypt("two")), kc: undefined };

    await expect(bob.decrypt(uncommitted)).rejects.toThrow(
      "Refusing an uncommitted message on a committed session",
    );
  });

  it("requires commitments on the first modern message and direct key opens", async () => {
    vi.stubEnv("VITE_REQUIRE_RATCHET_KEY_COMMITMENT", "1");
    send_commitments();
    const { alice, bob } = await make_pair(new Uint8Array(32).fill(1));

    const message = await alice.encrypt("first");
    const missing = { ...message, kc: undefined };

    await expect(bob.decrypt(missing)).rejects.toThrow(/uncommitted/);
    await expect(
      DoubleRatchet.decrypt_with_message_key(missing, new Uint8Array(32)),
    ).rejects.toThrow(/uncommitted/);
    expect(await bob.decrypt(message)).toBe("first");
  });

  it("keeps the pin through serialization, validation, and merge", async () => {
    send_commitments();
    const { alice, bob } = await make_pair();

    await bob.decrypt(await alice.encrypt("one"));
    const committed = await bob.serialize();
    const fresh = { ...committed, state: { ...committed.state } };

    delete fresh.state.key_committed;

    expect(is_valid_serialized_state(committed)).toBe(true);
    expect(
      is_valid_serialized_state({
        ...committed,
        state: { ...committed.state, key_committed: "yes" },
      }),
    ).toBe(false);
    expect(merge_ratchet_states(fresh, committed).state.key_committed).toBe(
      true,
    );
    expect(merge_ratchet_states(committed, fresh).state.key_committed).toBe(
      true,
    );
  });
});
