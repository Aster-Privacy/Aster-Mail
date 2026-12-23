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

const css = readFileSync(join(process.cwd(), "src/styles/fonts.css"), "utf8");

const emoji_faces = (css.match(/@font-face\s*\{[^}]*\}/g) ?? []).filter(
  (face) => face.includes("font-family: 'Twemoji'"),
);

function faces_covering(code_point: number): string[] {
  return emoji_faces.filter((face) => {
    const ranges = /unicode-range:([^;]+);/.exec(face)?.[1] ?? "";

    return ranges.split(",").some((range) => {
      const [start, end = start] = range.trim().slice(2).split("-");

      return (
        code_point >= parseInt(start, 16) && code_point <= parseInt(end, 16)
      );
    });
  });
}

describe("emoji font faces", () => {
  it.each([0x1f60a, 0x2764, 0x2728, 0x231b, 0x2b50, 0x200d])(
    "draws the pictograph %i larger than the surrounding text",
    (code_point) => {
      const faces = faces_covering(code_point);

      expect(faces).toHaveLength(1);
      expect(faces[0]).toContain("size-adjust: 120%;");
    },
  );

  it.each([0x00a9, 0x00ae, 0x2122, 0x2192, 0x25a0])(
    "keeps the text symbol %i at the text size",
    (code_point) => {
      const faces = faces_covering(code_point);

      expect(faces).toHaveLength(1);
      expect(faces[0]).not.toContain("size-adjust");
    },
  );
});
