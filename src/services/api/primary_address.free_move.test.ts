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
  can_open_address_change,
  free_move_name,
  has_free_address_move,
  is_covered_by_free_move,
  type PrimaryAddressEligibility,
} from "./primary_address";

function eligibility(
  own_name_available: boolean | null,
): PrimaryAddressEligibility {
  return {
    eligible: false,
    reason: "plan",
    current_address: "jane.doe@astermail.org",
    next_change_available_at: null,
    renames_allowed: 0,
    retained_addresses: [],
    ...(own_name_available === null
      ? {}
      : {
          new_domain_move: {
            domain: "aster.me",
            suggested_address: "Jane.Doe@aster.me",
            own_name_available,
          },
        }),
  };
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("free move to the new domain", () => {
  it("copes with a missing current address", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    const offer = {
      ...eligibility(true),
      current_address: undefined,
    } as unknown as PrimaryAddressEligibility;

    expect(is_covered_by_free_move(offer, "janedoe", "aster.me")).toBe(false);
  });

  it("stays off until the domain is live", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "false");

    expect(has_free_address_move(eligibility(true))).toBe(false);
    expect(can_open_address_change(eligibility(true))).toBe(false);
    expect(free_move_name(eligibility(true))).toBe("");
    expect(
      is_covered_by_free_move(eligibility(true), "janedoe", "aster.me"),
    ).toBe(false);
  });

  it("needs the server to offer the move", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");

    expect(has_free_address_move(eligibility(null))).toBe(false);
    expect(has_free_address_move(eligibility(true))).toBe(true);
    expect(can_open_address_change(eligibility(true))).toBe(true);
    expect(free_move_name(eligibility(true))).toBe("jane.doe");
  });

  it("covers only the person's own name while it is available", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");

    const offer = eligibility(true);

    expect(is_covered_by_free_move(offer, "JaneDoe", "aster.me")).toBe(true);
    expect(is_covered_by_free_move(offer, "jane.doe", "aster.me")).toBe(true);
    expect(is_covered_by_free_move(offer, "other", "aster.me")).toBe(false);
    expect(is_covered_by_free_move(offer, "janedoe", "aster.cx")).toBe(false);
  });

  it("covers another name when the person's own name is taken", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");

    expect(
      is_covered_by_free_move(eligibility(false), "other", "aster.me"),
    ).toBe(true);
  });
});
