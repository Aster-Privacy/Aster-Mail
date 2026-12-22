// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
export const DISPLAY_P3_COLORANTS = [
  0.5151, 0.2412, -0.0011, 0.292, 0.6922, 0.0419, 0.1571, 0.0666, 0.7841,
];
export const SRGB_COLORANTS = [
  0.4361, 0.2225, 0.0139, 0.3851, 0.7169, 0.0971, 0.1431, 0.0606, 0.7141,
];

export function build_icc_profile(
  colorants: number[],
  description: string,
): Uint8Array {
  const text = new TextEncoder().encode(description);
  const table_end = 128 + 4 + 4 * 12;
  const bytes = new Uint8Array(table_end + 60 + text.length);
  const view = new DataView(bytes.buffer);
  const put_text = (at: number, value: string) =>
    bytes.set(new TextEncoder().encode(value), at);

  view.setUint32(0, bytes.length);
  put_text(12, "mntrRGB XYZ ");
  put_text(36, "acsp");
  view.setUint32(128, 4);

  ["rXYZ", "gXYZ", "bXYZ"].forEach((tag, i) => {
    const at = table_end + i * 20;

    put_text(132 + i * 12, tag);
    view.setUint32(136 + i * 12, at);
    view.setUint32(140 + i * 12, 20);
    put_text(at, "XYZ ");

    for (let axis = 0; axis < 3; axis++) {
      view.setInt32(
        at + 8 + axis * 4,
        Math.round(colorants[i * 3 + axis] * 65536),
      );
    }
  });

  put_text(168, "desc");
  view.setUint32(172, table_end + 60);
  view.setUint32(176, text.length);
  bytes.set(text, table_end + 60);

  return bytes;
}
