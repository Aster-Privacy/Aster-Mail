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
import { describe, it, expect } from "vitest";

import { carries_reseal_mark, derive_reseal_mark_key } from "./reseal_mark";

function key(seed: number): Uint8Array {
  return Uint8Array.from({ length: 32 }, (_, i) => (seed + i) & 0xff);
}

function from_hex(hex: string): Uint8Array {
  return Uint8Array.from(hex.match(/../g)!.map((pair) => parseInt(pair, 16)));
}

describe("reseal mark format", () => {
  it("reads the mark the phone apps write", async () => {
    const mark_key = await derive_reseal_mark_key(key(130));
    const nonce = from_hex("c5bf7c60e8f0010203040506");

    expect(
      await carries_reseal_mark(
        mark_key,
        new TextEncoder().encode("shop"),
        nonce,
      ),
    ).toBe(true);
    expect(
      await carries_reseal_mark(
        mark_key,
        new TextEncoder().encode("shoq"),
        nonce,
      ),
    ).toBe(false);
  });
});
