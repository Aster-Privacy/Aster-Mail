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

const styles = readFileSync(resolve(__dirname, "globals.css"), "utf8");

function selectors_using_writing_font(): string[] {
  return [...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, , body]) => body.includes("var(--writing-font"))
    .flatMap(([, selectors]) => selectors.split(",").map((s) => s.trim()));
}

describe("writing font", () => {
  it("applies to the composer body", () => {
    expect(selectors_using_writing_font()).toContain("[data-compose-editor]");
  });

  it("applies to the signature editor", () => {
    expect(selectors_using_writing_font()).toContain(".signature_editor");
  });
});
