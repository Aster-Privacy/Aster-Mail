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
import { afterEach, expect, it } from "vitest";

import { RoundedQrCode } from "./rounded_qr_code";

import { qr_layout, qr_matrix } from "@/lib/qr_layout";

const LINK =
  "otpauth://totp/Aster:lucas.moore@aster.me?secret=JBSWY3DPEHPK3PXP&issuer=Aster";
const container = document.createElement("div");
const root = createRoot(container);

afterEach(() => act(() => root.render(null)));

const drawn_cells = (path: string, unit: number, start: number) => {
  const cells = new Set<string>();

  for (const [, x, y, width, height] of path.matchAll(
    /M(\d+) (\d+)h(\d+)v(\d+)h-\d+z/g,
  )) {
    expect(Number(height)).toBe(unit);
    for (let at = 0; at < Number(width); at += unit) {
      cells.add(
        `${(Number(y) - start) / unit}:${(Number(x) + at - start) / unit}`,
      );
    }
  }

  return cells;
};

it.each([184, 202, 208, 230, 239, 312, 440])(
  "draws solid squares on whole pixels at %i pixels",
  (canvas) => {
    const matrix = qr_matrix(LINK);
    const { unit, modules, finders } = qr_layout(LINK, canvas);
    const start = finders[0].x;
    const cells = drawn_cells(modules, unit, start);
    const far = matrix.length - 7;

    expect(Number.isInteger(unit)).toBe(true);
    expect(start).toBeGreaterThanOrEqual(unit * 3);
    matrix.forEach((row, y) =>
      row.forEach((is_dark, x) => {
        const in_finder = (y < 7 && (x < 7 || x >= far)) || (y >= far && x < 7);

        expect(cells.has(`${y}:${x}`)).toBe(is_dark && !in_finder);
      }),
    );
  },
);

it("has nothing on top of the code", async () => {
  await act(async () =>
    root.render(<RoundedQrCode aria_label="code" size={184} value={LINK} />),
  );

  expect(container.querySelectorAll("svg")).toHaveLength(1);
  expect(container.querySelector("img, image, circle, clipPath")).toBeNull();
  expect(container.querySelector('[role="img"]')).not.toBeNull();
});

it("draws the new code when the value changes", async () => {
  const path = () => container.querySelector("path")!.getAttribute("d");

  await act(async () => root.render(<RoundedQrCode value="first" />));
  const before = path();

  await act(async () => root.render(<RoundedQrCode value="second" />));
  expect(path()).not.toBe(before);
});
