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
import postcss from "postcss";
import { describe, expect, it } from "vitest";

import config from "../../postcss.config.js";

const guard = "@supports (color: color-mix(in lab, red, red))";

async function old_engine_value(prop, fallback, mixed) {
  const css = `.panel { ${prop}: ${fallback}; }
${guard} { .panel { ${prop}: ${mixed}; } }`;
  const plugins = [config.plugins].flat().filter((p) => p.postcssPlugin);
  const root = plugins.length
    ? (await postcss(plugins).process(css, { from: undefined })).root
    : postcss.parse(css);

  return root.first.first.value;
}

describe("colors on engines without color-mix", () => {
  it("keeps a light text tint translucent", async () => {
    expect(
      await old_engine_value(
        "background-color",
        "var(--text-primary)",
        "color-mix(in srgb, var(--text-primary) 8%, transparent)",
      ),
    ).toBe("rgba(128, 128, 128, 0.08)");
  });

  it("tints custom properties that paint surfaces", async () => {
    expect(
      await old_engine_value(
        "--aster-hover",
        "var(--text-primary, #111827)",
        "color-mix(in srgb, var(--text-primary, #111827) 6%, transparent)",
      ),
    ).toBe("rgba(128, 128, 128, 0.06)");
  });

  it("uses the dominant surface color of a two color mix", async () => {
    expect(
      await old_engine_value(
        "background",
        "var(--text-primary)",
        "color-mix(in srgb, var(--text-primary) 4%, var(--bg-primary))",
      ),
    ).toBe("var(--bg-primary)");
  });

  it("tints accent colors", async () => {
    expect(
      await old_engine_value(
        "border-color",
        "var(--accent-color)",
        "color-mix(in oklab, var(--accent-color) 30%, transparent)",
      ),
    ).toBe("rgba(59, 130, 246, 0.3)");
  });

  it.each([
    [
      "color",
      "var(--text-primary)",
      "color-mix(in srgb, var(--text-primary) 60%, transparent)",
    ],
    [
      "background-color",
      "#00000080",
      "color-mix(in oklab, var(--color-black) 50%, transparent)",
    ],
    [
      "border-color",
      "#e8e8e8",
      "color-mix(in srgb, var(--text-primary) 12%, transparent)",
    ],
    [
      "background-color",
      "var(--primary)",
      "color-mix(in oklab, var(--primary) 90%, transparent)",
    ],
  ])("leaves a usable %s fallback of %s alone", async (prop, value, mixed) => {
    expect(await old_engine_value(prop, value, mixed)).toBe(value);
  });
});
