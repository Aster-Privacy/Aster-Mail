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
import { afterEach, describe, expect, it, vi } from "vitest";

import { flash_settings_row } from "./settings_highlight";

function make_row(background: string): {
  row: HTMLElement;
  animate: ReturnType<typeof vi.fn>;
} {
  const row = document.createElement("div");
  const animate = vi.fn(() => ({ id: "" }));

  row.style.backgroundColor = background;
  Object.assign(row, { animate, getAnimations: () => [] });
  document.body.append(row);

  return { row, animate };
}

describe("flash_settings_row", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    document.documentElement.classList.remove("reduce-motion");
  });

  it("settles on the row's own background instead of clearing it", () => {
    const { row, animate } = make_row("rgb(38, 38, 38)");

    flash_settings_row(row);

    const frames = animate.mock.calls[0][0] as Keyframe[];

    expect(frames[frames.length - 1].backgroundColor).toBe("rgb(38, 38, 38)");
    expect(JSON.stringify(frames)).not.toContain("transparent");
  });

  it("stays still when motion is reduced", () => {
    const { row, animate } = make_row("rgb(38, 38, 38)");

    document.documentElement.classList.add("reduce-motion");
    flash_settings_row(row);

    expect(animate).not.toHaveBeenCalled();
  });
});
