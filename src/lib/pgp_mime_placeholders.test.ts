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
import { describe, expect, it } from "vitest";

import {
  is_pgp_mime_placeholder,
  without_pgp_mime_placeholders,
} from "./pgp_mime_placeholders";

function item(filename: string, content_type: string, size_bytes: number) {
  return { filename, content_type, size_bytes };
}

describe("is_pgp_mime_placeholder", () => {
  it("matches the version part and the encrypted payload part", () => {
    expect(
      is_pgp_mime_placeholder(
        item("version.txt", "application/pgp-encrypted", 11),
      ),
    ).toBe(true);
    expect(
      is_pgp_mime_placeholder(
        item("encrypted.asc", "application/octet-stream", 4096),
      ),
    ).toBe(true);
    expect(is_pgp_mime_placeholder(item("Version.TXT", "text/plain", 11))).toBe(
      true,
    );
  });

  it("keeps ordinary files, including a large version.txt", () => {
    expect(
      is_pgp_mime_placeholder(item("report.pdf", "application/pdf", 11)),
    ).toBe(false);
    expect(
      is_pgp_mime_placeholder(item("version.txt", "text/plain", 90_000)),
    ).toBe(false);
    expect(
      is_pgp_mime_placeholder(item("encrypted.asc", "application/pdf", 40)),
    ).toBe(false);
  });

  it("returns the same array when nothing matches", () => {
    const items = [item("a.png", "image/png", 10)];

    expect(without_pgp_mime_placeholders(items)).toBe(items);
  });
});
