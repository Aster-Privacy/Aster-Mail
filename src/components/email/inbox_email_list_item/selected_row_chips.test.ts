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

function source(path: string): string {
  return readFileSync(resolve(process.cwd(), path), "utf8").replace(
    /\r\n/g,
    "\n",
  );
}

const globals_css = source("src/styles/globals.css");
const item_source = source(
  "src/components/email/inbox_email_list_item/item.tsx",
);
const header_source = source("src/components/inbox/inbox_header.tsx");

function rule_body(selector: string): string {
  const start = globals_css.indexOf(`\n${selector} {`);

  if (start === -1) return "";

  return globals_css.slice(start, globals_css.indexOf("}", start));
}

describe("chips on a selected mail row", () => {
  it("tints the chip surface from the selected row color", () => {
    expect(rule_body(".mail_row_selected")).toMatch(
      /--bg-tertiary:\s*color-mix\([^;]*var\(--mail_row_selected_bg\)/,
    );
  });

  it("keeps marked chips readable on the selected row", () => {
    const rule = rule_body(".mail_row_selected .mail_row_chip");

    expect(rule).toMatch(/color:\s*var\(--text-primary\)/);
    expect(rule).toMatch(/background-color:\s*var\(--bg-tertiary\)/);
    expect(rule).toMatch(/opacity:\s*1/);
  });

  it("marks the system, domain, and alias chips", () => {
    expect(item_source.match(/mail_row_chip/g)?.length).toBe(3);
  });
});

describe("select all keyboard focus ring", () => {
  const selector =
    'html[data-input-modality="keyboard"] .list_select_control:has(:focus-visible)';

  it("draws inside the control and only for keyboard users", () => {
    const rule = rule_body(selector);

    expect(rule).toMatch(/outline:\s*2px solid/);
    expect(rule).toMatch(/outline-offset:\s*-2px/);
    expect(globals_css).not.toContain(
      "\n.list_select_control:has(:focus-visible) {",
    );
  });

  it("leaves room for the control inside the clipped toolbar group", () => {
    expect(header_source).toContain(
      "-ms-2 ps-2 flex items-center gap-2 sm:gap-3 min-w-0 shrink overflow-hidden",
    );
  });
});
