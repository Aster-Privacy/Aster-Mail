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

const h = vi.hoisted(() => ({
  pin: null as
    | { fingerprint: string; conflict: boolean; late?: true }
    | "unreadable"
    | null,
  bound: true,
  bound_calls: [] as Array<[string, string]>,
  remembered: [] as string[],
  identity_pin: null as
    | {
        fingerprint: string;
        rotated: boolean;
      }
    | "unreadable"
    | null,
  confirmed: [] as string[],
  store: new Map<string, unknown>(),
}));

vi.mock("./ratchet_identity_pin", () => ({
  capped_keys: (keys: string[]) => keys,
  load_first_contact: async () => ({ state: "absent" }),
  lookup_owner_key_pin: async () => h.pin,
  read_sender_history: async () => ({ state: "found", value: h.remembered }),
  lookup_identity_pin_record: async () => h.identity_pin,
  first_contact_standing: async (_pin_id: string, identity_key: string) =>
    h.confirmed.includes(identity_key) ? "confirmed" : "absent",
}));

vi.mock("./contact_entries", () => ({
  open_contact: async () => ({}),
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
  with_contact_lock: async (_slot: unknown, task: () => Promise<unknown>) =>
    task(),
}));

vi.mock("./key_manager_core", () => ({
  base64_to_array: (value: string) => new TextEncoder().encode(value),
  compute_hash: async (bytes: Uint8Array) =>
    `fp:${new TextDecoder().decode(bytes)}`,
}));

vi.mock("./ratchet_encrypt", () => ({
  is_identity_bound_by_current_bundle: async (
    peer: string,
    identity_key: string,
  ) => {
    h.bound_calls.push([peer, identity_key]);

    return h.bound;
  },
}));

import {
  is_owner_pin_satisfied,
  owner_pin_admits,
  owner_pin_keeps,
} from "./owner_pin_gate";
import { note_hand_verified_pin_in_lock } from "./sender_history_source";
import type { ContactSlot } from "./contact_entries";

function reset(): void {
  h.pin = null;
  h.bound = true;
  h.bound_calls = [];
  h.remembered = [];
  h.identity_pin = null;
  h.confirmed = [];
  h.store.clear();
}

describe("is_owner_pin_satisfied", () => {
  beforeEach(reset);

  it("accepts any key when no owner key is pinned", async () => {
    h.bound = false;

    expect(await is_owner_pin_satisfied("Peer@Example.com", "ik")).toBe(true);
    expect(h.bound_calls).toEqual([]);
  });

  it("accepts a key the pinned owner key signs in the current bundle", async () => {
    h.pin = { fingerprint: "AAAA", conflict: false };

    expect(await is_owner_pin_satisfied("peer@example.com", "ik")).toBe(true);
    expect(h.bound_calls).toEqual([["peer@example.com", "ik"]]);
  });

  it("refuses a key the pinned owner key does not sign", async () => {
    h.pin = { fingerprint: "AAAA", conflict: false };
    h.bound = false;

    expect(await is_owner_pin_satisfied("peer@example.com", "foreign")).toBe(
      false,
    );
  });

  it("refuses when the pin is unreadable, in conflict, or the key is missing", async () => {
    h.pin = "unreadable";
    expect(await is_owner_pin_satisfied("peer@example.com", "ik")).toBe(false);

    h.pin = { fingerprint: "AAAA", conflict: true };
    expect(await is_owner_pin_satisfied("peer@example.com", "ik")).toBe(false);

    h.pin = { fingerprint: "AAAA", conflict: false };
    expect(await is_owner_pin_satisfied("peer@example.com", null)).toBe(false);
    expect(h.bound_calls).toEqual([]);
  });
});

describe.each([
  ["absent", null],
  ["late", { fingerprint: "AAAA", conflict: false, late: true as const }],
])("with a saved identity and an owner pin that is %s", (_name, pin) => {
  const peer = { address: "peer@example.com", slot: {} as ContactSlot };

  async function expect_both(
    identity_key: string,
    expected: boolean,
  ): Promise<void> {
    expect(await is_owner_pin_satisfied(peer.address, identity_key)).toBe(
      expected,
    );
    expect(await owner_pin_admits(peer, identity_key, "current")).toBe(
      expected,
    );
  }

  beforeEach(() => {
    reset();
    h.pin = pin;
    h.identity_pin = { fingerprint: "fp:ik", rotated: false };
  });

  it("admits the saved identity", async () => {
    await expect_both("ik", true);
  });

  it("admits an earlier identity this device already admitted", async () => {
    h.remembered = ["old-ik"];
    h.store.set("ratchet_sender_identity_source_", {
      "fp:old-ik": "owner_pin",
    });

    await expect_both("old-ik", true);
  });

  it("admits an identity the user confirmed by hand", async () => {
    h.remembered = ["old-ik"];
    h.confirmed = ["old-ik"];

    await expect_both("old-ik", true);
  });

  it("refuses an identity only the directory lists", async () => {
    await expect_both("listed-ik", false);

    h.remembered = ["listed-ik"];

    await expect_both("listed-ik", false);
  });

  it("refuses any identity while the saved one cannot be read", async () => {
    h.identity_pin = "unreadable";

    await expect_both("ik", false);
  });
});

