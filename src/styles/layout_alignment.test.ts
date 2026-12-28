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

import postcss, { type Rule } from "postcss";
import { describe, expect, it } from "vitest";

function read_source(path: string): string {
  return readFileSync(resolve(process.cwd(), path), "utf8").replace(
    /\r\n/g,
    "\n",
  );
}

const rules: Rule[] = [];

postcss
  .parse(read_source("src/styles/globals.css"))
  .walkRules((rule) => void rules.push(rule));

function value_of(selector: string, property: string): string[] {
  const values: string[] = [];

  for (const rule of rules) {
    const selectors = rule.selectors.map((one) => one.replace(/\s+/g, " "));

    if (!selectors.includes(selector)) continue;
    rule.walkDecls(property, (decl) => {
      values.push(`${decl.value}${decl.important ? " !important" : ""}`);
    });
  }

  return values;
}

describe("button text stays sharp in every state", () => {
  it.each([
    "html:root .aster_btn_depth",
    "html:root .aster_btn_primary",
    "html:root .aster_pill_filled",
    "html:root .aster_btn_depth_destructive",
    "html:root .aster_btn_upgrade",
  ])("turns off the package filter for %s", (selector) => {
    expect(value_of(selector, "filter")).toEqual(["none !important"]);
  });

  it("never filters a button or an event that holds text", () => {
    const filtered = rules.filter((rule) => {
      let has_filter = false;

      rule.walkDecls("filter", (decl) => {
        if (/brightness|saturate/.test(decl.value)) has_filter = true;
      });

      return (
        has_filter && /:hover|:active|:disabled/.test(rule.selectors.join(","))
      );
    });

    expect(filtered.map((rule) => rule.selector)).toEqual([]);
  });
});

describe("side gaps of the sidebar", () => {
  it("leaves the same gap on both sides of the items", () => {
    const start = value_of(
      "aside[data-sidebar-root] [data-sidebar-compose]",
      "padding-inline",
    );
    const end = value_of(
      'aside[data-sidebar-root]:not([data-collapsed="true"]) [data-sidebar-compose]',
      "padding-inline-end",
    );
    const page = read_source("src/pages/index.tsx");

    expect(page).toContain("px-1 pb-1 md:px-2 md:pb-2");
    expect(parseInt(end[0], 10) + 8).toBe(parseInt(start[0], 10));
  });

  it("gives the list the same end gap whether it scrolls or not", () => {
    const list =
      'html:not(.hide-scrollbars) aside[data-sidebar-root]:not([data-collapsed="true"]) [data-sidebar-list] > div';

    expect(value_of(list, "scrollbar-gutter")).toEqual(["stable"]);
    expect(value_of(list, "padding-inline-end")).toEqual(["0"]);
    expect(
      value_of(".sidebar_slim_scroll::-webkit-scrollbar", "width"),
    ).toEqual(["4px"]);
  });
});

describe("lines under the two toolbars", () => {
  it("puts the reader line right below the same 52px as the list line", () => {
    const list = read_source("src/components/inbox/inbox_header.tsx");
    const reader = read_source("src/components/email/split_email_viewer.tsx");

    expect(list).toContain("md:min-h-[52px]");
    expect(reader).toContain("box-content min-h-[52px] border-b");
  });
});
