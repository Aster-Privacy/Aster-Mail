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

import { lookup_parts } from "@/services/crypto/recipient_lookup_parts";

describe("lookup_parts", () => {
  it("keeps the full address as the pin id and lowercases it", () => {
    expect(lookup_parts(" Alice@AsterMail.org ")).toEqual({
      pin_id: "alice@astermail.org",
      username: "alice",
    });
  });

  it("drops a plus tag from the username but not from the pin id", () => {
    expect(lookup_parts("Alice+News@astermail.org")).toEqual({
      pin_id: "alice+news@astermail.org",
      username: "alice",
    });
  });

  it("keeps a local part that starts with a plus sign", () => {
    expect(lookup_parts("+x@astermail.org").username).toBe("+x");
  });

  it("returns an empty username for an empty address", () => {
    expect(lookup_parts("  ")).toEqual({ pin_id: "", username: "" });
  });
});
