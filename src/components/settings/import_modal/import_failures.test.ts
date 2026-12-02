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

import { summarize_failures } from "./import_failures";

describe("summarize_failures", () => {
  it("groups failures by cause with counts in a fixed order", () => {
    expect(
      summarize_failures([
        "upload_failed",
        "read_failed",
        "upload_failed",
        "read_failed",
        "read_failed",
      ]),
    ).toEqual([
      { cause: "read_failed", count: 3 },
      { cause: "upload_failed", count: 2 },
    ]);
  });

  it("returns nothing when nothing failed", () => {
    expect(summarize_failures([])).toEqual([]);
  });
});
