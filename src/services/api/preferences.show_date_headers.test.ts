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

describe("show_date_headers preference", () => {
  it("is off by default", () => {
    expect(DEFAULT_PREFERENCES.show_date_headers).toBe(false);
  });

  it("stays off for an account that never saved it", () => {
    expect(build_merged_preferences({}, null).show_date_headers).toBe(false);
    expect(
      build_merged_preferences(
        { theme: "dark" },
        { theme: "light" } as unknown as UserPreferences,
      ).show_date_headers,
    ).toBe(false);
  });

  it("turns on only when saved as true", () => {
    expect(
      build_merged_preferences({ show_date_headers: true }, null)
        .show_date_headers,
    ).toBe(true);
    expect(
      build_merged_preferences({ show_date_headers: "yes" }, null)
        .show_date_headers,
    ).toBe(false);
    expect(
      build_merged_preferences(
        {},
        { ...DEFAULT_PREFERENCES, show_date_headers: true },
      ).show_date_headers,
    ).toBe(true);
  });

  it("keeps a saved false over a cached true", () => {
    expect(
      build_merged_preferences(
        { show_date_headers: false },
        { ...DEFAULT_PREFERENCES, show_date_headers: true },
      ).show_date_headers,
    ).toBe(false);
  });
});
