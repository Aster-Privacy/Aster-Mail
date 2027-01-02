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

import { to_finish_path } from "@/components/register/hooks/finish_path";

describe("to_finish_path", () => {
  it("keeps the import page after a refresh", () => {
    expect(to_finish_path("/settings/import")).toBe("/settings/import");
  });

  it("falls back to the inbox for anything unknown", () => {
    expect(to_finish_path("https://example.com")).toBe("/");
    expect(to_finish_path("/settings/unknown")).toBe("/");
    expect(to_finish_path(null)).toBe("/");
  });
});
