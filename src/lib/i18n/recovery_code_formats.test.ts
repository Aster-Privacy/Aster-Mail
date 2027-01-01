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
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const directory = join(__dirname, "translations");
const locales = readdirSync(directory).filter((name) => name !== "index.ts");
const older_format = /ASTER-XXXX-XXXX-XXXX(?!-)/;
const current_format = /ASTER-XXXX-XXXX-XXXX-XXXX/;

describe("recovery code format guidance", () => {
  it.each(locales)("shows only the current code format in %s", (locale) => {
    const source = readFileSync(join(directory, locale), "utf8");

    for (const key of [
      "recovery_code_hint",
      "recovery_codes_start_with_aster",
    ]) {
      const value = new RegExp(`\\b${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`).exec(
        source,
      )?.[1];

      expect(value).toMatch(current_format);
      expect(value).not.toMatch(older_format);
    }
  });
});
