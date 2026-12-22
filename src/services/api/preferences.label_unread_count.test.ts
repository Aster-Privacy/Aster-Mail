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

import { build_merged_preferences, DEFAULT_PREFERENCES } from "./preferences";

describe("sidebar_label_unread_count preference", () => {
  it("defaults to off", () => {
    expect(DEFAULT_PREFERENCES.sidebar_label_unread_count).toBe(false);
    expect(build_merged_preferences({}, null).sidebar_label_unread_count).toBe(
      false,
    );
  });

  it.each(["true", 1, null, {}])("treats %j as off", (value) => {
    expect(
      build_merged_preferences({ sidebar_label_unread_count: value }, null)
        .sidebar_label_unread_count,
    ).toBe(false);
  });

  it("survives a save and reload along with keys from other apps", () => {
    const saved = JSON.parse(
      JSON.stringify(
        build_merged_preferences(
          { sidebar_label_unread_count: true, future_app_setting: "kept" },
          null,
        ),
      ),
    );
    const reloaded = build_merged_preferences(saved, null) as unknown as Record<
      string,
      unknown
    >;

    expect(reloaded.sidebar_label_unread_count).toBe(true);
    expect(reloaded.future_app_setting).toBe("kept");
  });

  it("keeps the cached value when an older app dropped the key", () => {
    const merged = build_merged_preferences(
      { theme: "dark" },
      { ...DEFAULT_PREFERENCES, sidebar_label_unread_count: true },
    );

    expect(merged.sidebar_label_unread_count).toBe(true);
  });
});
