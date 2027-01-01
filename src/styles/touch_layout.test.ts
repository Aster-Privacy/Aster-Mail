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

const globals = readFileSync(resolve("src/styles/globals.css"), "utf8");
const mobile = readFileSync(resolve("src/styles/mobile.css"), "utf8");

function root_blocks(): string[] {
  return Array.from(globals.matchAll(/(^|\n):root\s*\{([^}]*)\}/g), (m) => m[2]);
}

describe("touch layout styles", () => {
  it("defines every safe-area variable the platform hook reads", () => {
    const declarations = root_blocks().join("\n");

    for (const [name, side] of [
      ["--sat", "top"],
      ["--sab", "bottom"],
      ["--sal", "left"],
      ["--sar", "right"],
    ]) {
      expect(declarations).toMatch(
        new RegExp(`${name}:\\s*env\\(safe-area-inset-${side}\\b`),
      );
    }
  });

  it("keeps the search field at 16px on touch screens so focus does not zoom", () => {
    const touch_block = globals.match(
      /@media \(hover: none\) and \(pointer: coarse\)\s*\{\s*\.search_field_input\s*\{([^}]*)\}/,
    );

    expect(touch_block?.[1]).toMatch(/font-size:\s*16px/);
  });

  it("keeps every text box at 16px or larger on touch screens so focus does not zoom", () => {
    const touch_block = mobile.match(
      /@media \(hover: none\) and \(pointer: coarse\)\s*\{([^{}]*)\{([^{}]*)\}\s*\}/,
    );
    const selectors = (touch_block?.[1] ?? "")
      .split(",")
      .map((selector) => selector.trim());

    for (const selector of [
      "input.aster_input",
      "textarea",
      '[role="dialog"] .aster_modal_body .aster_input',
      "[data-settings-page] .aster_island input.aster_input_md",
      "input[data-compose-tab]",
      "[data-compose-editor]",
    ]) {
      expect(selectors).toContain(selector);
    }
    expect(touch_block?.[2]).toMatch(
      /font-size:\s*max\(\s*16px,[^;]*var\(--font-scale, 1\)/,
    );
  });

  it("leaves the desktop search field size alone", () => {
    const base = globals.match(/\n\.search_field_input\s*\{([^}]*)\}/);

    expect(base?.[1]).toMatch(/font-size:\s*14px/);
  });
});
