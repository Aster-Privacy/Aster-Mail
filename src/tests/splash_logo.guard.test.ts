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

import { describe, it, expect } from "vitest";

const root = process.cwd();
const shell = new DOMParser().parseFromString(
  readFileSync(join(root, "index.html"), "utf8"),
  "text/html",
);

describe("splash logo", () => {
  it("renders the inline lockup without another image request", () => {
    expect(shell.querySelector("#boot_lockup")).not.toBeNull();
    expect(shell.querySelector(".boot_lockup use")?.getAttribute("href")).toBe(
      "#boot_lockup",
    );
    expect(shell.querySelector('link[rel="preload"][as="image"]')).toBeNull();
    expect(shell.querySelector("#initial-loader img")).toBeNull();
  });
});