describe("owner_pin_keeps", () => {
  const peer = { address: "peer@example.com", slot: {} as ContactSlot };

  beforeEach(() => {
    reset();
    h.pin = { fingerprint: "AAAA", conflict: false };
    h.identity_pin = { fingerprint: "fp:ik", rotated: false };
    h.remembered = ["ik", "old-ik"];
  });

  it("keeps the saved identity without a lookup", async () => {
    expect(await owner_pin_keeps(peer, "ik")).toBe(true);
    expect(h.bound_calls).toEqual([]);
  });

  it("does not keep a remembered key nothing on this device vouches for", async () => {
    expect(await owner_pin_keeps(peer, "old-ik")).toBe(false);
  });

  it("keeps nothing while the owner pin is unreadable or in conflict", async () => {
    h.pin = "unreadable";
    expect(await owner_pin_keeps(peer, "ik")).toBe(false);

    h.pin = { fingerprint: "AAAA", conflict: true };
    expect(await owner_pin_keeps(peer, "ik")).toBe(false);
  });
});

describe("owner_pin_admits", () => {
  const peer = {
    address: "peer@example.com",
    slot: {} as ContactSlot,
  };

  beforeEach(() => {
    reset();
    h.pin = { fingerprint: "AAAA", conflict: false };
    h.bound = false;
    h.remembered = ["old-ik"];
  });

  async function record_while_bound(identity_key: string): Promise<void> {
    h.bound = true;
    expect(await owner_pin_admits(peer, identity_key, "current")).toBe(true);
    h.bound = false;
  }

  it("admits any key when no owner key is pinned", async () => {
    h.pin = null;
    h.remembered = [];

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);
    expect(await owner_pin_admits(peer, "ik", "current")).toBe(true);
  });

  it("admits a rotated key in its window that was recorded under the owner pin", async () => {
    await record_while_bound("old-ik");

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);
  });

  it("refuses an untagged remembered key the owner pin never bound", async () => {
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);
  });

  it("admits an untagged remembered key that is still the pinned identity", async () => {
    h.identity_pin = { fingerprint: "fp:old-ik", rotated: false };

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);

    h.identity_pin = { fingerprint: "fp:old-ik", rotated: true };

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);
  });

  it("keeps a key the user confirmed by hand", async () => {
    h.confirmed = ["old-ik"];

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);
  });

  it("keeps a key verified by safety number after the pin moves on", async () => {
    h.identity_pin = { fingerprint: "fp:old-ik", rotated: false };
    await note_hand_verified_pin_in_lock(peer.address, peer.slot, "fp:old-ik");
    h.identity_pin = { fingerprint: "fp:new-ik", rotated: false };

    expect(h.store.get("ratchet_sender_identity_source_")).toEqual({
      "fp:old-ik": "verified",
    });
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);
  });

  it("never downgrades a hand verified key to an owner pin tag", async () => {
    h.identity_pin = { fingerprint: "fp:old-ik", rotated: false };
    await note_hand_verified_pin_in_lock(peer.address, peer.slot, "fp:old-ik");
    await record_while_bound("old-ik");

    expect(h.store.get("ratchet_sender_identity_source_")).toEqual({
      "fp:old-ik": "verified",
    });
  });

  it("does not admit a tagged key this device no longer remembers", async () => {
    await record_while_bound("old-ik");
    h.remembered = [];

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);
  });

  it("refuses a rotated key this device never verified", async () => {
    await record_while_bound("other-ik");
    h.remembered = [];

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);
  });

  it("keeps the current key bound to the owner signature", async () => {
    expect(await owner_pin_admits(peer, "old-ik", "current")).toBe(false);
    expect(
      await owner_pin_admits({ ...peer, slot: null }, "old-ik", "in_window"),
    ).toBe(false);
  });

  it("refuses a remembered key when the pin is unreadable or in conflict", async () => {
    await record_while_bound("old-ik");
    h.pin = "unreadable";
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);

    h.pin = { fingerprint: "AAAA", conflict: true };
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);
  });
});
