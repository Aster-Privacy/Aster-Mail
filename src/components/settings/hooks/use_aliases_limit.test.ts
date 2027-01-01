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

import { known_alias_limit } from "./use_aliases";

describe("known alias limit", () => {
  it("uses the limit that came with the list", () => {
    expect(known_alias_limit(5, 15)).toBe(5);
    expect(known_alias_limit(-1, 15)).toBe(-1);
  });

  it("keeps the limit already known when the list has none", () => {
    expect(known_alias_limit(undefined, 15)).toBe(15);
  });
});
