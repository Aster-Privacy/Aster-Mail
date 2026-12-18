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
import { afterEach, describe, expect, it } from "vitest";

import { format_registry_day } from "./registry_date";

const original_tz = process.env.TZ;

afterEach(() => {
  process.env.TZ = original_tz;
});

describe("format_registry_day", () => {
  it("keeps the registry date west of UTC", () => {
    process.env.TZ = "America/Los_Angeles";

    expect(format_registry_day("2027-12-09T00:00:00Z")).toContain("9");
    expect(format_registry_day("2027-12-09T00:00:00Z")).not.toContain("8");
  });

  it("keeps the registry date east of UTC", () => {
    process.env.TZ = "Pacific/Auckland";

    expect(format_registry_day("2027-12-09T23:30:00Z")).toContain("9");
    expect(format_registry_day("2027-12-09T23:30:00Z")).not.toContain("10");
  });
});
