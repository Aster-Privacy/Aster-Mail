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

import { pgp_body_source } from "@/utils/email_crypto";

const BLOCK =
  "-----BEGIN PGP MESSAGE-----\n\nwcBMA0abc\n=abcd\n-----END PGP MESSAGE-----";

describe("pgp_body_source", () => {
  it("keeps the text part when it carries the armor", () => {
    expect(pgp_body_source(BLOCK, `<pre>${BLOCK}</pre>`, BLOCK)).toBe(BLOCK);
  });

  it("falls back to the html part when only the html carries the armor", () => {
    const html = `<html><body><pre>${BLOCK}</pre></body></html>`;

    expect(pgp_body_source("Encrypted message", html, "Encrypted message")).toBe(
      html,
    );
  });

  it("stays on the text part when there is no armor anywhere", () => {
    expect(pgp_body_source("hello", "<p>hello</p>", "hello")).toBe("hello");
  });

  it("never replaces a body that was already decrypted from another source", () => {
    const html = `<pre>${BLOCK}</pre>`;

    expect(pgp_body_source("decrypted", html, "original")).toBe("decrypted");
  });

  it("ignores armor that sits inside a quoted reply", () => {
    const html = `<blockquote><pre>${BLOCK}</pre></blockquote>`;

    expect(pgp_body_source("hi", html, "hi")).toBe("hi");
  });
});
