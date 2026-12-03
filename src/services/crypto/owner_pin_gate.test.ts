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
    | { fingerprint: string; conflict: boolean }
    | "unreadable"
    | null,
  bound: true,
  bound_calls: [] as Array<[string, string]>,
}));

vi.mock("./ratchet_identity_pin", () => ({
  lookup_owner_key_pin: async () => h.pin,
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

import { is_owner_pin_satisfied } from "./owner_pin_gate";

describe("is_owner_pin_satisfied", () => {
  beforeEach(() => {
    h.pin = null;
    h.bound = true;
    h.bound_calls = [];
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
