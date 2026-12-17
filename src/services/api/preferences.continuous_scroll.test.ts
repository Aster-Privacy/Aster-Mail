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

import type { UserPreferences } from "./preferences";

import { describe, it, expect } from "vitest";

import { build_merged_preferences, DEFAULT_PREFERENCES } from "./preferences";

describe("inbox_continuous_scroll preference", () => {
  it("is off by default", () => {
    expect(DEFAULT_PREFERENCES.inbox_continuous_scroll).toBe(false);
  });

  it("stays off for an account that never saved it", () => {
    expect(build_merged_preferences({}, null).inbox_continuous_scroll).toBe(
      false,
    );
    expect(
      build_merged_preferences({ theme: "dark" }, {
        theme: "light",
      } as unknown as UserPreferences).inbox_continuous_scroll,
    ).toBe(false);
  });

  it("turns on only when saved as true", () => {
    expect(
      build_merged_preferences({ inbox_continuous_scroll: true }, null)
        .inbox_continuous_scroll,
    ).toBe(true);
    expect(
      build_merged_preferences({ inbox_continuous_scroll: "yes" }, null)
        .inbox_continuous_scroll,
    ).toBe(false);
    expect(
      build_merged_preferences(
        {},
        { ...DEFAULT_PREFERENCES, inbox_continuous_scroll: true },
      ).inbox_continuous_scroll,
    ).toBe(true);
  });

  it("keeps a saved false over a cached true", () => {
    expect(
      build_merged_preferences(
        { inbox_continuous_scroll: false },
        { ...DEFAULT_PREFERENCES, inbox_continuous_scroll: true },
      ).inbox_continuous_scroll,
    ).toBe(false);
  });
});
