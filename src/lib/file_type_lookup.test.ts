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

import { get_type_label } from "./attachment_utils";
import {
  effective_content_type,
  resolved_image_content_type,
} from "./image_content_type";

const OBJECT_MEMBER_NAMES = [
  "constructor",
  "__proto__",
  "toString",
  "valueOf",
  "hasOwnProperty",
];

describe("file type lookups on names from a message", () => {
  it.each(OBJECT_MEMBER_NAMES)("treats %s as an unknown type", (name) => {
    expect(get_type_label(name, "report.bin")).toBe("BIN");
    expect(effective_content_type(name, "report.bin")).toBe(name);
  });

  it("treats the extension constructor as unknown", () => {
    expect(
      resolved_image_content_type({
        content_type: "application/octet-stream",
        filename: "photo.constructor",
      }),
    ).toBeNull();
  });
});
