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

import { MAX_MIME_BOUNDARY_LENGTH } from "./mime_boundary";

import { extract_boundary } from "@/services/import/mime_utils";
import { inspect_nested_signed_mime } from "@/services/crypto/nested_signed_mime";

function signed_message(boundary: string): Uint8Array {
  return new TextEncoder().encode(
    [
      `Content-Type: multipart/signed; protocol="application/pgp-signature"; boundary="${boundary}"`,
      "",
      `--${boundary}`,
      "Content-Type: text/plain",
      "",
      "hello",
      `--${boundary}`,
      "Content-Type: application/pgp-signature",
      "",
      "-----BEGIN PGP SIGNATURE-----",
      "",
      "abc",
      "-----END PGP SIGNATURE-----",
      `--${boundary}--`,
      "",
    ].join("\r\n"),
  );
}

describe("MIME boundary length", () => {
  const longest = "b".repeat(MAX_MIME_BOUNDARY_LENGTH);
  const too_long = `${longest}b`;

  it("reads a boundary at the limit", () => {
    expect(extract_boundary(`multipart/mixed; boundary="${longest}"`)).toBe(
      longest,
    );
    expect(inspect_nested_signed_mime(signed_message(longest)).kind).toBe(
      "part",
    );
  });

  it("does not split a message on a longer boundary", () => {
    expect(
      extract_boundary(`multipart/mixed; boundary="${too_long}"`),
    ).toBeNull();
    expect(extract_boundary(`multipart/mixed; boundary=${too_long}`)).toBeNull();
    expect(inspect_nested_signed_mime(signed_message(too_long)).kind).toBe(
      "malformed",
    );
  });
});
