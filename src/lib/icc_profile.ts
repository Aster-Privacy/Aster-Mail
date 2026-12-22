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
const HEADER_BYTES = 128;
const TAG_ENTRY_BYTES = 12;
const MAX_TAGS = 100;
const COLORANT_TOLERANCE = 0.03;
const COLORANT_TAGS = ["rXYZ", "gXYZ", "bXYZ"];

type ColorSpace = "srgb" | "display_p3" | "adobe_rgb" | "prophoto_rgb";

const COLORANTS: Record<ColorSpace, number[]> = {
  srgb: [
    0.43607, 0.22249, 0.01392, 0.38515, 0.71687, 0.09708, 0.14307, 0.06061,
    0.7141,
  ],
  display_p3: [
    0.51512, 0.2412, -0.00105, 0.29198, 0.69225, 0.04189, 0.1571, 0.06657,
    0.78407,
  ],
  adobe_rgb: [
    0.60974, 0.31111, 0.01947, 0.20528, 0.62567, 0.06087, 0.14919, 0.06322,
    0.74457,
  ],
  prophoto_rgb: [
    0.79767, 0.28804, 0, 0.13519, 0.71188, 0, 0.03134, 0.00009, 0.82491,
  ],
};

const PROFILE_NAMES: Record<Exclude<ColorSpace, "srgb">, string> = {
  display_p3: "Display P3",
  adobe_rgb: "RGB 1998",
  prophoto_rgb: "ProPhoto",
};

const D50_WHITE = [0.9642, 1, 0.82491];
const SRGB_CURVE = [2.4, 1 / 1.055, 0.055 / 1.055, 1 / 12.92, 0.04045];

function read_tag_name(view: DataView, at: number): string {
  return String.fromCharCode(
    view.getUint8(at),
    view.getUint8(at + 1),
    view.getUint8(at + 2),
    view.getUint8(at + 3),
  );
}

function read_colorants(profile: Uint8Array): number[] | null {
  if (profile.length < HEADER_BYTES + 4) return null;

  const view = new DataView(
    profile.buffer,
    profile.byteOffset,
    profile.byteLength,
  );

  if (read_tag_name(view, 16) !== "RGB ") return null;
  if (read_tag_name(view, 36) !== "acsp") return null;

  const tag_count = Math.min(view.getUint32(HEADER_BYTES), MAX_TAGS);
  const offsets = new Map<string, number>();

  for (let i = 0; i < tag_count; i++) {
    const entry = HEADER_BYTES + 4 + i * TAG_ENTRY_BYTES;

    if (entry + TAG_ENTRY_BYTES > profile.length) return null;

    offsets.set(read_tag_name(view, entry), view.getUint32(entry + 4));
  }

  const colorants: number[] = [];

  for (const tag of COLORANT_TAGS) {
    const offset = offsets.get(tag);

    if (offset === undefined || offset + 20 > profile.length) return null;

    for (let axis = 0; axis < 3; axis++) {
      colorants.push(view.getInt32(offset + 8 + axis * 4) / 65536);
    }
  }

  return colorants;
}

function closest_color_space(colorants: number[]): ColorSpace | null {
  let closest: ColorSpace | null = null;
  let closest_distance = COLORANT_TOLERANCE;

  for (const space of Object.keys(COLORANTS) as ColorSpace[]) {
    const distance = Math.max(
      ...COLORANTS[space].map((value, i) => Math.abs(value - colorants[i])),
    );

    if (distance < closest_distance) {
      closest = space;
      closest_distance = distance;
    }
  }

  return closest;
}

function ascii(text: string): number[] {
  return Array.from(text, (character) => character.charCodeAt(0));
}

function u16(value: number): number[] {
  return [(value >>> 8) & 0xff, value & 0xff];
}

function u32(value: number): number[] {
  return [...u16(value >>> 16), ...u16(value & 0xffff)];
}

function fixed(value: number): number[] {
  return u32(Math.floor(value * 65536 + 0.5) >>> 0);
}

function text_tag(text: string): number[] {
  const encoded = ascii(text).flatMap(u16);

  return [
    ...ascii("mluc"),
    ...u32(0),
    ...u32(1),
    ...u32(12),
    ...ascii("enUS"),
    ...u32(encoded.length),
    ...u32(28),
    ...encoded,
  ];
}

function xyz_tag(values: number[]): number[] {
  return [...ascii("XYZ "), ...u32(0), ...values.flatMap(fixed)];
}

function curve_tag(space: ColorSpace): number[] {
  if (space === "display_p3") {
    return [
      ...ascii("para"),
      ...u32(0),
      ...u16(3),
      ...u16(0),
      ...SRGB_CURVE.flatMap(fixed),
    ];
  }

  const gamma = space === "adobe_rgb" ? 0x0233 : 0x01cd;

  return [...ascii("curv"), ...u32(0), ...u32(1), ...u16(gamma), ...u16(0)];
}

function build_profile(space: Exclude<ColorSpace, "srgb">): Uint8Array {
  const colorants = COLORANTS[space];
  const blocks: [string[], number[]][] = [
    [["desc"], text_tag(PROFILE_NAMES[space])],
    [["cprt"], text_tag("CC0 ")],
    [["wtpt"], xyz_tag(D50_WHITE)],
    [["rXYZ"], xyz_tag(colorants.slice(0, 3))],
    [["gXYZ"], xyz_tag(colorants.slice(3, 6))],
    [["bXYZ"], xyz_tag(colorants.slice(6, 9))],
    [["rTRC", "gTRC", "bTRC"], curve_tag(space)],
  ];
  const tag_count = blocks.reduce((total, [tags]) => total + tags.length, 0);
  const table: number[] = [...u32(tag_count)];
  const body: number[] = [];
  const body_start = HEADER_BYTES + 4 + tag_count * TAG_ENTRY_BYTES;

  for (const [tags, data] of blocks) {
    for (const tag of tags) {
      table.push(
        ...ascii(tag),
        ...u32(body_start + body.length),
        ...u32(data.length),
      );
    }

    body.push(...data);
  }

  const header = [
    ...u32(body_start + body.length),
    ...u32(0),
    ...u32(0x04300000),
    ...ascii("mntrRGB XYZ "),
    ...u16(2020),
    ...u16(1),
    ...u16(1),
    ...u16(0),
    ...u16(0),
    ...u16(0),
    ...ascii("acsp"),
  ];

  while (header.length < 68) header.push(0);

  header.push(...D50_WHITE.flatMap(fixed));

  while (header.length < HEADER_BYTES) header.push(0);

  return new Uint8Array([...header, ...table, ...body]);
}

export function standard_icc_profile(profile: Uint8Array): Uint8Array | null {
  const colorants = read_colorants(profile);
  const space = colorants ? closest_color_space(colorants) : null;

  return space && space !== "srgb" ? build_profile(space) : null;
}
