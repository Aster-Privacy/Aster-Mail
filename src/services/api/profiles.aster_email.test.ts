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

import { is_aster_email } from "./profiles";

describe("is_aster_email", () => {
  it.each([
    "alice@aster.me",
    "alice@astermail.org",
    "alice@aster.cx",
    "alice@astermail.me",
    "alice@astermail.net",
    "Alice@ASTER.ME",
    "alice@AsterMail.Net",
  ])("recognizes %s", (email) => {
    expect(is_aster_email(email)).toBe(true);
  });

  it.each([
    "alice@example.com",
    "alice@notaster.me",
    "alice@notastermail.org",
    "alice@aster.me.example.com",
    "aster.me@example.com",
    "aster.me",
    "",
  ])("rejects %j", (email) => {
    expect(is_aster_email(email)).toBe(false);
  });
});
