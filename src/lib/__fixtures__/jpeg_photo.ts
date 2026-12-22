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
export function ascii_bytes(text: string): number[] {
  return Array.from(text).map((c) => c.charCodeAt(0));
}

export function jpeg_segment(marker: number, payload: number[]): number[] {
  const length = payload.length + 2;

  return [0xff, marker, (length >> 8) & 0xff, length & 0xff, ...payload];
}

export function exif_segment(
  orientation: number,
  order: "II" | "MM" = "MM",
): number[] {
  const u16 = (value: number) =>
    order === "MM"
      ? [(value >> 8) & 0xff, value & 0xff]
      : [value & 0xff, (value >> 8) & 0xff];
  const u32 = (value: number) =>
    order === "MM" ? [0, 0, ...u16(value)] : [...u16(value), 0, 0];

  return jpeg_segment(0xe1, [
    ...ascii_bytes("Exif\0\0"),
    ...ascii_bytes(order),
    ...u16(0x002a),
    ...u32(8),
    ...u16(2),
    ...u16(0x010f),
    ...u16(2),
    ...u32(4),
    ...ascii_bytes("Cam\0"),
    ...u16(0x0112),
    ...u16(3),
    ...u32(1),
    ...u16(orientation),
    ...u16(0),
    ...u32(0),
    ...ascii_bytes("GPS-LOCATION"),
  ]);
}

export const SCAN_BYTES = [
  0x11, 0xff, 0x00, 0x22, 0xff, 0xd0, 0x33, 0xff, 0x00, 0xd9, 0x44,
];

export function build_photo(options: {
  before_scan?: number[];
  between_scans?: number[];
  after_end?: number[];
  scan?: boolean;
}): Uint8Array {
  const scan = [...jpeg_segment(0xda, [0x01, 0x01, 0x00]), ...SCAN_BYTES];

  return new Uint8Array([
    0xff,
    0xd8,
    ...jpeg_segment(0xe0, [
      ...ascii_bytes("JFIF\0"),
      ...[1, 1, 0, 0, 1, 0, 1, 0, 0],
    ]),
    ...(options.before_scan ?? []),
    ...jpeg_segment(0xdb, [0x00, 0x01, 0x02, 0x03]),
    ...(options.scan === false ? [] : scan),
    ...(options.between_scans ? [...options.between_scans, ...scan] : []),
    0xff,
    0xd9,
    ...(options.after_end ?? []),
  ]);
}

export function contains_text(bytes: Uint8Array, text: string): boolean {
  let binary = "";

  for (const byte of bytes) binary += String.fromCharCode(byte);

  return binary.includes(text);
}

export function to_base64(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) binary += String.fromCharCode(byte);

  return btoa(binary);
}
