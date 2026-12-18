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

import { display_address } from "@/lib/display_address";

describe("display_address", () => {
  it("keeps a plain address as it is", () => {
    expect(display_address("alice@astermail.org")).toEqual({
      text: "alice@astermail.org",
      suspicious: false,
    });
  });

  it("strips direction overrides and flags the address", () => {
    const result = display_address("alice\u202e@gro.liamretsa\u202c");

    expect(result.text).toBe("alice@gro.liamretsa");
    expect(result.suspicious).toBe(true);
  });

  it("strips isolates, marks and zero width characters", () => {
    const result = display_address(
      "\u2066al\u200bice\u2069@aster\u200fmail\u061c.org\ufeff",
    );

    expect(result.text).toBe("alice@astermail.org");
    expect(result.suspicious).toBe(true);
  });

  it("flags look-alike letters from other scripts", () => {
    expect(display_address("\u0430lice@astermail.org").suspicious).toBe(true);
  });
});
