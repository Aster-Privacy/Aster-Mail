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
import { describe, it, expect, afterEach, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

import { selection_font_family } from "@/hooks/editor_utils";
import { FontFamilySelect } from "@/components/compose/compose_toolbar/font_family";

vi.mock("@/components/compose/compose_toolbar/shared", () => ({
  use_anchored_layer: () => {},
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PASTE =
  '<p style="font-family: Calibri; color: red">Hello <span style="font-family: Georgia; color: blue">world</span> tail</p>';

function mount(html: string) {
  const root = document.createElement("div");

  root.contentEditable = "true";
  root.innerHTML = html;
  document.body.appendChild(root);

  return root;
}

function select_texts(root: HTMLElement, from: number, to: number) {
  const texts: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) texts.push(walker.currentNode as Text);

  const range = document.createRange();

  range.setStart(texts[from], 0);
  range.setEnd(texts[to], texts[to].length);

  return range;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("selection_font_family", () => {
  it("returns the shared font when the whole selection agrees", () => {
    const root = mount('<p style="font-family: Georgia">a <b>b</b></p>');
    const range = select_texts(root, 0, 1);

    expect(selection_font_family(root, range)).toContain("Georgia");
  });

  it("reports mixed fonts as empty instead of the anchor font", () => {
    const root = mount(PASTE);
    const range = select_texts(root, 0, 2);

    expect(selection_font_family(root, range)).toBe("");
  });

  it("reads the font of a caret inside a nested span", () => {
    const root = mount(PASTE);
    const range = select_texts(root, 1, 1);

    range.collapse(true);

    expect(selection_font_family(root, range)).toContain("Georgia");
  });

  it("reads legacy font face attributes", () => {
    const root = mount('<p><font face="Verdana">v</font></p>');
    const range = select_texts(root, 0, 0);

    expect(selection_font_family(root, range)).toContain("Verdana");
  });
});

describe("FontFamilySelect display", () => {
  it("keeps the chosen font after select while the prop is unchanged", () => {
    const container = document.createElement("div");

    document.body.appendChild(container);

    const root = createRoot(container);

    act(() =>
      root.render(
        <FontFamilySelect
          font_family="Arial, Helvetica, sans-serif"
          on_change={() => {}}
        />,
      ),
    );

    const button = () =>
      document.querySelector<HTMLElement>("[data-testid=compose_font_family]")!;

    act(() => button().click());

    const verdana = Array.from(
      document.querySelectorAll<HTMLElement>("[role=option]"),
    ).find((o) => (o.textContent ?? "").includes("Verdana"))!;

    act(() => verdana.click());

    expect(button().textContent).toContain("Verdana");

    act(() => root.unmount());
  });
});
