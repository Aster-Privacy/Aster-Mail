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
  RULE_ICON_DARK_SURFACE,
  RULE_ICON_LIGHT_SURFACE,
  rule_icon_look,
  rule_icon_tint,
} from "./rule_icon_tint";

import { DEFAULT_PICKER_COLOR } from "@/lib/color_wheel";
import { contrast_ratio } from "@/lib/email_ink";

describe("rule_icon_tint", () => {
  it.each([
    undefined,
    null,
    "",
    "not a color",
    DEFAULT_PICKER_COLOR,
    DEFAULT_PICKER_COLOR.toUpperCase(),
  ])("stays neutral for %s", (color) => {
    expect(rule_icon_tint(color)).toBeNull();
    expect(rule_icon_look(color)).toEqual({ className: "text-txt-secondary" });
  });

  it.each([
    "#ffffff",
    "#000000",
    "#facc15",
    "#6366f1",
    "#ef4444",
    "#22c55e",
    "#1e3a8a",
  ])("keeps %s readable in light and dark", (color) => {
    const tint = rule_icon_tint(color)!;

    expect(
      contrast_ratio(tint.light, RULE_ICON_LIGHT_SURFACE),
    ).toBeGreaterThanOrEqual(3);
    expect(
      contrast_ratio(tint.dark, RULE_ICON_DARK_SURFACE),
    ).toBeGreaterThanOrEqual(3);
  });

  it("leaves a color that is already readable unchanged", () => {
    expect(rule_icon_tint("#6366f1")?.light).toBe("#6366f1");
  });
});
