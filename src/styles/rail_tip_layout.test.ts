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
import { resolve } from "node:path";

import { describe, it, expect } from "vitest";

const flat_css = readFileSync(
  resolve(process.cwd(), "src/styles/globals.css"),
  "utf8",
)
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ");

function rule_body(selector: string): string | null {
  const at = flat_css.indexOf(`${selector} {`);

  if (at === -1) return null;
  const open_brace = flat_css.indexOf("{", at);

  return flat_css.slice(open_brace + 1, flat_css.indexOf("}", open_brace));
}

describe("rail tip layout", () => {
  it("centers Compose without growing the collapsed rail or moving navigation", () => {
    const compose = "[data-sidebar-root] [data-sidebar-compose] > button";
    const collapsed =
      '[data-sidebar-root][data-collapsed="true"] [data-sidebar-compose] > button';

    expect(rule_body(compose)).toContain("width: 100%");
    expect(rule_body(compose)).toContain("height: 40px");
    expect(rule_body(compose)).toContain("justify-content: center");
    expect(rule_body(collapsed)).toContain("padding-inline: 0");
    expect(rule_body(collapsed)).not.toContain("justify-content: flex-start");
    expect(rule_body(`${collapsed} > span`)).toContain("display: none");
    expect(
      rule_body('[data-onboarding="compose-button"][data-rail-tip]'),
    ).toBeNull();
  });

  it("prevents a horizontal scrollbar above the sidebar footer", () => {
    expect(rule_body("aside[data-sidebar-root] [data-sidebar-list] > div")).toContain(
      "overflow-x: hidden",
    );
  });

  it("keeps the rail on the header logo axis at every text size", () => {
    const rail = 'aside[data-sidebar-root][data-collapsed="true"]';

    for (const property of ["width", "min-width", "max-width"]) {
      expect(rule_body(rail)).toContain(`${property}: 64px`);
    }
    expect(
      rule_body("[data-sidebar-root] .sidebar-nav-btn > svg:not([data-folder-muted])"),
    ).toContain("margin-inline: 1px");
    expect(rule_body(`${rail} [data-sidebar-footer]::before`)).toContain(
      "content: none",
    );
    expect(rule_body(`${rail} [data-sidebar-storage]`)).toContain("display: none");
    const list = `${rail} [data-sidebar-list] > div`;
    expect(rule_body(list)).toContain("padding-inline-end: 0");
    expect(rule_body(list)).toContain("padding-bottom: 0");
    expect(rule_body(list)).toContain("mask-image: none");
    expect(rule_body(`${list} > .relative`)).toContain("width: 40px");
  });

  it("keeps arrowed rail tips on one line so they measure true before moving beside the rail", () => {
    const wrap_rule = rule_body(".aster_tip_portal");
    const arrow_rule = rule_body(".aster_tip_portal[data-tip-arrow]");

    expect(wrap_rule).toContain("white-space: pre-line");
    expect(arrow_rule).toContain("white-space: nowrap");
    const wrap_at = flat_css.indexOf(".aster_tip_portal {");
    const arrow_at = flat_css.indexOf(".aster_tip_portal[data-tip-arrow] {");

    expect(arrow_at).toBeGreaterThan(wrap_at);
  });
});
