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
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { en } from "@/lib/i18n/translations/en";

describe("password warnings", () => {
  it("has no leaked password warning without a check behind it", () => {
    const has_check = existsSync(
      resolve(process.cwd(), "src/services/breach_check.ts"),
    );

    expect(has_check).toBe(false);
    expect(en.auth).not.toHaveProperty("password_breach_warning");
    expect(en.settings).not.toHaveProperty("password_breach_warning");
  });
});
