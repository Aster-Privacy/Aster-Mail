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

const globals_css = readFileSync(
  resolve(process.cwd(), "src/styles/globals.css"),
  "utf8",
)
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\r\n/g, "\n");

interface css_rule {
  selectors: string[];
  body: string;
}

function collect_rules(source: string): css_rule[] {
  const rules: css_rule[] = [];
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  let match: RegExpExecArray | null = pattern.exec(source);

  while (match) {
    const selectors = match[1]
      .split(";")
      .pop()!
      .split(/,(?![^(]*\))/)
      .map((selector) => selector.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    rules.push({ selectors, body: match[2] });
    match = pattern.exec(source);
  }

  return rules;
}

const rules = collect_rules(globals_css);
const pointer_prefix = 'html:not([data-input-modality="keyboard"])';

describe("dropdown trigger focus ring", () => {
  it("leaves field focus styling to the shared field design", () => {
    const field_focus_rules = rules.filter((rule) =>
      rule.selectors.some((selector) => selector.includes(".aster_input") && selector.includes(":focus")),
    );

    for (const rule of field_focus_rules) {
      for (const selector of rule.selectors) {
        expect(selector).toBe('[role="dialog"] .aster_modal_body .aster_input:focus');
      }
      expect(rule.body.replace(/\s+/g, " ").trim()).toBe(
        "box-shadow: inset 0 0 0 2px var(--accent-color);",
      );
    }
    expect(field_focus_rules.length).toBeLessThanOrEqual(1);
  });

  it("hides the select trigger ring after pointer use", () => {
    const reset = rules.find((rule) =>
      rule.selectors.includes(
        `${pointer_prefix} .aster_select_trigger:focus-visible`,
      ),
    );

    expect(reset).toBeDefined();
    expect(reset!.body).toMatch(/box-shadow\s*:\s*none/);
  });
});
