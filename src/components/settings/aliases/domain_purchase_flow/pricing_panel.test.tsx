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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  DomainPricingPanel,
  clear_domain_price_cache,
  sort_price_list,
} from "./pricing_panel";
import { clean_tld } from "./shared";

import {
  get_domain_price_list,
  search_purchasable_domains,
} from "@/services/api/domains";

vi.mock("@/services/api/domains", () => ({
  get_domain_price_list: vi.fn(),
  search_purchasable_domains: vi.fn(),
  format_domain_price: (cents: number | null) => `$${(cents ?? 0) / 100}`,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key} ${Object.values(params).join(" ")}` : key,
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocked_prices = vi.mocked(get_domain_price_list);

const entry = (tld: string, cents: number) => ({
  tld,
  price_cents: cents,
  renewal_price_cents: cents,
  currency: "usd",
  whois_privacy: true,
});

let container: HTMLDivElement;
let root: Root;

async function render_panel() {
  await act(async () => {
    root.render(<DomainPricingPanel on_pick={() => {}} />);
  });
}

async function type_filter(value: string) {
  const input = container.querySelector<HTMLInputElement>(
    '[data-testid="domain-pricing-filter"]',
  )!;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

describe("domain pricing panel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_domain_price_cache();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    document.body.removeChild(container);
  });

  it("keeps the sort button as tall as the search field", async () => {
    mocked_prices.mockResolvedValue({
      data: { prices: [entry("com", 1200)], cart_max: 5 },
    } as never);
    await render_panel();

    const height_of = (id: string) =>
      Array.from(
        container.querySelector(`[data-testid="${id}"]`)!.classList,
      ).filter((name) => /^!?h-/.test(name));

    expect(height_of("domain-pricing-filter")).toEqual(["h-11"]);
    expect(height_of("domain-pricing-sort")).toEqual(["!h-11"]);
  });

  it("filters endings and shows an empty state", async () => {
    mocked_prices.mockResolvedValue({
      data: { prices: [entry("com", 1200), entry("io", 3000)], cart_max: 5 },
    } as never);
    await render_panel();

    expect(container.textContent).toContain("com");
    expect(container.textContent).toContain("io");

    await type_filter(".io");
    expect(container.textContent).not.toContain(".com");
    expect(container.textContent).toContain("io");

    await type_filter("zzz");
    expect(container.textContent).toContain(
      "settings.domain_purchase_pricing_empty",
    );
  });

  it("shows only complete, available sample quotes for a missing catalog", async () => {
    mocked_prices.mockResolvedValue({ status: 404 });
    vi.mocked(search_purchasable_domains).mockImplementation(async (name) => {
      const quote = {
        domain: name + ".com",
        price_cents: 1200,
        renewal_price_cents: 1500,
        currency: "usd",
        available: true,
      };

      return {
        data: {
          results: [
            quote,
            { ...quote, domain: name + ".net", available: false },
            { ...quote, domain: name + ".io", renewal_price_cents: null },
            { ...quote, domain: name + ".dev", availability_unknown: true },
          ],
        },
      };
    });

    await render_panel();
    expect(search_purchasable_domains).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain(
      "settings.domain_purchase_sample_prices",
    );
    expect(
      container.querySelectorAll('[data-testid="domain-pricing-row"]'),
    ).toHaveLength(1);
    expect(container.textContent).toContain(".com");
    expect(container.textContent).toContain("$12");
    expect(container.textContent).toContain("$15");
  });

  it.each([401, 403, 429, 500])(
    "preserves error handling for %s",
    async (status) => {
      mocked_prices.mockResolvedValue({ status });
      await render_panel();
      expect(search_purchasable_domains).not.toHaveBeenCalled();
      expect(container.textContent).toContain(
        "settings.domain_purchase_prices_failed",
      );
    },
  );

  it("orders endings by price and by saving", () => {
    const list = [
      { tld: "io", price_cents: 3999, renewal_price_cents: 4999 },
      { tld: "com", price_cents: 1249, renewal_price_cents: 1249 },
      { tld: "xyz", price_cents: 299, renewal_price_cents: 1499 },
    ].map((entry) => ({ ...entry, currency: "USD", whois_privacy: true }));
    const order = (sort: Parameters<typeof sort_price_list>[1]) =>
      sort_price_list(list, sort).map((entry) => entry.tld);

    expect(order("relevance")).toEqual(["io", "com", "xyz"]);
    expect(order("price_low")).toEqual(["xyz", "com", "io"]);
    expect(order("price_high")).toEqual(["io", "com", "xyz"]);
    expect(order("az")).toEqual(["com", "io", "xyz"]);
    expect(order("discount")).toEqual(["xyz", "io", "com"]);
  });

  it("falls back to sample quotes when the catalog is empty", async () => {
    mocked_prices.mockResolvedValue({
      data: { prices: [], cart_max: 5 },
    } as never);
    vi.mocked(search_purchasable_domains).mockResolvedValue({
      data: { results: [] },
    } as never);
    await render_panel();

    expect(search_purchasable_domains).toHaveBeenCalledTimes(1);
  });

  it("keeps the last prices when a later load fails", async () => {
    mocked_prices.mockResolvedValue({
      data: { prices: [entry("com", 1200)], cart_max: 5 },
    } as never);
    await render_panel();
    act(() => root.unmount());
    root = createRoot(container);

    mocked_prices.mockResolvedValue({ status: 500 });
    await render_panel();

    expect(container.textContent).toContain("com");
    expect(container.textContent).not.toContain(
      "settings.domain_purchase_prices_failed",
    );
  });

  it("says when prices fail to load", async () => {
    mocked_prices.mockRejectedValue(new Error("offline"));
    await render_panel();

    expect(container.textContent).toContain(
      "settings.domain_purchase_prices_failed",
    );
  });
});

describe("clean_tld", () => {
  it("accepts a plain ending and rejects anything else", () => {
    expect(clean_tld(".IO")).toBe("io");
    expect(clean_tld("co")).toBe("co");
    expect(clean_tld(null)).toBeNull();
    expect(clean_tld("")).toBeNull();
    expect(clean_tld("<script>")).toBeNull();
    expect(clean_tld("a.b")).toBeNull();
    expect(clean_tld("-io")).toBeNull();
    expect(clean_tld("x".repeat(64))).toBeNull();
  });
});
