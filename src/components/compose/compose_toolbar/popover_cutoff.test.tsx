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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { ColorPickerPopover } from "./color_picker";
import { LinkPopover } from "./link_popover";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

let root: Root;
let container: HTMLDivElement;

function at(top: number) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(300, top, 36, 36),
  );
}

beforeEach(() => {
  vi.stubGlobal("innerWidth", 1000);
  vi.stubGlobal("innerHeight", 800);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(320);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function open_color(): CSSStyleDeclaration {
  act(() =>
    root.render(
      <ColorPickerPopover
        bg_color=""
        font_color=""
        on_bg_color_change={vi.fn()}
        on_bg_color_remove={vi.fn()}
        on_font_color_change={vi.fn()}
      />,
    ),
  );
  act(() =>
    container
      .querySelector<HTMLButtonElement>("button[aria-haspopup='dialog']")!
      .click(),
  );

  return document.querySelector<HTMLElement>("body > .aster_floating")!.style;
}

function open_link(): CSSStyleDeclaration {
  const anchor = { current: document.createElement("button") };

  act(() =>
    root.render(
      <LinkPopover
        open
        anchor_ref={anchor}
        selected_text=""
        on_close={vi.fn()}
        on_insert={vi.fn()}
      />,
    ),
  );

  return document.querySelector<HTMLElement>("body > .aster_floating")!.style;
}

describe.each([
  ["color", open_color],
  ["link", open_link],
])("%s popover", (_, open) => {
  it("opens above its button when there is room", () => {
    at(600);
    const style = open();

    expect(style.bottom).toBe("208px");
    expect(style.top).toBe("");
  });

  it("opens below its button when the top would be cut off", () => {
    at(200);
    const style = open();

    expect(style.top).toBe("242px");
    expect(style.bottom).toBe("");
  });
});
