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

import { first_signed_in_account_id } from "./default_account";

describe("first_signed_in_account_id", () => {
  it("returns the personal account that was signed in first", () => {
    expect(
      first_signed_in_account_id([
        { id: "b", added_at: 20 },
        { id: "a", added_at: 10 },
        { id: "c", added_at: 30 },
      ]),
    ).toBe("a");
  });

  it("ignores shared mailboxes", () => {
    expect(
      first_signed_in_account_id([
        { id: "s", added_at: 1, kind: "shared" },
        { id: "p", added_at: 5, kind: "personal" },
      ]),
    ).toBe("p");
  });

  it("returns null without a personal account", () => {
    expect(first_signed_in_account_id([])).toBeNull();
    expect(
      first_signed_in_account_id([{ id: "s", added_at: 1, kind: "shared" }]),
    ).toBeNull();
  });
});
