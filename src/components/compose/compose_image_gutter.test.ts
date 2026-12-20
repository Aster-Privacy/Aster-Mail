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

const COMPOSER_FILES = [
  "src/components/compose/compose_attachments.tsx",
  "src/components/modals/reply/reply_body.tsx",
  "src/components/modals/forward/forward_body.tsx",
];

function classes_before_editor(source: string): string[][] {
  const overlay = source.indexOf("<ImageResizeOverlay");
  const editor = source.lastIndexOf('data-compose-editor=""', overlay);

  return [...source.slice(0, editor).matchAll(/className="([^"]*)"/g)].map(
    (match) => match[1].split(/\s+/),
  );
}

describe("compose image selection gutter", () => {
  it.each(COMPOSER_FILES)("keeps the gutter inside the scroller in %s", (file) => {
    const groups = classes_before_editor(
      readFileSync(resolve(process.cwd(), file), "utf8"),
    );
    const scroller = groups.filter((g) => g.includes("overflow-auto")).at(-1);
    const wrapper = groups.filter((g) => g.includes("overflow-hidden")).at(-1);

    expect(scroller).toEqual(expect.arrayContaining(["px-4", "pt-2", "pb-2"]));
    expect(wrapper).not.toContain("px-4");
  });
});

describe("compose painting boundaries", () => {
  it.each([
    ...COMPOSER_FILES,
    "src/components/compose/editable_quoted_html.tsx",
    "src/pages/mobile/mobile_compose_page.tsx",
  ])("bounds the editable region in %s", (file) => {
    const source = readFileSync(resolve(process.cwd(), file), "utf8");
    const editor = source.indexOf("contentEditable");
    const start = source.lastIndexOf("<div", editor);
    const parent = source.lastIndexOf("<div", start - 1);
    const region = source.slice(
      Math.max(0, parent),
      source.indexOf("/>", editor),
    );

    expect(editor).toBeGreaterThan(0);
    expect(region).toContain("isolate [contain:paint]");
  });
});
