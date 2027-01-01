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

import { get_density_classes } from "./helpers";

const here = dirname(fileURLToPath(import.meta.url));
const globals_css = readFileSync(
  resolve(here, "../../../styles/globals.css"),
  "utf8",
).replace(/\r\n/g, "\n");
const helpers_source = readFileSync(resolve(here, "helpers.tsx"), "utf8");

function row_rules(): { selector: string; body: string }[] {
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  const rules: { selector: string; body: string }[] = [];
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(globals_css)) !== null) {
    const selector = match[1].replace(/\s+/g, " ").trim();

    if (/\.mail_row(?![\w-])/.test(selector)) {
      rules.push({ selector, body: match[2] });
    }
  }

  return rules;
}

describe("mail row dividers", () => {
  it("draws the row top divider with a border", () => {
    expect(helpers_source).toMatch(
      /row:\s*"[^"]*\bborder-t border-edge-secondary\b[^"]*"/,
    );
  });

  it("colors every divider with one token", () => {
    const colors = row_rules().flatMap((rule) =>
      [...rule.body.matchAll(/border-(?:top|bottom)-color:\s*([^;]+);/g)].map(
        (found) => found[1],
      ),
    );

    expect(colors.length).toBeGreaterThan(0);
    expect(new Set(colors)).toEqual(new Set(["var(--mail_row_divider)"]));
  });

  it("tints dividers with the accent color for selected rows only", () => {
    const tinted = row_rules().filter((rule) =>
      /--mail_row_divider:[^;]*--accent-color/.test(rule.body),
    );

    expect(tinted).not.toHaveLength(0);
    for (const { selector } of tinted) {
      expect(selector).toContain(".mail_row_selected");
      expect(selector).not.toMatch(/:hover|\.bg-surf-hover/);
    }
  });

  it("keeps row fills from showing through the divider", () => {
    const clipped = row_rules().filter((rule) =>
      rule.body.includes("background-clip: padding-box;"),
    );

    expect(clipped).not.toHaveLength(0);
  });

  it("never paints a second divider inside a row", () => {
    for (const rule of row_rules()) {
      expect(rule.body).not.toContain("inset 0 -1px");
    }
  });

  it.each(["compact", "comfortable"])(
    "keeps %s rows a whole number of 4px steps tall",
    (density) => {
      const size = /^h-(\d+)$/.exec(get_density_classes(density, false));

      expect(size).not.toBeNull();
    },
  );
});
