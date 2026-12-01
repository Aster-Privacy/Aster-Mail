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
import { describe, expect, it } from "vitest";

import { count_store_outcome } from "./import_fill";

describe("count_store_outcome", () => {
  it("reports emails the server refused for size apart from other failures", () => {
    expect(
      count_store_outcome(10, {
        stored_count: 6,
        duplicate_count: 1,
        skipped_quota_count: 0,
        too_large_count: 2,
      }),
    ).toEqual({ failed: 1, too_large: 2 });
  });

  it("treats an older server without the size field as before", () => {
    expect(
      count_store_outcome(4, {
        stored_count: 3,
        duplicate_count: 0,
        skipped_quota_count: 0,
      }),
    ).toEqual({ failed: 1, too_large: 0 });
  });
});
