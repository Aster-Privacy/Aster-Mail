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

import { IconButtonTooltips } from "@/components/common/icon_button_tooltips";
import { TitleTipLayer } from "@/components/ui/title_tip_layer";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TIP = { width: 120, height: 30 };
const DELAY_MS = 500;

let root: Root;
let host: HTMLDivElement;

function place(
  tag: string,
  attributes: Record<string, string>,
  box: [left: number, top: number, width: number, height: number],
  parent: HTMLElement = document.body,
): HTMLElement {
  const node = document.createElement(tag);

  Object.entries(attributes).forEach(([name, value]) =>
    node.setAttribute(name, value),
  );
  node.getBoundingClientRect = () => new DOMRect(...box);
  parent.appendChild(node);

  return node;
}

function hover(node: HTMLElement): HTMLElement | null {
  act(() => {
    node.dispatchEvent(new MouseEvent("pointerover", { bubbles: true }));
  });
  act(() => {
    vi.advanceTimersByTime(DELAY_MS);
  });

  return document.querySelector<HTMLElement>("[role=tooltip]");
}

function shown(tip: HTMLElement | null): boolean {
  return tip !== null && tip.style.visibility !== "hidden";
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("innerWidth", 1000);
  vi.stubGlobal("innerHeight", 800);
  const original = HTMLElement.prototype.getBoundingClientRect;

  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(
    TIP.width,
  );
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
    TIP.height,
  );
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return this.getAttribute("role") === "tooltip"
        ? new DOMRect(0, 0, TIP.width, TIP.height)
        : original.call(this);
    },
  );
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() =>
    root.render(
      <>
        <TitleTipLayer />
        <IconButtonTooltips />
      </>,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe.each([
  ["title tip", "title"],
  ["icon tip", "aria-label"],
])("%s placement", (_, attribute) => {
  const label = { [attribute]: "Archive" };

  it("opens under its button", () => {
    const tip = hover(place("button", label, [400, 100, 40, 40]));

    expect(shown(tip)).toBe(true);
    expect(tip!.style.top).toBe("146px");
  });

  it("stays away while its own menu is open", () => {
    const button = place(
      "button",
      { ...label, "aria-haspopup": "menu", "aria-expanded": "true" },
      [400, 100, 40, 40],
    );

    expect(shown(hover(button))).toBe(false);
  });

  it("does not cover an open card", () => {
    place("div", { role: "dialog" }, [350, 142, 300, 200]);

    expect(shown(hover(place("button", label, [400, 100, 40, 40])))).toBe(
      false,
    );
  });

  it("opens beside a menu so the next item stays readable", () => {
    const menu = place("div", { role: "menu" }, [300, 100, 200, 300]);
    const tip = hover(place("button", label, [306, 106, 188, 32], menu));

    expect(shown(tip)).toBe(true);
    expect(tip!.style.left).toBe("506px");
    expect(tip!.style.top).toBe("107px");
  });

  it("opens beside something as tall as the window", () => {
    const tip = hover(place("button", label, [300, 10, 200, 780]));

    expect(tip!.style.left).toBe("506px");
  });
});
