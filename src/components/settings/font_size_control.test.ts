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

import { clamp_font_size } from "./font_size_control";

import {
  FONT_SIZE_DEFAULT,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
} from "@/contexts/preferences_context";

describe("clamp_font_size", () => {
  it("keeps the size inside the supported range", () => {
    expect(clamp_font_size(FONT_SIZE_MIN - 4)).toBe(FONT_SIZE_MIN);
    expect(clamp_font_size(FONT_SIZE_MAX + 4)).toBe(FONT_SIZE_MAX);
    expect(clamp_font_size(15.6)).toBe(16);
  });

  it("falls back to the default for a value that is not a number", () => {
    expect(clamp_font_size(Number.NaN)).toBe(FONT_SIZE_DEFAULT);
  });
});
