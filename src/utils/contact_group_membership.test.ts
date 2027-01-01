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

import { build_group_membership_map } from "@/utils/contact_group_membership";

describe("build_group_membership_map", () => {
  it("treats a missing list as no groups", () => {
    expect(build_group_membership_map(undefined).size).toBe(0);
  });

  it("collects the groups of each contact", () => {
    const map = build_group_membership_map([
      { contact_id: "a", group_id: "x" },
      { contact_id: "a", group_id: "y" },
    ] as Parameters<typeof build_group_membership_map>[0]);

    expect(map.get("a")).toEqual(["x", "y"]);
  });
});
