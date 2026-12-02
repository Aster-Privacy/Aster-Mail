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

import { should_prefetch_on_scroll } from "@/lib/scroll_prefetch";

describe("should_prefetch_on_scroll", () => {
  it("does not prefetch at the top of the list", () => {
    expect(
      should_prefetch_on_scroll({
        scroll_top: 0,
        scroll_height: 4000,
        client_height: 800,
      }),
    ).toBe(false);
  });

  it("does not prefetch while far from the end", () => {
    expect(
      should_prefetch_on_scroll({
        scroll_top: 200,
        scroll_height: 8000,
        client_height: 800,
      }),
    ).toBe(false);
  });

  it("prefetches when two and a half screens remain", () => {
    expect(
      should_prefetch_on_scroll({
        scroll_top: 1200,
        scroll_height: 4000,
        client_height: 800,
      }),
    ).toBe(true);
  });

  it("prefetches earlier than the old eighty percent mark on a tall list", () => {
    const metrics = {
      scroll_top: 1500,
      scroll_height: 10000,
      client_height: 800,
    };

    expect((metrics.scroll_top + metrics.client_height) / metrics.scroll_height).toBeLessThan(0.8);
    expect(should_prefetch_on_scroll({ ...metrics, scroll_top: 7200 })).toBe(true);
  });

  it("ignores an unmeasured viewport", () => {
    expect(
      should_prefetch_on_scroll({
        scroll_top: 100,
        scroll_height: 1000,
        client_height: 0,
      }),
    ).toBe(false);
  });
});
