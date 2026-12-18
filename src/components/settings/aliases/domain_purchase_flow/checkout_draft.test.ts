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
import { describe, it, expect, beforeEach } from "vitest";

import { CHECKOUT_KEY, read_checkout_draft } from "./shared";

function seed(value: unknown) {
  sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify(value));
}

const valid = {
  domain: "example-shop.com",
  available: true,
  price_cents: 1200,
  renewal_price_cents: 1500,
  currency: "USD",
};

describe("read_checkout_draft", () => {
  beforeEach(() => sessionStorage.clear());

  it("restores a well formed draft", () => {
    seed({ selected: valid, years: 2 });

    expect(read_checkout_draft()).toEqual({ items: [valid], years: 2 });
  });

  it("ignores a draft whose domain is not a string", () => {
    seed({ selected: { ...valid, domain: 42 }, years: 1 });

    expect(read_checkout_draft()).toBeNull();
  });

  it("ignores a draft whose domain is not a hostname", () => {
    seed({ selected: { ...valid, domain: "<img src=x>.com" }, years: 1 });

    expect(read_checkout_draft()).toBeNull();
  });

  it("ignores a draft for a domain that is not available", () => {
    seed({ selected: { ...valid, available: false }, years: 1 });

    expect(read_checkout_draft()).toBeNull();
  });

  it("ignores a draft with a negative or missing price", () => {
    seed({ selected: { ...valid, price_cents: -5 }, years: 1 });
    expect(read_checkout_draft()).toBeNull();

    seed({ selected: { ...valid, price_cents: null }, years: 1 });
    expect(read_checkout_draft()).toBeNull();
  });

  it("falls back to one year for a fractional or out of range term", () => {
    seed({ selected: valid, years: 1.5 });
    expect(read_checkout_draft()?.years).toBe(1);

    seed({ selected: valid, years: 9 });
    expect(read_checkout_draft()?.years).toBe(1);
  });

  it("ignores malformed JSON", () => {
    sessionStorage.setItem(CHECKOUT_KEY, "{not json");

    expect(read_checkout_draft()).toBeNull();
  });

  it("restores a multi domain draft and drops bad or duplicate entries", () => {
    const other = { ...valid, domain: "example-shop.net" };

    seed({
      items: [valid, other, valid, { ...valid, domain: "<b>.com" }],
      years: 1,
    });

    expect(read_checkout_draft()?.items.map((i) => i.domain)).toEqual([
      "example-shop.com",
      "example-shop.net",
    ]);
  });

  it("keeps at most five domains in a draft", () => {
    seed({
      items: Array.from({ length: 8 }, (_, i) => ({
        ...valid,
        domain: `shop-${i}.com`,
      })),
      years: 1,
    });

    expect(read_checkout_draft()?.items).toHaveLength(5);
  });
});
