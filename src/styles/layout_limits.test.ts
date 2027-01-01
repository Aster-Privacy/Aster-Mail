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
import { describe, expect, it } from "vitest";

function read(path: string): string {
  return readFileSync(path, "utf-8").replace(/\r\n/g, "\n");
}

const globals = read("src/styles/globals.css");

function rule(source: string, selector: string): string {
  const start = source.indexOf(`${selector} {\n`);

  expect(start).toBeGreaterThanOrEqual(0);

  return source.slice(start, source.indexOf("}", start));
}

function media_block(query: string, containing: string): string {
  const at = globals.indexOf(containing);

  expect(at).toBeGreaterThanOrEqual(0);

  const start = globals.lastIndexOf("@media", at);

  expect(globals.slice(start, start + query.length)).toBe(query);

  return globals.slice(start, globals.indexOf("\n}\n", start));
}

describe("rail panel on narrow windows", () => {
  it("floats over the content below 1024px", () => {
    const block = media_block(
      "@media (max-width: 63.99rem) {",
      ".quick_panel_slot:not(.w-0) {",
    );

    expect(block).toContain("position: absolute;");
    expect(block).toContain("overflow: visible;");
    expect(block).toContain("box-shadow: var(--aster-floating-shadow);");
    expect(Number(/z-index: (\d+);/.exec(block)?.[1])).toBeLessThan(50);
  });
});

describe("account menu", () => {
  it("scrolls instead of running past the window", () => {
    const surface = rule(
      read("src/styles/account_chrome.css"),
      "\n.account_menu_surface",
    );

    expect(surface).toContain(
      "max-height: var(--radix-popover-content-available-height);",
    );
    expect(surface).toContain("overflow-y: auto;");
  });
});

describe("compact mode side padding", () => {
  it.each([
    ["40rem", "sm:px-", "1rem"],
    ["48rem", "md:px-6", "1rem"],
    ["48rem", "md:px-10", "1.5rem"],
    ["80rem", "xl:px-16", "2.5rem"],
    ["96rem", "2xl:px-24", "4rem"],
  ])("from %s keeps room for %s", (width, utility, padding) => {
    const block = media_block(
      `@media (min-width: ${width}) {`,
      `.compact-mode .px-4[class*="${utility}"] {`,
    );

    expect(rule(block, `.compact-mode .px-4[class*="${utility}"]`)).toContain(
      `padding-left: ${padding};`,
    );
  });

  it("stays tighter than the default padding", () => {
    expect(rule(globals, "\n.compact-mode .px-4")).toContain(
      "padding-left: 0.5rem;",
    );
  });
});

describe("search lists", () => {
  it.each([
    "src/components/search/search_bar.tsx",
    "src/components/search/command_palette.tsx",
  ])("%s never grows past the window", (path) => {
    const source = read(path);

    expect(source).toMatch(/max-h-\[min\(\d+px,calc\(\d+dvh-\d+px\)\)\]/);
    expect(source).not.toContain("max-h-[420px]");
  });
});

describe("mail page", () => {
  it("hides the app rail on phone widths without unmounting it", () => {
    expect(read("src/pages/index.tsx")).toMatch(
      /<div className="contents max-md:hidden">\s*<ConnectedAppRail/,
    );
  });
});
