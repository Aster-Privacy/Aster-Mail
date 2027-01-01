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
  event_fill_color,
  event_ink_color,
} from "@/components/layout/desktop_calendar_colors";

describe("event_fill_color", () => {
  it("maps picker swatches to the calendar app fills", () => {
    expect(event_fill_color("#22c55e")).toBe("#2f7d54");
    expect(event_fill_color("#3b82f6")).toBe("#3d63c9");
    expect(event_fill_color("#EAB308")).toBe("#e9bd55");
  });

  it("maps legacy colors to their current fill", () => {
    expect(event_fill_color("#10b981")).toBe("#2f7d54");
    expect(event_fill_color("#0ea5e9")).toBe("#3d63c9");
  });

  it("keeps custom colors and css variables", () => {
    expect(event_fill_color("#123456")).toBe("#123456");
    expect(event_fill_color("var(--accent-color)")).toBe("var(--accent-color)");
  });
});

describe("dark event colors", () => {
  it("uses a brighter shade in dark mode and still reads older shades", () => {
    expect(event_fill_color("#3b82f6", true)).toBe("#5b82f5");
    expect(event_fill_color("#3c62d6")).toBe("#3d63c9");
    expect(event_fill_color("#123456", true)).toBe("#123456");
  });
});

describe("event_ink_color", () => {
  it("uses dark ink on light fills and white ink on dark fills", () => {
    expect(event_ink_color("#e9bd55")).toBe("#111827");
    expect(event_ink_color("#e8935a")).toBe("#111827");
    expect(event_ink_color("#2f7d54")).toBe("#ffffff");
    expect(event_ink_color("#3d63c9")).toBe("#ffffff");
  });
});
