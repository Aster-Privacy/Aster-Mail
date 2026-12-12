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
const BASE = 36;
const T_MIN = 1;
const T_MAX = 26;
const SKEW = 38;
const DAMP = 700;
const INITIAL_BIAS = 72;
const INITIAL_N = 128;
const MAX_INT = 0x7fffffff;
const MAX_CODE_POINT = 0x10ffff;
const ACE_PREFIX = "xn--";

function adapt(delta: number, points: number, first: boolean): number {
  let scaled = first ? Math.floor(delta / DAMP) : delta >> 1;
  let k = 0;

  scaled += Math.floor(scaled / points);

  while (scaled > ((BASE - T_MIN) * T_MAX) >> 1) {
    scaled = Math.floor(scaled / (BASE - T_MIN));
    k += BASE;
  }

  return k + Math.floor(((BASE - T_MIN + 1) * scaled) / (scaled + SKEW));
}

function digit_value(code: number): number {
  if (code >= 0x30 && code <= 0x39) return code - 22;
  if (code >= 0x61 && code <= 0x7a) return code - 0x61;

  return BASE;
}

function threshold(k: number, bias: number): number {
  if (k <= bias) return T_MIN;
  if (k >= bias + T_MAX) return T_MAX;

  return k - bias;
}

export function decode_punycode(input: string): string | null {
  const delimiter = input.lastIndexOf("-");
  const output: number[] = [];

  for (let index = 0; index < Math.max(delimiter, 0); index += 1) {
    const code = input.charCodeAt(index);

    if (code >= 0x80) return null;
    output.push(code);
  }

  let n = INITIAL_N;
  let bias = INITIAL_BIAS;
  let i = 0;
  let index = delimiter > 0 ? delimiter + 1 : 0;

  while (index < input.length) {
    const previous = i;
    let weight = 1;

    for (let k = BASE; ; k += BASE) {
      if (index >= input.length) return null;

      const digit = digit_value(input.charCodeAt(index));

      index += 1;
      if (digit >= BASE || digit > Math.floor((MAX_INT - i) / weight)) {
        return null;
      }

      i += digit * weight;

      const t = threshold(k, bias);

      if (digit < t) break;
      if (weight > Math.floor(MAX_INT / (BASE - t))) return null;
      weight *= BASE - t;
    }

    const length = output.length + 1;

    bias = adapt(i - previous, length, previous === 0);
    if (Math.floor(i / length) > MAX_INT - n) return null;
    n += Math.floor(i / length);
    i %= length;
    if (n > MAX_CODE_POINT || (n >= 0xd800 && n <= 0xdfff)) return null;
    output.splice(i, 0, n);
    i += 1;
  }

  return String.fromCodePoint(...output);
}

export function unicode_domain(domain: string): string | null {
  const labels: string[] = [];

  for (const label of domain.split(".")) {
    if (!label.startsWith(ACE_PREFIX)) {
      labels.push(label);
      continue;
    }

    const decoded = decode_punycode(label.slice(ACE_PREFIX.length));

    if (decoded === null || decoded === "") return null;
    labels.push(decoded);
  }

  return labels.join(".");
}
