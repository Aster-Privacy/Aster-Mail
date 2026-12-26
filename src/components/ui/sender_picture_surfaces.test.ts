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

const SURFACES_SHOWING_CORRESPONDENTS = [
  "components/compose/compose_recipients.tsx",
  "components/search/search_chip_row.tsx",
  "components/scheduled/scheduled_popup_viewer.tsx",
  "components/scheduled/split_scheduled_viewer.tsx",
];

function avatar_elements(path: string): string[] {
  const source = readFileSync(resolve(process.cwd(), "src", path), "utf8");

  return source.match(/<ProfileAvatar\b[\s\S]*?\/>/g) ?? [];
}

describe("sender picture surfaces", () => {
  it.each(SURFACES_SHOWING_CORRESPONDENTS)(
    "shows company logos in %s",
    (path) => {
      const elements = avatar_elements(path);

      expect(elements.length).toBeGreaterThan(0);
      for (const element of elements) {
        expect(element).toContain("use_domain_logo");
      }
    },
  );
});
