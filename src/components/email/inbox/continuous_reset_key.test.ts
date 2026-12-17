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

import { continuous_reset_key } from "./use_continuous_list";

const base = {
  view: "inbox",
  category: "",
  sort_field: "date",
  sort_order: "newest_first",
  active_filter: "all",
  read_filter: "all",
};

describe("continuous_reset_key", () => {
  it.each([
    ["view", "sent"],
    ["category", "updates"],
    ["sort_field", "sender"],
    ["sort_order", "oldest_first"],
    ["active_filter", "attachments"],
    ["read_filter", "unread"],
  ])("changes with %s", (field, value) => {
    expect(continuous_reset_key({ ...base, [field]: value })).not.toBe(
      continuous_reset_key(base),
    );
  });

  it("treats a missing sort as the default", () => {
    expect(
      continuous_reset_key({
        ...base,
        sort_field: undefined,
        sort_order: undefined,
      }),
    ).toBe(continuous_reset_key(base));
  });
});
