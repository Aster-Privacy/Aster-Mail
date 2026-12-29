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
import { p256 } from "@noble/curves/nist.js";
import { describe, expect, it } from "vitest";

import { array_to_base64, base64_to_array } from "./base64";
import { other_point_form, same_point_x } from "./p256_point_form";

async function raw_point(): Promise<Uint8Array> {
  const pair = (await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  )) as CryptoKeyPair;

  return new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
}

describe("other form of a curve point", () => {
  it("agrees with the standard public point in both forms", () => {
    const base = array_to_base64(p256.Point.BASE.toBytes(false));
    const other = array_to_base64(p256.Point.BASE.negate().toBytes(false));

    expect(other_point_form(base)).toBe(other);
    expect(other_point_form(other)).toBe(base);
  });

  it("keeps x and gives a point the curve accepts", async () => {
    const point = await raw_point();
    const other = other_point_form(array_to_base64(point));

    expect(other).not.toBeNull();

    const bytes = base64_to_array(other!);

    expect(bytes.slice(0, 33)).toEqual(point.slice(0, 33));
    expect(bytes.slice(33)).not.toEqual(point.slice(33));
    await expect(
      crypto.subtle.importKey(
        "raw",
        bytes,
        { name: "ECDH", namedCurve: "P-256" },
        false,
        [],
      ),
    ).resolves.toBeDefined();
    expect(other_point_form(other!)).toBe(array_to_base64(point));
  });

  it("gives nothing for bytes that are not an uncompressed curve point", async () => {
    const point = await raw_point();
    const off_curve = point.slice();

    off_curve[64] ^= 1;
    const compressed = point.slice(0, 33);

    compressed[0] = 2;

    expect(other_point_form(array_to_base64(off_curve))).toBeNull();
    expect(other_point_form(array_to_base64(compressed))).toBeNull();
    expect(other_point_form(array_to_base64(new Uint8Array(65)))).toBeNull();
    expect(other_point_form("!!")).toBeNull();
  });

  it("matches the two forms of one point and nothing else", async () => {
    const point = array_to_base64(await raw_point());
    const unrelated = array_to_base64(await raw_point());

    expect(same_point_x(point, point)).toBe(true);
    expect(same_point_x(point, other_point_form(point)!)).toBe(true);
    expect(same_point_x(point, unrelated)).toBe(false);
    expect(same_point_x("AAAA", "AAAA")).toBe(true);
    expect(same_point_x("AAAA", "AAAB")).toBe(false);
  });
});
