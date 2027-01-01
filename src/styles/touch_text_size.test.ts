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

import { describe, expect, it } from "vitest";

const mobile = readFileSync(
  resolve(process.cwd(), "src/styles/mobile.css"),
  "utf8",
).replace(/\r\n/g, "\n");

describe("text boxes on touch screens", () => {
  it("holds for boxes that set their own smaller size", () => {
    const base_block = mobile.slice(mobile.indexOf("@layer base {"));

    expect(mobile).toContain("@layer base {");
    expect(base_block).toMatch(
      /@media \(hover: none\) and \(pointer: coarse\)\s*\{\s*:is\(input, textarea\):not\(/,
    );
    expect(base_block).toMatch(/font-size:\s*max\(16px,[^;]*!important;/);
  });
});
