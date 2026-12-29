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

import { apply_writing_font, WRITING_FONT_PROPERTY } from "./writing_font";

import { get_font_stack } from "@/lib/font_options";

describe("apply_writing_font", () => {
  it("sets the chosen font and clears it for the app font", () => {
    const root = document.createElement("div");

    apply_writing_font(root, "merriweather");
    expect(root.style.getPropertyValue(WRITING_FONT_PROPERTY)).toBe(
      get_font_stack("merriweather"),
    );

    for (const value of ["match_app", "unknown", undefined]) {
      apply_writing_font(root, "inter");
      apply_writing_font(root, value);
      expect(root.style.getPropertyValue(WRITING_FONT_PROPERTY)).toBe("");
    }
  });
});
