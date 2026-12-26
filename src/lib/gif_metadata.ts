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
const LOOP_EXTENSIONS = new Set(["NETSCAPE2.0", "ANIMEXTS1.0"]);

const EXTENSION = 0x21;
const IMAGE = 0x2c;
const TRAILER = 0x3b;
const GRAPHIC_CONTROL = 0xf9;
const APPLICATION = 0xff;

function read_ascii(bytes: Uint8Array, start: number, length: number): string {
  return String.fromCharCode(...bytes.subarray(start, start + length));
}

function color_table_size(packed: number): number {
  return packed & 0x80 ? 3 * 2 ** ((packed & 0x07) + 1) : 0;
}

function skip_sub_blocks(bytes: Uint8Array, start: number): number | null {
  let offset = start;

  while (offset < bytes.length) {
    const size = bytes[offset];

    if (size === 0) return offset + 1;
    offset += size + 1;
  }

  return null;
}

export function is_gif(bytes: Uint8Array): boolean {
  const signature = read_ascii(bytes, 0, 6);

  return signature === "GIF87a" || signature === "GIF89a";
}

export function strip_gif_metadata(bytes: Uint8Array): Uint8Array | null {
  if (!is_gif(bytes) || bytes.length < 13) return null;

  const header_end = 13 + color_table_size(bytes[10]);
  const kept: Uint8Array[] = [bytes.subarray(0, header_end)];
  let offset = header_end;
  let has_image = false;

  while (offset < bytes.length && bytes[offset] !== TRAILER) {
    const start = offset;

    if (bytes[start] === IMAGE) {
      if (start + 10 > bytes.length) return null;

      const data_start = start + 10 + color_table_size(bytes[start + 9]) + 1;
      const end = skip_sub_blocks(bytes, data_start);

      if (end === null) return null;
      kept.push(bytes.subarray(start, end));
      has_image = true;
      offset = end;
    } else if (bytes[start] === EXTENSION) {
      const label = bytes[start + 1];
      const end = skip_sub_blocks(bytes, start + 2);

      if (end === null) return null;

      if (label === GRAPHIC_CONTROL) {
        kept.push(bytes.subarray(start, end));
      } else if (
        label === APPLICATION &&
        bytes[start + 2] === 11 &&
        LOOP_EXTENSIONS.has(read_ascii(bytes, start + 3, 11)) &&
        bytes[start + 14] === 3 &&
        bytes[start + 15] === 1
      ) {
        kept.push(bytes.subarray(start, start + 18), new Uint8Array([0]));
      }
      offset = end;
    } else {
      return null;
    }
  }

  if (!has_image) return null;

  kept.push(new Uint8Array([TRAILER]));

  const out = new Uint8Array(kept.reduce((sum, part) => sum + part.length, 0));
  let write_offset = 0;

  for (const part of kept) {
    out.set(part, write_offset);
    write_offset += part.length;
  }

  return out;
}
