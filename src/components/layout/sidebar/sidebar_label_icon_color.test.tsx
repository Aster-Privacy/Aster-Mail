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
import type { Rule } from "postcss";

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import postcss from "postcss";
import { SidebarNavRow, SidebarTagRow } from "@aster/ui";
import { TagIcon } from "@heroicons/react/24/outline";

const STATE_PSEUDO = /:(hover|focus-visible|focus|active)\b/g;

function load_forced_color_rules(): Rule[] {
  const css = readFileSync(
    resolve(__dirname, "../../../styles/globals.css"),
    "utf8",
  );
  const rules: Rule[] = [];

  postcss.parse(css).walkRules((rule: Rule) => {
    const forces_color = rule.nodes.some(
      (node) => node.type === "decl" && node.prop === "color" && node.important,
    );

    if (forces_color) rules.push(rule);
  });

  return rules;
}

function forced_colors(rules: Rule[], element: Element): string[] {
  return rules
    .filter((rule) =>
      rule.selectors.some((selector) => {
        try {
          return element.matches(selector.replace(STATE_PSEUDO, ":is(*)"));
        } catch {
          return false;
        }
      }),
    )
    .map((rule) => rule.selector);
}

describe("sidebar label icon color", () => {
  let rules: Rule[];
  let container: HTMLDivElement;
  let root: Root;

  const icon_in = (row: string): SVGElement => {
    const icon = container.querySelector<SVGElement>(
      `[data-testid="${row}"] button.sidebar-nav-btn > svg`,
    );

    if (!icon) throw new Error(`${row} icon did not render`);

    return icon;
  };

  beforeAll(() => {
    rules = load_forced_color_rules();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(
        <>
          {[false, true].map((is_collapsed) => (
            <aside
              key={String(is_collapsed)}
              data-collapsed={String(is_collapsed)}
              data-sidebar-root="true"
            >
              <div data-testid={`label-${is_collapsed}`}>
                <SidebarTagRow
                  color="#ef4444"
                  is_collapsed={is_collapsed}
                  label="Work"
                  tag_icon={TagIcon}
                />
              </div>
              <div data-testid={`selected-label-${is_collapsed}`}>
                <SidebarTagRow
                  selected
                  color="#22c55e"
                  is_collapsed={is_collapsed}
                  label="Home"
                  tag_icon={TagIcon}
                />
              </div>
              <div data-testid={`nav-${is_collapsed}`}>
                <SidebarNavRow
                  icon={TagIcon}
                  is_collapsed={is_collapsed}
                  label="Inbox"
                />
              </div>
            </aside>
          ))}
        </>,
      );
    });
  });

  afterAll(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("never forces a theme color over a label's own icon color", () => {
    for (const row of [
      "label-false",
      "label-true",
      "selected-label-false",
      "selected-label-true",
    ]) {
      const icon = icon_in(row);

      expect(icon.style.color).not.toBe("");
      expect(forced_colors(rules, icon)).toEqual([]);
    }
  });

  it("keeps navigation icons on the shared sidebar color", () => {
    for (const row of ["nav-false", "nav-true"]) {
      expect(forced_colors(rules, icon_in(row)).length).toBeGreaterThan(0);
    }
  });
});
