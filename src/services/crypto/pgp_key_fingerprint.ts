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
import { sha1 } from "@noble/hashes/legacy.js";

import { base64_to_array } from "./base64";

const SECRET_KEY_TAG = 5;
const PUBLIC_KEY_TAG = 6;
const SUPPORTED_VERSION = 4;
const PUBLIC_FIELDS_AT = 6;

const RSA_ALGORITHMS = [1, 2, 3];
const DSA_ALGORITHM = 17;
const CURVE_ALGORITHMS = [19, 22];
const FIXED_KEY_LENGTHS: Record<number, number> = { 27: 32, 28: 57 };

function armored_bytes(armored: string): Uint8Array | null {
  const lines = armored.replace(/\r/g, "").trim().split("\n");

  if (!/^-----BEGIN PGP (PRIVATE|PUBLIC) KEY BLOCK-----$/.test(lines[0])) {
    return null;
  }

  const blank = lines.findIndex((line) => line.trim() === "");

  if (blank < 0) return null;

  const body: string[] = [];

  for (const line of lines.slice(blank + 1)) {
    if (line.startsWith("=") || line.startsWith("-----END")) break;
    body.push(line.trim());
  }

  return base64_to_array(body.join(""));
}

function big_endian(bytes: Uint8Array, at: number, length: number): number {
  let value = 0;

  for (let index = 0; index < length; index++) {
    value = value * 256 + bytes[at + index];
  }

  return value;
}

function first_packet_body(bytes: Uint8Array): Uint8Array | null {
  const header = bytes[0];

  if (!(header & 0x80)) return null;

  const new_format = (header & 0x40) !== 0;
  const tag = new_format ? header & 0x3f : (header >> 2) & 0x0f;

  if (tag !== SECRET_KEY_TAG && tag !== PUBLIC_KEY_TAG) return null;

  let start: number;
  let length: number;

  if (new_format) {
    const first = bytes[1];

    if (first < 192) {
      start = 2;
      length = first;
    } else if (first < 224) {
      start = 3;
      length = (first - 192) * 256 + bytes[2] + 192;
    } else if (first === 255) {
      start = 6;
      length = big_endian(bytes, 2, 4);
    } else {
      return null;
    }
  } else {
    const size = [1, 2, 4][header & 0x03];

    if (!size) return null;
    start = 1 + size;
    length = big_endian(bytes, 1, size);
  }

  return start + length <= bytes.length
    ? bytes.subarray(start, start + length)
    : null;
}

function after_mpis(body: Uint8Array, at: number, count: number): number {
  let position = at;

  for (let index = 0; index < count; index++) {
    position += 2 + Math.ceil(big_endian(body, position, 2) / 8);
  }

  return position;
}

function public_part_length(body: Uint8Array): number | null {
  const algorithm = body[PUBLIC_FIELDS_AT - 1];

  if (RSA_ALGORITHMS.includes(algorithm)) {
    return after_mpis(body, PUBLIC_FIELDS_AT, 2);
  }
  if (algorithm === DSA_ALGORITHM) return after_mpis(body, PUBLIC_FIELDS_AT, 4);
  if (CURVE_ALGORITHMS.includes(algorithm)) {
    return after_mpis(body, PUBLIC_FIELDS_AT + 1 + body[PUBLIC_FIELDS_AT], 1);
  }

  const fixed = FIXED_KEY_LENGTHS[algorithm];

  return fixed ? PUBLIC_FIELDS_AT + fixed : null;
}

export function armored_key_fingerprint(armored: string): string | null {
  try {
    const bytes = armored_bytes(armored);
    const body = bytes && first_packet_body(bytes);

    if (!body || body[0] !== SUPPORTED_VERSION) return null;

    const length = public_part_length(body);

    if (!length || !Number.isSafeInteger(length) || length > body.length) {
      return null;
    }

    const framed = new Uint8Array(3 + length);

    framed.set([0x99, length >> 8, length & 0xff]);
    framed.set(body.subarray(0, length), 3);

    return Array.from(sha1(framed), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
  } catch {
    return null;
  }
}
