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
import { describe, it, expect } from "vitest";

import {
  RETIRED_KEYS_LIMIT,
  is_identity_break,
  is_retired_key,
  replaced_pin_field,
  retired_field,
  with_change_history,
} from "./retired_identity_keys";
import { merge_identity_pins } from "./ratchet_pin_records";

describe("retired identity keys", () => {
  it("never lists the pinned key and keeps each key once", () => {
    expect(retired_field("k3", ["k1", "k2"], ["k2", "k3", "k1"])).toEqual({
      retired: ["k2", "k1"],
    });
    expect(retired_field("k1", ["k1"], [])).toEqual({});
  });

  it("keeps the most recent keys when the list is full", () => {
    const many = Array.from(
      { length: RETIRED_KEYS_LIMIT + 5 },
      (_, i) => `k${i}`,
    );
    const { retired } = retired_field("current", many);

    expect(retired).toHaveLength(RETIRED_KEYS_LIMIT);
    expect(retired?.[0]).toBe("k5");
    expect(retired?.at(-1)).toBe(`k${RETIRED_KEYS_LIMIT + 4}`);
  });

  it("adds only the replaced key on a change", () => {
    const existing = {
      fingerprint: "k2",
      verified: true,
      pinned_at: 1,
      retired: ["k0"],
    };

    expect(replaced_pin_field(existing, "k3")).toEqual({
      retired: ["k0", "k2"],
    });
    expect(replaced_pin_field(null, "k3")).toEqual({});
    expect(is_retired_key(existing, "k0")).toBe(true);
    expect(is_retired_key({ ...existing, retired: undefined }, "k0")).toBe(
      false,
    );
  });

  it("merges the retired lists of two copies of a pin", () => {
    const merged = merge_identity_pins(
      { fingerprint: "k3", verified: true, pinned_at: 5, retired: ["k1"] },
      {
        fingerprint: "k3",
        verified: false,
        pinned_at: 3,
        retired: ["k2", "k3"],
      },
    );

    expect(merged.retired).toEqual(["k1", "k2"]);
  });

  it("treats an unendorsed entry change as a break once the pin has history", () => {
    const entry_pin = {
      fingerprint: "e2",
      verified: true,
      pinned_at: 1,
      address_rooted: true,
    };
    const account_pin = { fingerprint: "a2", verified: true, pinned_at: 1 };

    expect(is_identity_break(entry_pin, "e1", true, [])).toBe(true);
    expect(is_identity_break(entry_pin, "e3", true, ["e2"])).toBe(false);
    expect(
      is_identity_break({ ...entry_pin, retired: ["e1"] }, "e1", true, ["e2"]),
    ).toBe(true);
    expect(is_identity_break(account_pin, "e1", true, [])).toBe(false);
    expect(
      is_identity_break({ ...account_pin, retired: ["a1"] }, "e1", true, []),
    ).toBe(true);
    expect(
      is_identity_break({ ...account_pin, retired: ["a1"] }, "a3", false, []),
    ).toBe(false);
    expect(
      is_identity_break({ ...account_pin, retired: ["a1"] }, "a1", false, []),
    ).toBe(true);
  });

  it("counts a rotated or user confirmed pin as history", () => {
    const account_pin = { fingerprint: "a2", verified: true, pinned_at: 1 };

    expect(
      is_identity_break({ ...account_pin, rotated: true }, "e1", true, []),
    ).toBe(true);
    expect(
      is_identity_break({ ...account_pin, confirmed: true }, "e1", true, []),
    ).toBe(true);
    expect(
      is_identity_break({ ...account_pin, rotated: true }, "e1", true, ["a2"]),
    ).toBe(false);
  });

  it("lists the key a change record replaced", () => {
    const pin = { fingerprint: "a2", verified: true, pinned_at: 1 };
    const change = { previous_fingerprint: "a1", fingerprint: "a2" };

    expect(with_change_history(pin, change).retired).toEqual(["a1"]);
    expect(
      with_change_history({ ...pin, retired: ["a0"] }, change).retired,
    ).toEqual(["a0", "a1"]);
    expect(with_change_history(pin, null)).toBe(pin);
    expect(with_change_history(null, change)).toBeNull();
    expect(
      is_identity_break(with_change_history(pin, change), "a1", false, []),
    ).toBe(true);
  });
});
