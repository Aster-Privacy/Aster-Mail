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

import {
  clamp_contact_list_width,
  MIN_CONTACT_DETAIL_WIDTH,
  MIN_CONTACT_LIST_WIDTH,
} from "./use_contact_list_resize";

describe("clamp_contact_list_width", () => {
  it("keeps a width that fits", () => {
    expect(clamp_contact_list_width(520, 1400)).toBe(520);
  });

  it("never goes below the list minimum", () => {
    expect(clamp_contact_list_width(100, 1400)).toBe(MIN_CONTACT_LIST_WIDTH);
  });

  it("leaves room for the contact details", () => {
    expect(clamp_contact_list_width(1300, 1400)).toBe(
      1400 - MIN_CONTACT_DETAIL_WIDTH,
    );
  });

  it("falls back to the minimum in a narrow window", () => {
    expect(clamp_contact_list_width(600, 500)).toBe(MIN_CONTACT_LIST_WIDTH);
  });
});
