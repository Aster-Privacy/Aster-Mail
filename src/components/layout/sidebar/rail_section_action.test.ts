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
import { describe, expect, it } from "vitest";

import { get_rail_section_action } from "./rail_section_action";

describe("get_rail_section_action", () => {
  it("creates when the section is empty", () => {
    expect(get_rail_section_action(0, false)).toBe("create");
  });

  it("opens the only item", () => {
    expect(get_rail_section_action(1, false)).toBe("open");
    expect(get_rail_section_action(1, true)).toBe("open");
  });

  it("reveals the section when it has several items", () => {
    expect(get_rail_section_action(2, false)).toBe("reveal");
    expect(get_rail_section_action(12, false)).toBe("reveal");
  });

  it("reveals instead of creating while items are still loading", () => {
    expect(get_rail_section_action(0, true)).toBe("reveal");
  });
});
