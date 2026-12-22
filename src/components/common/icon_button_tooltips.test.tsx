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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { IconButtonTooltips } from "./icon_button_tooltips";

function hover(selector: string) {
  act(() => {
    document
      .querySelector(selector)!
      .dispatchEvent(new Event("pointerover", { bubbles: true }));
    vi.advanceTimersByTime(500);
  });
}

const tip = () => document.querySelector("[data-icon-tip]");

describe("icon button tooltips", () => {
  let host: HTMLElement;
  let unmount: () => void;

  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    host = document.createElement("div");
    host.innerHTML =
      '<button id="icon" aria-label="Sign out"><svg></svg></button>' +
      '<button id="text" aria-label="Save">Save</button>';
    document.body.appendChild(host);

    const mount = document.createElement("div");
    const root = createRoot(mount);

    act(() => root.render(<IconButtonTooltips />));
    unmount = () => act(() => root.unmount());
  });

  afterEach(() => {
    unmount();
    host.remove();
    vi.useRealTimers();
  });

  it("names an icon-only button on hover", () => {
    hover("#icon");

    expect(tip()?.textContent).toBe("Sign out");
  });

  it("stays quiet on a button that already shows text", () => {
    hover("#text");

    expect(tip()).toBeNull();
  });
});
