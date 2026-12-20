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

import { restore_deferred_compose_images } from "./compose_deferred_markup";

describe("restore_deferred_compose_images allowlist", () => {
  it("restores allowlisted loading attributes and drops unallowlisted ones", () => {
    const html =
      '<img data-aster-deferred-src="https://example.com/a.png" data-aster-deferred-onerror="alert(1)" data-aster-deferred-onload="alert(2)" alt="x">';
    const restored = restore_deferred_compose_images(html);

    expect(restored).toContain('src="https://example.com/a.png"');
    expect(restored).not.toContain("onerror");
    expect(restored).not.toContain("onload");
    expect(restored).not.toContain("data-aster-deferred-");
  });

  it("drops standalone unallowlisted data-aster-deferred-* attributes", () => {
    const html = '<div data-aster-deferred-onclick="alert(1)">hi</div>';
    const restored = restore_deferred_compose_images(html);

    expect(restored).toBe("<div>hi</div>");
  });
});
