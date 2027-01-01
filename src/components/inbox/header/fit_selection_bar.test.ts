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
import { afterEach, describe, expect, it } from "vitest";

import { FIT_STEPS, fit_selection_bar } from "./fit_selection_bar";

function make_bar(client_width: number, widths: number[]) {
  const bar = document.createElement("div");

  Object.defineProperty(bar, "clientWidth", {
    configurable: true,
    get: () => client_width,
  });
  Object.defineProperty(bar, "scrollWidth", {
    get: () => {
      const dropped = (bar.dataset.fit ?? "").split(" ").filter(Boolean).length;

      return widths[dropped];
    },
  });
  document.body.append(bar);

  return bar;
}

const WIDTHS = [706, 670, 556, 456, 370, 370, 290];

afterEach(() => {
  document.body.replaceChildren();
});

describe("fit_selection_bar", () => {
  it("keeps everything when the bar is wide enough", () => {
    const bar = make_bar(900, WIDTHS);

    expect(fit_selection_bar(bar)).toBe(0);
    expect(bar.dataset.fit).toBe("");
  });

  it("drops the least useful parts first and stops once the rest fits", () => {
    const bar = make_bar(662, WIDTHS);

    expect(fit_selection_bar(bar)).toBe(2);
    expect(bar.dataset.fit).toBe("1 2");
  });

  it("brings parts back when the bar grows again", () => {
    let width = 300;
    const bar = make_bar(0, WIDTHS);

    Object.defineProperty(bar, "clientWidth", { get: () => width });
    expect(fit_selection_bar(bar)).toBe(FIT_STEPS);
    width = 720;
    expect(fit_selection_bar(bar)).toBe(0);
  });

  it("shows a page count that an earlier view had hidden", () => {
    const bar = make_bar(900, WIDTHS);
    const label = document.createElement("span");

    label.dataset.pageCount = "";
    label.style.position = "absolute";
    label.style.visibility = "hidden";
    bar.append(label);
    fit_selection_bar(bar);
    expect(label.style.position).toBe("");
    expect(label.style.visibility).toBe("");
  });
});
