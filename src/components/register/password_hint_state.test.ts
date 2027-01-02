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

import { get_password_hint } from "@/components/register/password_hint_state";

describe("get_password_hint", () => {
  it("names only the next missing requirement", () => {
    expect(get_password_hint("", "")).toBe("intro");
    expect(get_password_hint("aster2024", "")).toBe("length");
    expect(get_password_hint("asterasteraster", "")).toBe("case");
    expect(get_password_hint("Asterasteraster", "")).toBe("number");
  });

  it("points out characters that sign-up refuses", () => {
    expect(
      get_password_hint("Asterast\u00e9raster1", "Asterast\u00e9raster1"),
    ).toBe("characters");
  });

  it("stays quiet about a mismatch while the confirmation is still typed", () => {
    expect(get_password_hint("Asterasteraster1", "")).toBe("confirm");
    expect(get_password_hint("Asterasteraster1", "Aster")).toBe("confirm");
    expect(get_password_hint("Asterasteraster1", "Astor")).toBe("mismatch");
    expect(get_password_hint("Asterasteraster1", "Asterasteraster1")).toBe(
      "good",
    );
  });
});
