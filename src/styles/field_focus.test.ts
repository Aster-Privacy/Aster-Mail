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

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), "utf8").replace(/\r\n/g, "\n");

describe("text fields", () => {
  it("draw one focus ring instead of a border plus a shadow", () => {
    const css = read("src/styles/ui_tokens.css");
    const start = css.indexOf(".link_device_code_input):focus {");
    const rule = css.slice(start, css.indexOf("}", start));

    expect(start).toBeGreaterThan(-1);
    expect(rule).toContain("border-color: transparent;");
    expect(rule).toContain("box-shadow: none;");
    expect(rule).toContain("outline: 2px solid var(--accent-color, #3b82f6);");
    expect(rule).toContain("outline-offset: -2px;");
  });

  it("hide the password eye that some browsers add", () => {
    const css = read("src/styles/globals.css");

    expect(css).toContain(
      'input[type="password"] {\n  appearance: textfield;\n}',
    );
    expect(css).toContain('input[type="password"]::-ms-reveal');
  });
});
