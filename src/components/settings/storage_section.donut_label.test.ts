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
import { describe, expect, it } from "vitest";

import { donut_label_size_cqw } from "@/components/settings/storage_section";

const GLYPH_WIDTH_EM = 0.62;

function rendered_width_cqw(text: string, max_cqw: number): number {
  return (
    Array.from(text).length *
    GLYPH_WIDTH_EM *
    donut_label_size_cqw(text, max_cqw)
  );
}

describe("donut_label_size_cqw", () => {
  it("keeps the reported size label inside the ring", () => {
    expect(rendered_width_cqw("692 MB", 26)).toBeLessThanOrEqual(100);
  });

  it("keeps the reported item count inside the ring", () => {
    expect(rendered_width_cqw("13,748 items", 15)).toBeLessThanOrEqual(100);
  });

  it("shrinks long values so they never cross the ring", () => {
    for (const label of ["1023.5 MB", "14.99 GB", "1,234,567 items"]) {
      expect(rendered_width_cqw(label, 26)).toBeLessThanOrEqual(100);
    }
  });

  it("keeps short values at the full size", () => {
    expect(donut_label_size_cqw("5 MB", 26)).toBe(26);
  });
});
