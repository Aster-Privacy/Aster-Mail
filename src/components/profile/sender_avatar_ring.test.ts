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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { SENDER_CARD_AVATAR_CLASS } from "@/components/profile/sender_profile_card";

describe("sender avatar in profile dropdowns", () => {
  it("has no ring around the avatar", () => {
    expect(SENDER_CARD_AVATAR_CLASS).not.toMatch(/\bring-/);
  });

  it("profile dropdown uses the shared avatar class", () => {
    const source = readFileSync(
      resolve(process.cwd(), "src/components/profile/profile_dropdown.tsx"),
      "utf-8",
    );

    expect(source).toContain("className={SENDER_CARD_AVATAR_CLASS}");
    expect(source).not.toMatch(/ring-black\/5|ring-white\/10/);
  });
});
