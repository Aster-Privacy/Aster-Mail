//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), "utf8");

const flat_css = read("src/styles/globals.css")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ");

const MAX_MENU_MS = 60;
const MAX_TIP_MS = 80;

function duration_of(animation: string): number {
  const match = flat_css.match(new RegExp(`animation: ${animation} (\\d+)ms`));

  if (!match) throw new Error(`no animation ${animation}`);

  return Number(match[1]);
}

describe("floating surface motion", () => {
  it("opens menus and popovers within the budget", () => {
    expect(duration_of("aster_context_menu_in")).toBeLessThanOrEqual(
      MAX_MENU_MS,
    );
    expect(duration_of("aster_tip_fade_in")).toBeLessThanOrEqual(MAX_TIP_MS);
  });

  it("covers surfaces without a state attribute and honors reduced motion", () => {
    const selector = '.aster_floating_anim:not([data-state="closed"])';

    expect(flat_css).toContain(
      `@media (prefers-reduced-motion: no-preference) { ${selector} { animation: aster_context_menu_in`,
    );
    expect(flat_css).toContain(
      `@media (prefers-reduced-motion: reduce) { ${selector} { animation: none !important; }`,
    );
    expect(flat_css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{ \.aster_title_tip \{ animation: none/,
    );
  });

  it.each([
    "compose/sender_selector",
    "compose/template_picker",
    "email/external_content_banner",
    "search/search_filters_panel",
    "tags/tag_picker",
  ])("keeps the %s menu within the budget", (name) => {
    const source = read(`src/components/${name}.tsx`);
    const durations = [
      ...source.matchAll(/duration: reduce_motion \? 0 : (0\.\d+)/g),
    ].map((match) => Number(match[1]) * 1000);

    expect(durations.length).toBeGreaterThan(0);
    expect(Math.min(...durations)).toBeLessThanOrEqual(MAX_MENU_MS);
  });
});
