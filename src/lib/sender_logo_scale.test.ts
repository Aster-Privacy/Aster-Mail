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
import { describe, it, expect } from "vitest";

import { crisp_logo_px, sender_logo_box_px } from "./sender_logo_scale";

describe("sender_logo_box_px", () => {
  it("lets a square tile fill the circle and keeps other logos on the plate inset", () => {
    expect(sender_logo_box_px(40, true)).toBe(40);
    expect(sender_logo_box_px(40, false)).toBeCloseTo(30.4);
  });
});

describe("crisp_logo_px", () => {
  it("lets a logo with enough pixels fill its box", () => {
    expect(crisp_logo_px(192, 40, 2)).toBeNull();
    expect(crisp_logo_px(32, 30.4, 1)).toBeNull();
    expect(crisp_logo_px(16, 10, 1)).toBeNull();
  });

  it("draws a small logo at a whole multiple of its own pixels", () => {
    expect(crisp_logo_px(16, 40, 1)).toBe(32);
    expect(crisp_logo_px(16, 40, 2)).toBe(40);
    expect(crisp_logo_px(16, 30.4, 1)).toBe(16);
    expect(crisp_logo_px(32, 40, 2)).toBe(32);
    expect(crisp_logo_px(32, 96, 1)).toBe(96);
  });

  it("keeps a logo at its native size rather than stretching it", () => {
    expect(crisp_logo_px(32, 40, 1)).toBe(32);
    expect(crisp_logo_px(180, 96, 2)).toBe(90);
  });

  it("never draws a logo larger than its box", () => {
    for (const natural of [16, 24, 32, 48, 64, 180]) {
      for (const box of [18.24, 24, 30.4, 40, 72.96, 96]) {
        for (const ratio of [1, 1.25, 1.5, 2, 3]) {
          const shown = crisp_logo_px(natural, box, ratio);

          if (shown === null) continue;
          expect(shown).toBeLessThanOrEqual(box + 1e-9);
          expect(Number.isInteger((shown * ratio) / natural)).toBe(true);
        }
      }
    }
  });

  it("treats a missing pixel ratio as 1", () => {
    expect(crisp_logo_px(16, 40, 0)).toBe(32);
  });

  it("ignores logos without a size", () => {
    expect(crisp_logo_px(0, 40, 1)).toBeNull();
  });
});
