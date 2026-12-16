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

import { build_merged_preferences, DEFAULT_PREFERENCES } from "./preferences";

describe("inbox_sort_field", () => {
  it("defaults inbox_sort_field to date", () => {
    expect(DEFAULT_PREFERENCES.inbox_sort_field).toBe("date");
  });

  it("keeps a valid inbox_sort_field from the server blob", () => {
    const merged = build_merged_preferences(
      { ...DEFAULT_PREFERENCES, inbox_sort_field: "size" },
      DEFAULT_PREFERENCES,
    );

    expect(merged.inbox_sort_field).toBe("size");
  });

  it("coerces an unknown inbox_sort_field to date", () => {
    const merged = build_merged_preferences(
      { ...DEFAULT_PREFERENCES, inbox_sort_field: "colour" },
      DEFAULT_PREFERENCES,
    );

    expect(merged.inbox_sort_field).toBe("date");
  });

  it("leaves inbox_sort_order untouched by the field", () => {
    const merged = build_merged_preferences(
      {
        ...DEFAULT_PREFERENCES,
        inbox_sort_field: "sender",
        inbox_sort_order: "oldest_first",
      },
      DEFAULT_PREFERENCES,
    );

    expect(merged.inbox_sort_order).toBe("oldest_first");
  });
});
