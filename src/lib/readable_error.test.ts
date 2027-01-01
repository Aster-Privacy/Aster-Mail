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

import { readable_error } from "@/lib/readable_error";

describe("readable_error", () => {
  it("keeps a message written for people", () => {
    expect(readable_error(new Error("That name is taken"), "Try again")).toBe(
      "That name is taken",
    );
  });

  it("never shows a code fault", () => {
    let caught: unknown;

    try {
      const missing = undefined as unknown as string[];

      [...missing];
    } catch (error) {
      caught = error;
    }

    expect(readable_error(caught, "Try again")).toBe("Try again");
    expect(readable_error(new DOMException("x"), "Try again")).toBe(
      "Try again",
    );
    expect(readable_error("x", "Try again")).toBe("Try again");
    expect(readable_error(new Error(""), "Try again")).toBe("Try again");
  });
});
