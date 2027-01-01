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
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AliasAtIcon } from "@/components/icons/alias_icons";
import { SOLID_BY_OUTLINE, nav_icon } from "@/lib/nav_icon_pairs";

function view_box(icon: Parameters<typeof nav_icon>[0]): string | undefined {
  return /viewBox="([^"]+)"/.exec(
    renderToStaticMarkup(createElement(icon)),
  )?.[1];
}

describe("menu icons", () => {
  it("fills the same drawing when an entry is selected", () => {
    for (const outline of SOLID_BY_OUTLINE.keys()) {
      const solid = nav_icon(outline, true);

      expect(solid).not.toBe(outline);
      expect(view_box(solid)).toBe(view_box(outline));
    }
  });

  it("keeps the alias mark's own shape", () => {
    const paths = (icon: Parameters<typeof nav_icon>[0]) =>
      Array.from(
        renderToStaticMarkup(createElement(icon)).matchAll(/ d="([^"]+)"/g),
        (match) => match[1],
      );

    expect(paths(nav_icon(AliasAtIcon, true))).toEqual(paths(AliasAtIcon));
  });
});
