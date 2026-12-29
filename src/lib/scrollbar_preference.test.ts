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
import { afterEach, describe, expect, it, vi } from "vitest";

import { can_hide_scrollbars, hides_scrollbars } from "./scrollbar_preference";

function pointer(fine: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: fine && query === "(hover: hover) and (pointer: fine)",
    })),
  );
}

describe("hide scroll bars preference", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("keeps scroll bars where a mouse is used, whatever was synced", () => {
    pointer(true);

    expect(can_hide_scrollbars()).toBe(false);
    expect(hides_scrollbars(true)).toBe(false);
  });

  it("honors the preference on touch devices", () => {
    pointer(false);

    expect(hides_scrollbars(true)).toBe(true);
    expect(hides_scrollbars(false)).toBe(false);
  });
});
