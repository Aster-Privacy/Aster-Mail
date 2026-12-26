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

import { describe, expect, it } from "vitest";

function flat_css(file: string): string {
  return readFileSync(resolve(process.cwd(), "src/styles", file), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ");
}

const settings_css = flat_css("settings.css");
const globals_css = flat_css("globals.css");

function selector_before(declaration: string): string {
  const at = settings_css.indexOf(declaration);

  expect(at).toBeGreaterThan(-1);
  const open_brace = settings_css.lastIndexOf("{", at);

  return settings_css.slice(
    Math.max(
      settings_css.lastIndexOf("}", open_brace),
      settings_css.lastIndexOf(";", open_brace),
    ) + 1,
    open_brace,
  );
}

describe("contacts side panel floating rows", () => {
  it.each([
    ["surface tokens", "--island-bg: var(--settings-surface)"],
    ["separate row tiles", "background: transparent; > :not([hidden]"],
  ])("shares the settings %s", (_name, declaration) => {
    expect(selector_before(declaration)).toContain(".quick_contacts_panel");
  });

  it("shares the settings gap between tiles", () => {
    expect(settings_css).toMatch(
      /:is\([^)]*\.quick_contacts_panel[^)]*\) \.aster_island:has\(> \.aster_island_row\)[^{}]*\{ display: flex; flex-direction: column; gap: var\(--aster-island-stack-gap\);/,
    );
  });

  it("uses the dark settings surface", () => {
    expect(settings_css).toMatch(
      /\.dark :is\([^)]*\.quick_contacts_panel[^)]*\) \{ --settings-surface/,
    );
  });

  it("does not square off or restyle the tiles elsewhere", () => {
    expect(globals_css).not.toMatch(
      /\.quick_contacts_row\.aster_island_row[^{]*\{[^}]*radius/,
    );
  });

  it("tints a selected tile through the shared fill", () => {
    expect(globals_css).toMatch(
      /\.quick_contacts_row\[data-selected="true"\] \{[^}]*--aster-island-fill:/,
    );
  });
});
