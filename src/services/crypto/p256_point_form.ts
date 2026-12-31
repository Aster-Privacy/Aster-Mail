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
import { array_to_base64, base64_to_array } from "./base64";

const FIELD_PRIME = BigInt(
  "0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff",
);
const CURVE_B = BigInt(
  "0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b",
);
const COORDINATE_BYTES = 32;
const UNCOMPRESSED_PREFIX = 4;
const UNCOMPRESSED_POINT_BYTES = 1 + 2 * COORDINATE_BYTES;

function decoded(value: string): Uint8Array | null {
  try {
    return base64_to_array(value);
  } catch {
    return null;
  }
}

function read_coordinate(bytes: Uint8Array, offset: number): bigint {
  let value = 0n;

  for (let i = offset; i < offset + COORDINATE_BYTES; i++) {
    value = (value << 8n) | BigInt(bytes[i]);
  }

  return value;
}

function write_coordinate(
  value: bigint,
  out: Uint8Array,
  offset: number,
): void {
  let rest = value;

  for (let i = offset + COORDINATE_BYTES - 1; i >= offset; i--) {
    out[i] = Number(rest & 0xffn);
    rest >>= 8n;
  }
}

function curve_point(bytes: Uint8Array | null): Uint8Array | null {
  if (
    !bytes ||
    bytes.length !== UNCOMPRESSED_POINT_BYTES ||
    bytes[0] !== UNCOMPRESSED_PREFIX
  ) {
    return null;
  }

  const x = read_coordinate(bytes, 1);
  const y = read_coordinate(bytes, 1 + COORDINATE_BYTES);

  if (x >= FIELD_PRIME || y >= FIELD_PRIME || y === 0n) return null;

  const right = (((x * x - 3n) % FIELD_PRIME) * x + CURVE_B) % FIELD_PRIME;
  const fixed = (right + FIELD_PRIME) % FIELD_PRIME;

  return (y * y) % FIELD_PRIME === fixed ? bytes : null;
}

export function other_point_form(value: string): string | null {
  const point = curve_point(decoded(value));

  if (!point) return null;

  const out = point.slice();

  write_coordinate(
    FIELD_PRIME - read_coordinate(point, 1 + COORDINATE_BYTES),
    out,
    1 + COORDINATE_BYTES,
  );

  return array_to_base64(out);
}

export function same_point_x(left: string | null, right: string): boolean {
  if (left === right) return true;
  if (left === null) return false;

  const a = curve_point(decoded(left));
  const b = curve_point(decoded(right));

  if (!a || !b) return false;

  for (let i = 1; i <= COORDINATE_BYTES; i++) {
    if (a[i] !== b[i]) return false;
  }

  return true;
}
