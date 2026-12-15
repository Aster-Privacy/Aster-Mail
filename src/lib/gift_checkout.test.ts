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
import { describe, expect, it } from "vitest";

import { gift_term_allowed, gift_term_price_cents } from "./gift_checkout";

import {
  FAMILY_PLAN_TIERS,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";

const EXPECTED_AT_40: Record<string, Record<number, number | null>> = {
  star: { 1: null, 3: 538, 6: 1076, 12: 1739 },
  nova: { 1: 539, 3: 1618, 6: 3236, 12: 5219 },
  supernova: { 1: 1079, 3: 3238, 6: 6476, 12: 10439 },
  duo: { 1: 779, 3: 2338, 6: 4676, 12: 7199 },
  family: { 1: 1619, 3: 4858, 6: 9716, 12: 15839 },
};

describe("gift term prices", () => {
  for (const [plan, terms] of Object.entries(EXPECTED_AT_40)) {
    it(`prices ${plan} for every term at 40% off`, () => {
      const tier = [...PLAN_TIERS, ...FAMILY_PLAN_TIERS].find(
        (entry) => entry.id === plan,
      );

      expect(tier).toBeDefined();

      for (const [term, expected] of Object.entries(terms)) {
        const months = Number(term);

        expect(gift_term_allowed(plan, months)).toBe(expected !== null);
        if (expected === null) continue;
        expect(
          gift_term_price_cents(
            tier!.monthly_cents,
            tier!.yearly_cents,
            months,
            40,
          ),
        ).toBe(expected);
      }
    });
  }

  it("refuses terms outside 1, 3, 6, and 12 months", () => {
    expect(gift_term_allowed("nova", 2)).toBe(false);
    expect(gift_term_allowed("nova", 24)).toBe(false);
  });
});
