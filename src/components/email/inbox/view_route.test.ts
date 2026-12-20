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

import { route_for_view } from "@/components/email/inbox/view_route";

describe("route_for_view", () => {
  it.each([
    ["inbox", "/"],
    ["", "/"],
    ["sent", "/sent"],
    ["all", "/all"],
    ["drafts", "/drafts"],
    ["trash", "/trash"],
    ["folder-abc 1", "/folder/abc%201"],
    ["tag-t1", "/tag/t1"],
  ])("maps %s to %s", (view, route) => {
    expect(route_for_view(view)).toBe(route);
  });
});
