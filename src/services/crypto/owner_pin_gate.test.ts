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
  pin: null as { fingerprint: string; conflict: boolean } | "unreadable" | null,
  bound: true,
  bound_calls: [] as Array<[string, string]>,
  remembered: [] as string[],
}));

vi.mock("./ratchet_identity_pin", () => ({
  lookup_owner_key_pin: async () => h.pin,
  read_sender_history: async () => ({ state: "found", value: h.remembered }),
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

import { is_owner_pin_satisfied, owner_pin_admits } from "./owner_pin_gate";
import type { ContactSlot } from "./contact_entries";

describe("is_owner_pin_satisfied", () => {
  beforeEach(() => {
    h.pin = null;
    h.bound = true;
    h.bound_calls = [];
    h.remembered = [];
  });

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

describe("owner_pin_admits", () => {
  const peer = {
    address: "peer@example.com",
    slot: {} as ContactSlot,
  };

  beforeEach(() => {
    h.pin = { fingerprint: "AAAA", conflict: false };
    h.bound = false;
    h.remembered = ["old-ik"];
  });

  it("admits any key when no owner key is pinned", async () => {
    h.pin = null;
    h.remembered = [];

    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);
    expect(await owner_pin_admits(peer, "ik", "current")).toBe(true);
  });

  it("admits a rotated key in its window that this device remembers", async () => {
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(true);
  });

  it("refuses a rotated key this device never verified", async () => {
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
    h.pin = "unreadable";
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);

    h.pin = { fingerprint: "AAAA", conflict: true };
    expect(await owner_pin_admits(peer, "old-ik", "in_window")).toBe(false);
  });
});
