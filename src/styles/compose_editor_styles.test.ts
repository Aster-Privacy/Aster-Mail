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

import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/globals.css", "utf8").replace(/\s+/g, " ");

describe("compose editor spacing", () => {
  it("lays out images and blocks the way the sent message does", () => {
    expect(css).toContain(
      "[data-compose-editor] img { display: inline; vertical-align: baseline; }",
    );
    expect(css).toContain(
      '[data-compose-editor][contenteditable="true"] :where(p, h1, h2, h3, h4, h5, h6, ul, ol, li, blockquote, pre, figure, dl) { margin: revert; }',
    );
  });
});
