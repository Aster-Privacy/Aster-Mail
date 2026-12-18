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

import {
  canonical_recovery_code,
  caret_after_format,
  format_recovery_code_typing,
} from "./recovery_code_input";

describe("format_recovery_code_typing", () => {
  it.each([
    ["", ""],
    ["a", "A"],
    ["ast", "AST"],
    ["aster", "ASTER"],
    ["aster-", "ASTER"],
    ["asterk", "ASTER-K"],
    ["ASTER-K7Q2-M9XP-4RTW-8HNC", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    ["aster k7q2 m9xp 4rtw 8hnc", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    ["k7q2m9xp4rtw8hnc", "K7Q2-M9XP-4RTW-8HNC"],
    ["K7Q2", "K7Q2"],
    ["K7Q2M", "K7Q2-M"],
    ["ASTER-K7Q2-M9XP-4RTW-8HNCZZZ", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    [" aster—k7q2_m9xp.4rtw/8hnc ", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
  ])("formats %j as %j", (raw, expected) => {
    expect(format_recovery_code_typing(raw)).toBe(expected);
  });
});

describe("canonical_recovery_code", () => {
  it.each([
    ["ASTER-K7Q2-M9XP-4RTW-8HNC", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    ["aster-k7q2-m9xp-4rtw-8hnc", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    ["K7Q2-M9XP-4RTW-8HNC", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    ["k7q2 m9xp 4rtw 8hnc", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
    ["ASTER-K7Q2-M9XP-4RTW", "ASTER-K7Q2-M9XP-4RTW"],
    ["K7Q2M9XP4RTW", "ASTER-K7Q2-M9XP-4RTW"],
    ["ASTERK7Q2M9XP4RTW8HNC", "ASTER-K7Q2-M9XP-4RTW-8HNC"],
  ])("reads %j as %j", (raw, expected) => {
    expect(canonical_recovery_code(raw)).toBe(expected);
  });

  it.each(["", "ASTER", "ASTER-K7Q2", "K7Q2-M9XP-4RT", "ASTER-K7Q2-M9XP-4RTW-8HN", "ASTE-RK7Q-2M9X-P4RT"])(
    "rejects the incomplete code %j",
    (raw) => {
      expect(canonical_recovery_code(raw)).toBeNull();
    },
  );
});

describe("caret_after_format", () => {
  it("keeps the caret after the character the user typed", () => {
    expect(caret_after_format("K7Q2M", 5, "K7Q2-M")).toBe(6);
    expect(caret_after_format("K7Q2-M9", 3, "K7Q2-M9")).toBe(3);
    expect(caret_after_format("K7XQ2-M9", 3, "K7XQ-2M9")).toBe(3);
  });

  it("places the caret at the start when nothing precedes it", () => {
    expect(caret_after_format("-K7Q2", 1, "K7Q2")).toBe(0);
  });
});
