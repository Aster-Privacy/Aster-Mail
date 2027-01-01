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

import { vacation_reply_status } from "./vacation_reply_status";

const NOW = new Date("2027-01-12T12:00:00Z");

describe("vacation_reply_status", () => {
  it.each([
    ["turned off", false, "2027-01-05", "2027-01-20", "off"],
    ["ended yesterday", true, null, "2027-01-11", "ended"],
    ["ends today", true, null, "2027-01-12", "active"],
    ["starts today", true, "2027-01-12", null, "active"],
    ["starts tomorrow", true, "2027-01-13", null, "scheduled"],
    ["has no dates", true, null, null, "active"],
  ])("%s", (_label, is_enabled, start_date, end_date, expected) => {
    const reply = { is_enabled, start_date, end_date };

    expect(vacation_reply_status(reply, NOW)).toBe(expected);
  });
});
