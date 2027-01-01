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
import qrcode from "qrcode-generator";

const FINDER = 7;
const QUIET_MODULES = 3;

export interface QrLayout {
  canvas: number;
  modules: string;
  finders: { x: number; y: number }[];
  unit: number;
}

export function qr_matrix(value: string): boolean[][] {
  const code = qrcode(0, "M");

  code.addData(
    Array.from(new TextEncoder().encode(value), (byte) =>
      String.fromCharCode(byte),
    ).join(""),
  );
  code.make();
  const count = code.getModuleCount();

  return Array.from({ length: count }, (_, row) =>
    Array.from({ length: count }, (_, column) => code.isDark(row, column)),
  );
}

export function qr_layout(value: string, canvas: number): QrLayout {
  const matrix = qr_matrix(value);
  const count = matrix.length;
  const unit = Math.max(1, Math.floor(canvas / (count + QUIET_MODULES * 2)));
  const start = Math.floor((canvas - unit * count) / 2);
  const far = count - FINDER;
  const in_finder = (row: number, column: number) =>
    (row < FINDER && (column < FINDER || column >= far)) ||
    (row >= far && column < FINDER);
  const runs: string[] = [];

  matrix.forEach((cells, row) => {
    let column = 0;

    while (column < count) {
      const from = column;

      while (column < count && cells[column] && !in_finder(row, column)) {
        column += 1;
      }
      if (column > from) {
        const width = (column - from) * unit;

        runs.push(
          `M${start + from * unit} ${start + row * unit}h${width}v${unit}h-${width}z`,
        );
      } else {
        column += 1;
      }
    }
  });

  return {
    canvas,
    unit,
    modules: runs.join(""),
    finders: [
      [0, 0],
      [far, 0],
      [0, far],
    ].map(([x, y]) => ({ x: start + x * unit, y: start + y * unit })),
  };
}
