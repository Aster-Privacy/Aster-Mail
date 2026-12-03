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
import { describe, expect, it } from "vitest";

import { array_to_base64 } from "./base64";
import { encode_ratchet_header_ad, encode_u32 } from "./handshake_encoding";

const HEADER = {
  dh_public: array_to_base64(new Uint8Array(65).fill(4)),
  previous_chain_length: 1,
  message_number: 2,
};
const BINDING = array_to_base64(new Uint8Array(32).fill(9));

describe("encode_u32", () => {
  it("encodes in big-endian order", () => {
    expect([...encode_u32(0x01020304)]).toEqual([1, 2, 3, 4]);
    expect([...encode_u32(0xffffffff)]).toEqual([255, 255, 255, 255]);
  });

  it.each([
    ["negative", -1],
    ["too large", 0x100000000],
    ["fractional", 1.5],
    ["not a number", Number.NaN],
  ])("refuses a value that is %s", (_label, value) => {
    expect(() => encode_u32(value)).toThrow(RangeError);
  });
});

describe("ratchet header associated data", () => {
  it("has no associated data for a version 1 header", () => {
    expect(encode_ratchet_header_ad({ ...HEADER, v: 1 })).toBeNull();
  });

  it("encodes version 2 and version 3 headers", () => {
    expect(encode_ratchet_header_ad({ ...HEADER, v: 2 })).toBeInstanceOf(
      Uint8Array,
    );
    expect(
      encode_ratchet_header_ad({ ...HEADER, v: 3, sb: BINDING }),
    ).toBeInstanceOf(Uint8Array);
  });

  it.each([
    ["newer than any known version", { v: 4, sb: BINDING }],
    ["fractional", { v: 2.5 }],
  ])("refuses a header version that is %s", (_label, extra) => {
    expect(() => encode_ratchet_header_ad({ ...HEADER, ...extra })).toThrow(
      "Malformed ratchet header",
    );
  });

  it.each([
    ["missing", undefined],
    ["too short", array_to_base64(new Uint8Array(16).fill(9))],
    ["not canonical", BINDING.replace(/=+$/, "")],
  ])("refuses a version 3 binding that is %s", (_label, sb) => {
    expect(() => encode_ratchet_header_ad({ ...HEADER, v: 3, sb })).toThrow(
      "Malformed ratchet header",
    );
  });
});
