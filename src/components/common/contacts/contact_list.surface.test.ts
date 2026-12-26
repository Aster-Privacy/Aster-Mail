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

const read = (file: string) =>
  readFileSync(resolve(process.cwd(), "src", file), "utf8");

const flat_css = (file: string) =>
  read(`styles/${file}`)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ");

const settings_css = flat_css("settings.css");
const globals_css = flat_css("globals.css");

describe("contact list rows", () => {
  it.each([
    ["contact_list.tsx", "contact_row"],
    ["contact_groups_pane.tsx", "contact_group_row"],
    ["contact_groups_pane.tsx", "contact_group_member_row"],
    ["contact_trash_pane.tsx", "contact_trash_row"],
  ])("%s builds %s from the shared island row", (file, row) => {
    expect(read(`components/common/contacts/${file}`)).toMatch(
      new RegExp(`"${row} aster_island_row aster_island_row_pressable`),
    );
  });

  it("takes surfaces and gaps from settings in both themes", () => {
    expect(settings_css).toMatch(
      /\.contact_list_pane[^{}]*\{ --settings-surface/,
    );
    expect(settings_css).toMatch(
      /\.dark :is\([^)]*\.contact_list_pane[^)]*\) \{ --settings-surface/,
    );
    expect(settings_css).toMatch(
      /:is\([^)]*\.contact_list_pane[^)]*\) \.aster_island:has\(> \.aster_island_row\)[^{}]*\{ display: flex; flex-direction: column; gap: var\(--aster-island-stack-gap\);/,
    );
  });

  it("shows open and selected rows through the shared fill", () => {
    expect(globals_css).toMatch(
      /\.contact_row\[data-active="true"\][^{}]*\{ --aster-island-fill: var\(--settings-hover\);/,
    );
    expect(globals_css).toMatch(
      /\.contact_row\[data-selected="true"\][^{}]*\{ --aster-island-fill: color-mix\( in srgb, var\(--accent-color\)/,
    );
  });

  it("draws no divider lines between rows", () => {
    expect(globals_css).not.toMatch(/\.contact_row \+ \.contact_row::before/);
    expect(globals_css).not.toMatch(
      /\.contact_group_row \+ \.contact_group_row::before/,
    );
  });

  it("wraps the filters and leaves idle ones without a box", () => {
    expect(globals_css).toMatch(/\.contact_chip_row \{[^}]*flex-wrap: wrap;/);
    expect(globals_css).toMatch(
      /\.contact_chip \{[^}]*background-color: transparent;/,
    );
  });
});
