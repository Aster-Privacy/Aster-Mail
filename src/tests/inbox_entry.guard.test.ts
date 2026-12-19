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
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (...parts: string[]) => readFileSync(join(root, ...parts), "utf8");

describe("desktop inbox entry points", () => {
  it("keeps the router basename, query and hash on inbox redirects", () => {
    expect(read("src", "App.tsx")).toMatch(
      /<Navigate replace to=\{\{ pathname: "\/", search, hash \}\} \/>\s*\}\s*path="\/inbox"/,
    );
    expect(read("src", "pages", "not_found.tsx")).toContain(
      'navigate("/", { replace: true })',
    );
  });

  it("keeps placeholders static even with motion enabled", () => {
    expect(read("src", "styles", "globals.css")).toMatch(
      /\.aster_skeleton,\s*\.aster_skeleton_bar,\s*\.animate-pulse\s*\{\s*animation: none !important;/,
    );
  });
});
