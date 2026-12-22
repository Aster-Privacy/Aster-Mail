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

import { validate_local_part } from "./validate";

const ROLE_NAMES = ["support", "abuse", "postmaster", "noreply", "no-reply"];

describe("alias name validation", () => {
  it.each(ROLE_NAMES)("leaves %s on the new domain to the server", (name) => {
    expect(validate_local_part(name, "aster.me").valid).toBe(true);
  });

  it.each(ROLE_NAMES)("refuses %s on every other domain", (name) => {
    for (const domain of [undefined, "astermail.org", "aster.cx"]) {
      expect(validate_local_part(name, domain)).toMatchObject({
        valid: false,
        error_key: "errors.alias_not_available",
      });
    }
  });

  it("still checks the format on the new domain", () => {
    expect(validate_local_part("a..b", "aster.me").valid).toBe(false);
    expect(validate_local_part("12345", "aster.me").valid).toBe(false);
  });
});
