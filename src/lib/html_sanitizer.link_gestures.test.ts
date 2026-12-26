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
import { describe, expect, it } from "vitest";

import { sanitize_html } from "@/lib/html_sanitizer";

const BLOCKED = /touch-callout|user-drag|draggable|(^|[;{\s"])all\s*:/i;

function render(html: string): string {
  return sanitize_html(html, { sandbox_mode: true }).html;
}

describe("message styles cannot change link gestures", () => {
  it.each([
    '<a href="https://example.com" style="-webkit-touch-callout: default !important">x</a>',
    '<a href="https://example.com" style="-WEBKIT-USER-DRAG: element !important">x</a>',
    '<a href="https://example.com" style="-webkit-touch-c\\61 llout: default !important">x</a>',
    '<a href="https://example.com" style="all: initial !important">x</a>',
    "<style>#a a { -webkit-touch-callout: default !important; -webkit-user-drag: element !important }</style><p>x</p>",
    "<style>#a a { all: revert !important }</style><p>x</p>",
    '<a href="https://example.com" draggable="true">x</a>',
  ])("removes the override from %s", (html) => {
    const out = render(html);

    expect(out).toContain("x");
    expect(out).not.toMatch(BLOCKED);
  });

  it("keeps the rest of the style", () => {
    const out = render(
      '<a href="https://example.com" style="color: red; -webkit-touch-callout: default">x</a>',
    );

    expect(out).toMatch(/color:\s*red/);
  });
});
