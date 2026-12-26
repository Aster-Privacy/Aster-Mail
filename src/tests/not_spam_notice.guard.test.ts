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
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const TOAST_TEXT = /\bt\(\s*"common\.marked_as_not_spam"\s*,?\s*\)/g;
const TOAST_WITH_NOTICE =
  /with_not_spam_notice\(\s*(?:deps\.)?t,\s*(?:deps\.)?t\(\s*"common\.marked_as_not_spam"\s*,?\s*\)/g;

function count(text: string, pattern: RegExp): number {
  return text.match(pattern)?.length ?? 0;
}

describe("not spam toasts", () => {
  it("always say what is reported to Aster", () => {
    const sources = (readdirSync(SRC, { recursive: true }) as string[])
      .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file))
      .map((file) => ({
        file: file.split("\\").join("/"),
        text: readFileSync(join(SRC, file), "utf8"),
      }))
      .filter(({ text }) => count(text, TOAST_TEXT) > 0);

    expect(sources.length).toBeGreaterThanOrEqual(6);
    expect(
      sources
        .filter(
          ({ text }) =>
            count(text, TOAST_TEXT) !== count(text, TOAST_WITH_NOTICE),
        )
        .map(({ file }) => file),
    ).toEqual([]);
  }, 120_000);
});
