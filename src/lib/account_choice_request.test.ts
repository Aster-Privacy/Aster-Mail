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

import { pick_sign_out_survivor } from "./account_choice_request";

describe("pick_sign_out_survivor", () => {
  it("prefers a linked account over a shared or unlinked one", () => {
    const accounts = [
      { id: "active", device_id: "device_0" },
      { id: "shared", kind: "shared" as const, device_id: "device_1" },
      { id: "unlinked" },
      { id: "linked", device_id: "device_2" },
    ];

    expect(pick_sign_out_survivor(accounts, "active")?.id).toBe("linked");
  });

  it("keeps the saved order when no account has a device link", () => {
    const accounts = [{ id: "active" }, { id: "second" }, { id: "third" }];

    expect(pick_sign_out_survivor(accounts, "active")?.id).toBe("second");
  });

  it("falls back to a shared account and to nothing", () => {
    const shared = { id: "shared", kind: "shared" as const };

    expect(pick_sign_out_survivor([{ id: "active" }, shared], "active")).toBe(
      shared,
    );
    expect(pick_sign_out_survivor([{ id: "active" }], "active")).toBe(
      undefined,
    );
  });
});
