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

import { envelope_source_id } from "./envelope_source";

const STORED = { encrypted_envelope: "envelope", envelope_nonce: "nonce" };

describe("envelope_source_id", () => {
  it("is the same for the same stored envelope", () => {
    expect(envelope_source_id({ ...STORED })).toBe(envelope_source_id(STORED));
    expect(envelope_source_id(STORED)).toMatch(/^[0-9a-f]{64}$/);
  });

  it.each([
    ["ciphertext", { ...STORED, encrypted_envelope: "envelope2" }],
    ["nonce", { ...STORED, envelope_nonce: "nonce2" }],
    [
      "split between nonce and ciphertext",
      { encrypted_envelope: "eenvelope", envelope_nonce: "nonc" },
    ],
  ])("differs for another %s", (_name, stored) => {
    expect(envelope_source_id(stored)).not.toBe(envelope_source_id(STORED));
  });

  it("is not known without a stored envelope", () => {
    expect(envelope_source_id(undefined)).toBeUndefined();
    expect(envelope_source_id(null)).toBeUndefined();
    expect(envelope_source_id({ envelope_nonce: "nonce" })).toBeUndefined();
    expect(
      envelope_source_id({ encrypted_envelope: "", envelope_nonce: "nonce" }),
    ).toBeUndefined();
  });
});
