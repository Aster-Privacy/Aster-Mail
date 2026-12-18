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

import {
  CART_KEY,
  cart_limit,
  cart_total,
  discount_percent,
  item_total,
  read_cart,
  toggle_cart_item,
  write_cart,
} from "./cart";

function item(domain: string, price: number | null, renewal: number | null) {
  return {
    domain,
    available: true,
    price_cents: price,
    renewal_price_cents: renewal,
    currency: "USD",
  };
}

describe("domain cart", () => {
  beforeEach(() => sessionStorage.clear());

  it("clamps the server limit to between one and five", () => {
    expect(cart_limit(undefined)).toBe(1);
    expect(cart_limit(null)).toBe(1);
    expect(cart_limit(2.5)).toBe(1);
    expect(cart_limit(0)).toBe(1);
    expect(cart_limit(-3)).toBe(1);
    expect(cart_limit(3)).toBe(3);
    expect(cart_limit(500)).toBe(5);
  });

  it("adds, removes and refuses past the limit", () => {
    const a = item("a-shop.com", 1200, 1500);
    const b = item("b-shop.com", 900, 900);
    const c = item("c-shop.com", 900, 900);

    let state = toggle_cart_item([], a, 2);

    expect(state.items.map((i) => i.domain)).toEqual(["a-shop.com"]);
    state = toggle_cart_item(state.items, b, 2);
    expect(state.items).toHaveLength(2);
    const over = toggle_cart_item(state.items, c, 2);

    expect(over.full).toBe(true);
    expect(over.items).toHaveLength(2);
    const removed = toggle_cart_item(state.items, a, 2);

    expect(removed.items.map((i) => i.domain)).toEqual(["b-shop.com"]);
    expect(removed.full).toBe(false);
  });

  it("never adds a taken, unpriced or malformed domain", () => {
    expect(
      toggle_cart_item(
        [],
        { ...item("x-shop.com", 900, 900), available: false },
        5,
      ).items,
    ).toHaveLength(0);
    expect(
      toggle_cart_item([], item("x-shop.com", null, null), 5).items,
    ).toHaveLength(0);
    expect(
      toggle_cart_item([], item("<img src=x>.com", 900, 900), 5).items,
    ).toHaveLength(0);
  });

  it("prices the first year then renewals", () => {
    const a = item("a-shop.com", 1200, 1500);

    expect(item_total(a, 1)).toBe(1200);
    expect(item_total(a, 3)).toBe(1200 + 1500 * 2);
    expect(cart_total([a, item("b-shop.com", 900, null)], 2)).toBe(
      1200 + 1500 + 900 + 900,
    );
  });

  it("reports a discount only when the first year is cheaper", () => {
    expect(discount_percent(item("a.com", 3000, 6000))).toBe(50);
    expect(discount_percent(item("a.com", 900, 900))).toBeNull();
    expect(discount_percent(item("a.com", 1500, 1200))).toBeNull();
    expect(discount_percent(item("a.com", 900, null))).toBeNull();
    expect(discount_percent(item("a.com", 999, 1000))).toBeNull();
  });

  it("round-trips through storage and drops tampered entries", () => {
    write_cart([item("a-shop.com", 1200, 1500)]);
    expect(read_cart().map((i) => i.domain)).toEqual(["a-shop.com"]);

    sessionStorage.setItem(
      CART_KEY,
      JSON.stringify([
        item("a-shop.com", 1200, 1500),
        item("javascript:alert(1)", 1, 1),
        { domain: 5 },
        "x",
      ]),
    );
    expect(read_cart().map((i) => i.domain)).toEqual(["a-shop.com"]);

    sessionStorage.setItem(CART_KEY, "{not json");
    expect(read_cart()).toEqual([]);

    write_cart([]);
    expect(sessionStorage.getItem(CART_KEY)).toBeNull();
  });
});
