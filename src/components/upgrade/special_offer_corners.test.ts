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
  resolve(here, "../../styles/globals.css"),
  "utf8",
).replace(/\r\n/g, "\n");

function rule_body(selector: string): string {
  const start = globals_css.indexOf(`${selector} {`);

  expect(start).toBeGreaterThanOrEqual(0);

  return globals_css.slice(start, globals_css.indexOf("}", start));
}

describe("special offer panel corners", () => {
  it("has no border ring around the hero image", () => {
    expect(rule_body(".special_offer_panel")).toMatch(
      /border-width:\s*0\s*!important/,
    );
  });

  it.each([".special_offer_hero", ".holiday_offer_hero"])(
    "clips %s to the panel radius",
    (selector) => {
      const hero = rule_body(selector);

      expect(hero).toMatch(/border-start-start-radius:\s*inherit/);
      expect(hero).toMatch(/border-start-end-radius:\s*inherit/);
    },
  );
});
