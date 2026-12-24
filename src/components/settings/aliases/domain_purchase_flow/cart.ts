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
import type { DomainSearchResult } from "@/services/api/domains";

import { CART_KEY } from "./purchase_storage";
import { CHECKOUT_MAX_ITEMS, sanitize_checkout_items } from "./shared";

import { ignore_error } from "@/lib/ignore_error";

export { CART_KEY };

export function read_cart(): DomainSearchResult[] {
  try {
    const raw = sessionStorage.getItem(CART_KEY);

    return raw ? sanitize_checkout_items(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

export function write_cart(items: DomainSearchResult[]) {
  try {
    if (items.length === 0) sessionStorage.removeItem(CART_KEY);
    else sessionStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (caught) {
    ignore_error(
      "components/settings/aliases/domain_purchase_flow/cart:write_cart",
      caught,
    );
  }
}

export function cart_limit(server_max: number | null | undefined): number {
  if (typeof server_max !== "number" || !Number.isInteger(server_max)) {
    return 1;
  }

  return Math.min(CHECKOUT_MAX_ITEMS, Math.max(1, server_max));
}

export type cart_toggle = {
  items: DomainSearchResult[];
  full: boolean;
};

export function toggle_cart_item(
  items: DomainSearchResult[],
  item: DomainSearchResult,
  limit: number,
): cart_toggle {
  if (items.some((i) => i.domain === item.domain)) {
    return {
      items: items.filter((i) => i.domain !== item.domain),
      full: false,
    };
  }
  if (sanitize_checkout_items([item]).length === 0) {
    return { items, full: false };
  }
  if (items.length >= limit) return { items, full: true };

  return { items: [...items, item], full: false };
}

export function item_total(item: DomainSearchResult, years: number): number {
  const first = item.price_cents ?? 0;
  const renewal = item.renewal_price_cents ?? first;

  return first + renewal * Math.max(0, years - 1);
}

export function cart_total(items: DomainSearchResult[], years: number): number {
  return items.reduce((sum, item) => sum + item_total(item, years), 0);
}

export function discount_percent(item: DomainSearchResult): number | null {
  const price = item.price_cents;
  const regular = item.renewal_price_cents;

  if (price == null || regular == null || regular <= 0 || price >= regular) {
    return null;
  }
  const percent = Math.round((1 - price / regular) * 100);

  return percent >= 1 ? percent : null;
}
