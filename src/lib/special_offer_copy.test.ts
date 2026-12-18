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

import { special_offer_copy } from "./special_offer_copy";

describe("special_offer_copy", () => {
  it("keeps the default strings for the default 50% campaign", () => {
    const copy = special_offer_copy({ percent_off: 50, duration_months: 12 });

    expect(copy.title_key).toBe("settings.special_offer_title");
    expect(copy.body_key).toBe("settings.special_offer_subtitle");
  });

  it("uses the holiday strings with the live terms", () => {
    const copy = special_offer_copy({
      theme: "holiday",
      percent_off: 40,
      duration_months: 12,
    });

    expect(copy.title_key).toBe("settings.holiday_offer_title");
    expect(copy.body_key).toBe("settings.holiday_offer_body");
    expect(copy.tip_key).toBe("settings.holiday_offer_title");
    expect(copy.params).toEqual({ percent: "40", months: "12" });
  });

  it("uses the Black Friday strings with the live terms", () => {
    const copy = special_offer_copy({
      theme: "black_friday",
      percent_off: 50,
      duration_months: 12,
    });

    expect(copy.title_key).toBe("settings.special_offer_black_friday_title");
    expect(copy.body_key).toBe("settings.special_offer_black_friday_body");
  });

  it.each([
    [{ percent_off: 40, duration_months: 12 }],
    [{ theme: "spring", percent_off: 50, duration_months: 12 }],
    [{ theme: "default", percent_off: 50, duration_months: 6 }],
  ])("uses the terms copy for other campaigns: %o", (status) => {
    const copy = special_offer_copy(status);

    expect(copy.title_key).not.toBe("settings.special_offer_title");
    expect(copy.body_key).toBe("settings.special_offer_terms");
    expect(copy.tip_key).toBe("settings.special_offer_terms");
    expect(copy.params).toEqual({
      percent: String(status.percent_off),
      months: String(status.duration_months),
    });
  });
});
