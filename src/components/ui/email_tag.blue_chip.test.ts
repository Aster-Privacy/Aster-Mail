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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, it, expect } from "vitest";

import { hex_to_variant } from "@/components/ui/email_tag";

const globals_css = readFileSync(
  resolve(process.cwd(), "src/styles/globals.css"),
  "utf8",
).replace(/\r\n/g, "\n");

const BLUE_INLINE = '[style*="color: rgb(59, 130, 246)"]';

function accent_override_selectors(): string[] {
  const rule_pattern = /([^{}]+)\{\s*color:\s*var\(--accent-color\)\s*!important;\s*\}/g;
  const selectors: string[] = [];

  for (const match of globals_css.matchAll(rule_pattern)) {
    for (const selector of match[1].split(/,\s*\n\s*/)) {
      if (selector.includes(BLUE_INLINE)) selectors.push(selector.trim());
    }
  }

  return selectors;
}

describe("user chosen blue stays blue", () => {
  it("never remaps an inline blue color on an unscoped element", () => {
    const selectors = accent_override_selectors();

    expect(selectors.length).toBeGreaterThan(0);
    for (const selector of selectors) {
      expect(selector).not.toBe(BLUE_INLINE);
      expect(selector.startsWith("[style")).toBe(false);
    }
  });

  it("limits the accent remap to the encryption lock", () => {
    for (const selector of accent_override_selectors()) {
      expect(
        selector.startsWith('button[aria-haspopup="dialog"]') ||
          selector.startsWith(".aster_floating"),
      ).toBe(true);
    }
  });

  it("renders the blue preset with its own hex instead of the accent variant", () => {
    expect(hex_to_variant("#3b82f6")).toBe("custom");
    expect(hex_to_variant("#3B82F6")).toBe("custom");
  });

  it("keeps other presets on their named variant", () => {
    expect(hex_to_variant("#ef4444")).not.toBe("custom");
  });
});
