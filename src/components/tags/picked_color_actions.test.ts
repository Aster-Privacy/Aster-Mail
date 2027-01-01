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

const MODALS = [
  "tags/create_tag_modal.tsx",
  "tags/tag_management_modal.tsx",
  "folders/create_folder_modal.tsx",
  "folders/folder_management_modal.tsx",
];

describe("label and folder actions", () => {
  it.each(MODALS)("%s keeps the app button color", (file) => {
    const source = readFileSync(
      resolve(process.cwd(), "src/components", file),
      "utf-8",
    );
    const actions = source.match(/<Button\b[^]*?<\/Button>/g) ?? [];

    expect(actions.length).toBeGreaterThan(0);
    for (const action of actions) expect(action).not.toMatch(/\bstyle=/);
  });
});
