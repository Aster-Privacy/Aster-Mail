//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.
//
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const source = (path: string) =>
  readFileSync(resolve(process.cwd(), "src", path), "utf-8");

const item = source("components/email/inbox_email_list_item/item.tsx");
const helpers = source("components/email/inbox_email_list_item/helpers.tsx");

describe("message row hover layout", () => {
  it("paints through the first transparent edge and tints active dividers", () => {
    const css = source("styles/globals.css");

    expect(css).toMatch(
      /\.mail_row\.border-t-transparent,[^{]*\{\s*background-clip: border-box;/,
    );
    expect(css).toMatch(
      /\.mail_row:is\(\.mail_row_selected, \.bg-surf-hover, :hover\)[^{]*\{\s*--mail_row_divider: color-mix\([^;]*--accent-color/,
    );
  });

  it("keeps the space of the items it hides on hover", () => {
    expect(item).not.toMatch(/group-\[[^\s"]*\]:hidden/);
    expect(item).toMatch(/group-\[:hover[^\s"]*\]:invisible/);
  });

  it("draws the row actions over the row without taking width", () => {
    const strip = helpers.match(
      /className="(mail_row_actions [^"]*gap-1[^"]*)"/,
    );

    expect(strip?.[1].split(" ")).toEqual(
      expect.arrayContaining(["absolute", "end-0", "top-0"]),
    );
  });

  it("never paints a box of its own behind the row actions", () => {
    const css = source("styles/globals.css");

    expect(css).not.toMatch(
      /\.mail_row_(meta|action_slot|actions)[^{}]*\{[^}]*background-color/,
    );
    expect(css).toMatch(
      /@media \(hover: hover\) \{\s*\.mail_row\[data-aster-press\] \{\s*background-image: none !important;/,
    );
  });

  it("places the row actions on the row, outside the part narrow windows hide", () => {
    const meta = item.indexOf("MAIL_ROW_LAYOUT.meta");
    const actions = item.indexOf("<RowActions", meta);
    const between = item.slice(item.lastIndexOf("<div", meta), actions);

    expect(between.match(/<div\b/g)?.length).toBe(
      between.match(/<\/div>/g)?.length,
    );
  });

  it("fades the row text out before the actions", () => {
    expect(source("styles/globals.css")).toMatch(
      /:hover \.mail_row_content[^{]*\{[^}]*mask-image:[^}]*--row_fade/,
    );
  });
});
