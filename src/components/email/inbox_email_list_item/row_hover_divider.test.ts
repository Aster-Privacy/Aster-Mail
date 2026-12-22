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
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { describe, it, expect } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const globals_css = readFileSync(
  resolve(here, "../../../styles/globals.css"),
  "utf8",
).replace(/\r\n/g, "\n");
const helpers_source = readFileSync(resolve(here, "helpers.tsx"), "utf8");

function normalize(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .replace(/\( /g, "(")
    .replace(/ \)/g, ")")
    .trim();
}

function css_rules(): { selectors: string[]; body: string }[] {
  const without_comments = globals_css.replace(/\/\*[\s\S]*?\*\//g, "");
  const rules: { selectors: string[]; body: string }[] = [];
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(without_comments)) !== null) {
    rules.push({
      selectors: normalize(match[1]).split(/\s*,\s*(?![^()]*\))/),
      body: normalize(match[2]),
    });
  }

  return rules;
}

function rule_for(selector: string): string {
  const wanted = normalize(selector);
  const rule = css_rules().find((entry) => entry.selectors.includes(wanted));

  expect(rule, selector).toBeDefined();

  return rule!.body;
}

describe("hovered mail row dividers", () => {
  it("draws the row top divider with the secondary border token", () => {
    expect(helpers_source).toMatch(
      /row:\s*"[^"]*\bborder-t border-edge-secondary\b[^"]*"/,
    );
  });

  it("paints the divider under a hovered row over the hover fill", () => {
    const expected = "box-shadow: inset 0 -1px 0 var(--border-secondary);";

    expect(
      rule_for(
        ".mail_row:not(.mail_row_selected):hover:has(+ .mail_row:not(.mail_row_selected))",
      ),
    ).toContain(expected);
    expect(
      rule_for(
        "[data-row-email-id]:has(+ [data-row-email-id] > .mail_row:not(.mail_row_selected)) > .mail_row:not(.mail_row_selected):hover",
      ),
    ).toContain(expected);
  });

  it("hides the next row top border so it cannot show a second shade", () => {
    const expected = "border-top-color: transparent;";

    expect(
      rule_for(
        ".mail_row:not(.mail_row_selected):hover + .mail_row:not(.mail_row_selected)",
      ),
    ).toContain(expected);
    expect(
      rule_for(
        "[data-row-email-id]:has(> .mail_row:not(.mail_row_selected):hover) + [data-row-email-id] > .mail_row:not(.mail_row_selected)",
      ),
    ).toContain(expected);
  });

  it("leaves the selected band edges to the selected rules", () => {
    const hover_rules = css_rules().filter((entry) =>
      entry.selectors.some(
        (selector) =>
          selector.includes(":hover") &&
          selector.includes(".mail_row") &&
          (entry.body.includes("box-shadow") ||
            entry.body.includes("border-top-color")),
      ),
    );

    expect(hover_rules.length).toBeGreaterThan(0);
    for (const entry of hover_rules) {
      for (const selector of entry.selectors) {
        expect(selector).not.toMatch(/\.mail_row_selected(?!\))/);
      }
    }
  });
});
