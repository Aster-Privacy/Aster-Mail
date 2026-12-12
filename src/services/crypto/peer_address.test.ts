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

import {
  canonical_peer_address,
  unicode_address_form,
} from "@/services/crypto/peer_address";

describe("canonical peer address", () => {
  it("names one address for every way of writing it", () => {
    for (const spelling of [
      "dana@customer.example",
      "dana@customer.example.",
      "DANA@Customer.Example.",
      "  dana@customer.example  ",
      "<dana@customer.example>",
      "Dana Doe <dana@customer.example.>",
      '"Doe, Dana" <dana@customer.example>',
      "dana@customer\uff0eexample",
      "dana@customer\u3002example",
      "dana@\uff43ustomer.example",
    ]) {
      expect(canonical_peer_address(spelling)).toBe("dana@customer.example");
    }
  });

  it("writes an international domain in its ASCII form", () => {
    expect(canonical_peer_address("dana@b\u00fccher.example")).toBe(
      "dana@xn--bcher-kva.example",
    );
    expect(canonical_peer_address("dana@B\u00dcCHER.example.")).toBe(
      "dana@xn--bcher-kva.example",
    );
    expect(canonical_peer_address("dana@bu\u0308cher.example")).toBe(
      "dana@xn--bcher-kva.example",
    );
    expect(canonical_peer_address("dana@xn--bcher-kva.example")).toBe(
      "dana@xn--bcher-kva.example",
    );
  });

  it("keeps the local part apart from other local parts", () => {
    expect(canonical_peer_address("dana+news@customer.example")).toBe(
      "dana+news@customer.example",
    );
    expect(canonical_peer_address("d.ana@customer.example")).toBe(
      "d.ana@customer.example",
    );
    expect(canonical_peer_address("re\u0301my@customer.example")).toBe(
      "r\u00e9my@customer.example",
    );
  });

  it("refuses an address it cannot name safely", () => {
    for (const spelling of [
      "",
      "dana",
      "@customer.example",
      "dana@",
      "dana@customer.example..",
      "dana@customer..example",
      "dana@.customer.example",
      "dana@customer.example\uff0e\uff0e",
      "dana@custo\u200bmer.example",
      "dana@custo\u00admer.example",
      "da\u200bna@customer.example",
      "dana@customer.example\u202e",
      "dana@news@customer.example",
      "dana@customer.ex%61mple",
      "dana@customer.example/x",
      "dana@customer.example:25",
      "dana@[192.0.2.1]",
      "dana@192.0.2.1",
      "dana@0x7f.1",
      "dana@customer.123",
      "da na@customer.example",
      "dana@customer.example>",
      "<dana@customer.example",
      "Dana <dana@customer.example> x",
      "a <b <dana@customer.example>>",
      "dana@-customer.example",
      "dana@customer-.example",
      `${"a".repeat(250)}@customer.example`,
    ]) {
      expect(canonical_peer_address(spelling)).toBeNull();
    }
  });
});

describe("look-alike at signs", () => {
  it("refuses an address written with one", () => {
    for (const address of [
      "dana\uff20customer.example",
      "dana\ufe6bcustomer.example",
      "dana@customer\uff20example",
      "Dana <dana\uff20customer.example>",
    ]) {
      expect(canonical_peer_address(address)).toBeNull();
    }
  });
});

describe("unicode address form", () => {
  it("writes each ASCII-encoded label in Unicode", () => {
    expect(unicode_address_form("dana@xn--bcher-kva.example")).toBe(
      "dana@b\u00fccher.example",
    );
    expect(
      unicode_address_form("dana@xn--mnchen-3ya.xn--bcher-kva.example"),
    ).toBe("dana@m\u00fcnchen.b\u00fccher.example");
    expect(unicode_address_form("dana@customer.example")).toBe(
      "dana@customer.example",
    );
    expect(unicode_address_form("dana@xn--.example")).toBeNull();
    expect(unicode_address_form("dana@xn--99999999999.example")).toBeNull();
  });
});
