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

import { expect, it } from "vitest";

it("keeps a small button as tall as the delete button beside it", () => {
  const css = readFileSync(
    resolve(process.cwd(), "src/styles/globals.css"),
    "utf8",
  ).replace(/\r\n/g, "\n");

  expect(css).toContain(
    ".aster_btn_sm:has(~ .trash_btn),\n.trash_btn ~ .aster_btn_sm {\n  height: 36px;",
  );
});
