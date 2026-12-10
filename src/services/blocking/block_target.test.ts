// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

import { describe, expect, it } from "vitest";

import {
  domain_covers,
  is_unblockable_target,
  normalize_block_input,
  normalize_block_target,
  sha256_hex,
  target_matches_sender,
} from "@/services/blocking/block_target";

describe("normalize_block_target", () => {
  it("trims, strips angle brackets, and lowercases an address", () => {
    expect(normalize_block_target("  <News@Shop.Example>  ")).toEqual({
      value: "news@shop.example",
      is_domain: false,
      domain: "shop.example",
    });
  });

  it("treats a leading @ as a domain", () => {
    expect(normalize_block_target("@Shop.Example")).toEqual({
      value: "shop.example",
      is_domain: true,
      domain: "shop.example",
    });
  });

  it("treats a value without @ as a domain", () => {
    expect(normalize_block_target("shop.example")?.is_domain).toBe(true);
  });

  it("strips trailing dots from the domain", () => {
    expect(normalize_block_target("news@shop.example.")?.value).toBe(
      "news@shop.example",
    );
    expect(normalize_block_target("shop.example..")?.value).toBe(
      "shop.example",
    );
  });

  it("converts a Unicode domain to punycode", () => {
    expect(normalize_block_target("bücher.de")?.value).toBe(
      "xn--bcher-kva.de",
    );
    expect(normalize_block_target("info@BÜCHER.de")?.value).toBe(
      "info@xn--bcher-kva.de",
    );
  });

  it("keeps plus tags", () => {
    expect(normalize_block_target("news+promo@shop.example")?.value).toBe(
      "news+promo@shop.example",
    );
  });

  it("splits at the last @", () => {
    expect(normalize_block_target('"a@b"@shop.example')?.domain).toBe(
      "shop.example",
    );
  });

  it("rejects invalid values", () => {
    expect(normalize_block_target("")).toBeNull();
    expect(normalize_block_target("@")).toBeNull();
    expect(normalize_block_target("news@")).toBeNull();
    expect(normalize_block_target("@localhost")).toBeNull();
    expect(normalize_block_target(`${"a".repeat(250)}.example`)).toBeNull();
    expect(
      normalize_block_target(`${"a".repeat(320)}@shop.example`),
    ).toBeNull();
  });
});

describe("normalize_block_input", () => {
  it("accepts a domain typed with a scheme or a leading @", () => {
    expect(normalize_block_input("https://Shop.Example/", true)?.value).toBe(
      "shop.example",
    );
    expect(normalize_block_input("@shop.example", true)?.value).toBe(
      "shop.example",
    );
  });

  it("refuses a domain in the address field", () => {
    expect(normalize_block_input("shop.example", false)).toBeNull();
  });
});

describe("sha256_hex", () => {
  it("hashes the normalized value", async () => {
    expect(await sha256_hex("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });
});

describe("is_unblockable_target", () => {
  it("refuses Aster system addresses", () => {
    for (const value of [
      "noreply@astermail.org",
      "support@aster.cx",
      "Security@AsterMail.org",
    ]) {
      expect(is_unblockable_target(normalize_block_target(value)!)).toBe(true);
    }
  });

  it("allows other addresses", () => {
    expect(
      is_unblockable_target(normalize_block_target("jane@astermail.org")!),
    ).toBe(false);
    expect(
      is_unblockable_target(normalize_block_target("support@shop.example")!),
    ).toBe(false);
  });
});

describe("matching", () => {
  it("covers a domain and its subdomains only", () => {
    expect(domain_covers("shop.example", "shop.example")).toBe(true);
    expect(domain_covers("shop.example", "mail.shop.example")).toBe(true);
    expect(domain_covers("shop.example", "myshop.example")).toBe(false);
  });

  it("matches senders against a domain block", () => {
    const target = normalize_block_target("@shop.example")!;

    expect(target_matches_sender(target, "a@mail.shop.example")).toBe(true);
    expect(target_matches_sender(target, "a@SHOP.example.")).toBe(true);
    expect(target_matches_sender(target, "a@myshop.example")).toBe(false);
  });

  it("matches plus-tagged senders against an untagged address block", () => {
    const target = normalize_block_target("news@shop.example")!;

    expect(target_matches_sender(target, "News@Shop.example")).toBe(true);
    expect(target_matches_sender(target, "news+123@shop.example")).toBe(true);
    expect(target_matches_sender(target, "news@mail.shop.example")).toBe(
      false,
    );

    const tagged = normalize_block_target("news+abc@shop.example")!;

    expect(target_matches_sender(tagged, "news@shop.example")).toBe(false);
    expect(target_matches_sender(tagged, "news+abc@shop.example")).toBe(true);
  });
});
