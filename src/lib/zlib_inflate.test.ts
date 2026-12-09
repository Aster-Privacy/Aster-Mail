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
import { afterEach, describe, expect, it, vi } from "vitest";
import { zlibSync } from "fflate";

import { InflatedSizeLimitError, inflate_zlib } from "@/lib/zlib_inflate";

const sample = new TextEncoder().encode("hello ".repeat(5000));

describe("inflate_zlib", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("inflates with the native stream when it exists", async () => {
    expect(await inflate_zlib(zlibSync(sample), 1 << 20)).toEqual(sample);
  });

  it("inflates without a native decompression stream", async () => {
    vi.stubGlobal("DecompressionStream", undefined);

    expect(await inflate_zlib(zlibSync(sample), 1 << 20)).toEqual(sample);
  });

  it("enforces the size limit on the fallback path", async () => {
    vi.stubGlobal("DecompressionStream", undefined);

    await expect(inflate_zlib(zlibSync(sample), 1000)).rejects.toBeInstanceOf(
      InflatedSizeLimitError,
    );
  });

  it("rejects truncated input on the fallback path", async () => {
    vi.stubGlobal("DecompressionStream", undefined);
    const compressed = zlibSync(sample);

    await expect(
      inflate_zlib(compressed.subarray(0, compressed.length - 6), 1 << 20),
    ).rejects.toThrow();
  });
});
