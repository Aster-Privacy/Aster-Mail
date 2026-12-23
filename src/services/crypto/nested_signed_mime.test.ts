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
import { expect, it } from "vitest";
import { inspect_nested_signed_mime } from "./nested_signed_mime";

it("reports oversized signed content as unverifiable", () => {
  const signed =
    "Content-Type: multipart/signed; boundary=sign\r\n\r\n" +
    "a".repeat(64 * 1024 * 1024);

  expect(
    inspect_nested_signed_mime(new TextEncoder().encode(signed)).kind,
  ).toBe("malformed");
});
