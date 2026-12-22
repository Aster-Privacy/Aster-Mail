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
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const source_root = resolve(__dirname, "..");

const garbled_text =
  /\u00e2\u20ac|\u00e2[\u2020\u02c6\u0152]|\u00c3[\u0080-\u00bf\u0192\u201a\u2014]|\u00c2[\u00a0-\u00bf]/;

function source_files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) return source_files(path);

    return /\.(ts|tsx|css)$/.test(entry.name) && !/\.test\./.test(entry.name)
      ? [path]
      : [];
  });
}

describe("source text encoding", () => {
  it("has no UTF-8 text that was saved as a single-byte encoding", () => {
    const offenders = source_files(source_root).filter((path) =>
      garbled_text.test(readFileSync(path, "utf8")),
    );

    expect(offenders).toEqual([]);
  });
});
