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
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const src_root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const GUARDED_FILES = new Set([
  "components/upgrade/offer_state.ts",
  "services/extraction/extractor.ts",
  "services/extraction/money.ts",
  "utils/verification_code.ts",
]);

const LOOKBEHIND = /\(\?<[=!]/;

function source_files(dir: string): string[] {
  const found: string[] = [];

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);

    if (entry.isDirectory()) {
      found.push(...source_files(path));
    } else if (
      /\.(ts|tsx)$/.test(entry.name) &&
      !/\.(test|spec)\.(ts|tsx)$/.test(entry.name)
    ) {
      found.push(path);
    }
  }

  return found;
}

describe("regular expressions that older WebKit can parse", () => {
  it("keeps lookbehind out of unguarded source files", () => {
    const offenders = source_files(src_root)
      .map((path) => relative(src_root, path).split("\\").join("/"))
      .filter((path) => !GUARDED_FILES.has(path))
      .filter((path) =>
        LOOKBEHIND.test(readFileSync(join(src_root, path), "utf8")),
      );

    expect(offenders).toEqual([]);
  });
});
