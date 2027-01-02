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

import { recognize_provider } from "./provider_recognition";

describe("recognize_provider", () => {
  it.each([
    ["a@gmail.com", "gmail"],
    ["a@hotmail.co.uk", "outlook"],
    ["a@yahoo.fr", "yahoo"],
    ["a@me.com", "icloud"],
    ["a@pm.me", "proton"],
    ["a@example.org", "other"],
  ])("matches %s", (address, provider) => {
    expect(recognize_provider(address)?.provider).toBe(provider);
  });

  it("trims spaces, lowercases, and fixes a common typo", () => {
    expect(recognize_provider("  Lucas@GMial.com ")).toEqual({
      provider: "gmail",
      address: "lucas@gmail.com",
      corrected: true,
    });
  });

  it("returns null until a full domain is typed", () => {
    expect(recognize_provider("lucas@gmail")).toBeNull();
    expect(recognize_provider("lucas@gmail.")).toBeNull();
    expect(recognize_provider("")).toBeNull();
  });
});
