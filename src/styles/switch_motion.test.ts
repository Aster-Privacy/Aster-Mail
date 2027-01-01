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

const STYLES = join(process.cwd(), "src/styles");

function flat(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");
}

const settings = flat(readFileSync(join(STYLES, "settings.css"), "utf8"));
const tokens = flat(readFileSync(join(STYLES, "ui_tokens.css"), "utf8"));

describe("switch motion", () => {
  it("moves the thumb and fades the track together", () => {
    expect(settings).toContain(
      ":root:not(.reduce-motion) .aster_switch_track { transition: background-color 160ms ease-out !important; }",
    );
    expect(settings).toContain(
      ":root:not(.reduce-motion) .aster_switch_thumb { transition: transform 240ms cubic-bezier(0.2, 0.85, 0.25, 1.08), scale 150ms cubic-bezier(0.2, 0.85, 0.25, 1.08) !important; }",
    );
    expect(settings).toContain(
      ".aster_switch:active .aster_switch_input:enabled + .aster_switch_track .aster_switch_thumb { scale: 1.07 0.94; }",
    );
  });

  it.each([
    ["sm", 32, 20, 12, 12],
    ["md", 40, 24, 16, 16],
    ["lg", 48, 28, 20, 20],
  ])("keeps the %s size and travel", (size, width, height, thumb, travel) => {
    expect(tokens).toContain(
      `.aster_switch_${size} .aster_switch_track { width: ${width}px; height: ${height}px; }`,
    );
    expect(tokens).toContain(
      `.aster_switch_${size} .aster_switch_thumb { width: ${thumb}px; height: ${thumb}px; top: 4px; left: 4px; }`,
    );
    expect(tokens).toContain(
      `.aster_switch_${size} .aster_switch_input:checked + .aster_switch_track .aster_switch_thumb { transform: translateX(${travel}px); }`,
    );
  });

  it("does not set switch motion anywhere else", () => {
    const others = readdirSync(STYLES)
      .filter((name) => name.endsWith(".css") && name !== "settings.css")
      .filter((name) =>
        /aster_switch_(?:track|thumb)[^{}]*\{[^{}]*(?:transition|animation|scale:)/.test(
          flat(readFileSync(join(STYLES, name), "utf8")),
        ),
      );

    expect(others).toEqual([]);
  });
});
