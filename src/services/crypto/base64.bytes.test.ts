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

import { array_to_base64, array_to_base64_bytes } from "./base64";

describe("array_to_base64_bytes", () => {
  it("matches the text encoding for every length and padding case", () => {
    const encoder = new TextEncoder();

    for (let length = 0; length <= 97; length += 1) {
      const bytes = crypto.getRandomValues(new Uint8Array(length));

      expect(array_to_base64_bytes(bytes)).toEqual(
        encoder.encode(array_to_base64(bytes)),
      );
    }
  });

  it("encodes every byte value", () => {
    const bytes = Uint8Array.from({ length: 256 }, (_, i) => i);

    expect(new TextDecoder().decode(array_to_base64_bytes(bytes))).toBe(
      array_to_base64(bytes),
    );
  });

  it("leaves the input untouched", () => {
    const bytes = new Uint8Array(32).fill(9);

    array_to_base64_bytes(bytes);
    expect(bytes).toEqual(new Uint8Array(32).fill(9));
  });
});
