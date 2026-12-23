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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { compose_fade } from "@/components/compose/compose_motion";

const SHELLS = ["compose_manager", "compose_modal", "compose_window"];

describe("compose_fade", () => {
  it("opens and closes within a tenth of a second", () => {
    const { transition, exit } = compose_fade(false);

    expect(transition.duration).toBeGreaterThan(0);
    expect(transition.duration).toBeLessThanOrEqual(0.1);
    expect(exit.transition.duration).toBeGreaterThan(0);
    expect(exit.transition.duration).toBeLessThanOrEqual(transition.duration);
  });

  it("does not animate when reduced motion is on", () => {
    const { transition, exit, initial } = compose_fade(true);

    expect(initial).toBe(false);
    expect(transition.duration).toBe(0);
    expect(exit.transition.duration).toBe(0);
  });

  it.each(SHELLS)("sets the timing for %s", (name) => {
    const source = readFileSync(
      resolve(process.cwd(), `src/components/compose/${name}.tsx`),
      "utf8",
    );

    expect(source).toContain("compose_fade(reduce_motion)");
    expect(source).not.toMatch(/duration: reduce_motion \?/);
  });
});
