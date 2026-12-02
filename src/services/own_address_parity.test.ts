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
import { describe, expect, it } from "vitest";

import { canonical_address_form } from "@/services/crypto/address_identity_entry";

describe("own address normalization parity", () => {
  it("matches the server vectors on shared domains", () => {
    expect(canonical_address_form("A.B+tag@astermail.org")).toBe(
      "ab@astermail.org",
    );
    expect(canonical_address_form("x.y@REALIASED.me")).toBe("xy@realiased.me");
  });

  it("keeps dots on custom domains and strips only the plus tag", () => {
    expect(canonical_address_form("a.b@custom.example")).toBe(
      "a.b@custom.example",
    );
    expect(canonical_address_form("a.b+x@custom.example")).toBe(
      "a.b@custom.example",
    );
  });

  it("does not collide look-alikes on a custom domain", () => {
    expect(canonical_address_form("a.b@custom.example")).not.toBe(
      canonical_address_form("ab@custom.example"),
    );
    expect(canonical_address_form("ab@astermail.org")).not.toBe(
      canonical_address_form("ab@astermail.org.evil.example"),
    );
  });

  it("returns nothing for malformed input", () => {
    expect(canonical_address_form("")).toBe("");
    expect(canonical_address_form("no-at-sign")).toBe("");
    expect(canonical_address_form("+tag@astermail.org")).toBe("");
  });
});
