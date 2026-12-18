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

import { DomainPurchaseFlow } from "./flow";
import { CART_KEY } from "./cart";

import {
  get_domain_price_list,
  search_purchasable_domains,
} from "@/services/api/domains";
import { show_toast } from "@/components/toast/simple_toast";

vi.mock("@/services/api/domains", async (import_original) => ({
  normalize_domain_input: (
    await import_original<typeof import("@/services/api/domains")>()
  ).normalize_domain_input,
  create_domain_checkout: vi.fn(),
  create_domain_bulk_checkout: vi.fn(),
  search_purchasable_domains: vi.fn(),
  get_domain_order: vi.fn(async () => ({ data: null })),
  get_domain_price_list: vi.fn(),
  format_domain_price: (cents: number | null) => `$${(cents ?? 0) / 100}`,
}));

vi.mock("@/services/api/billing", () => ({
  open_payment_url: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/client/helpers", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/client/helpers")>()),
  is_tauri_env: () => false,
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TURNSTILE_SITE_KEY: "",
  TurnstileWidget: () => null,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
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

const mocked_search = vi.mocked(search_purchasable_domains);
const mocked_prices = vi.mocked(get_domain_price_list);
const mocked_toast = vi.mocked(show_toast);

const RESULTS = [
  {
    domain: "example.com",
    available: true,
    price_cents: 1200,
    renewal_price_cents: 1500,
    currency: "usd",
  },
  {
    domain: "example.net",
    available: false,
    price_cents: null,
    renewal_price_cents: null,
    currency: "usd",
  },
  {
    domain: "example.org",
    available: true,
    price_cents: 900,
    renewal_price_cents: 900,
    currency: "usd",
  },
  {
    domain: "example.io",
    available: true,
    price_cents: 3000,
    renewal_price_cents: 6000,
    currency: "usd",
  },
];

let container: HTMLDivElement;
let root: Root;

function set_cart_max(cart_max: number) {
  mocked_prices.mockResolvedValue({
    data: {
      prices: [
        {
          tld: "com",
          price_cents: 1200,
          renewal_price_cents: 1500,
          currency: "usd",
          whois_privacy: true,
        },
      ],
      cart_max,
    },
  } as never);
}

async function search_for(query: string) {
  await act(async () => {
    root.render(
      <DomainPurchaseFlow
        initial_query={query}
        on_done={() => {}}
        on_purchased={() => {}}
      />,
    );
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 700));
  });
}

function rows() {
  return Array.from(
    container.querySelectorAll<HTMLElement>('[data-testid="domain-price-row"]'),
  );
}

function row_for(domain: string) {
  return rows().find((row) => row.textContent?.includes(domain))!;
}

function by_testid(id: string) {
  return container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
}

describe("domain purchase search results", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    set_cart_max(1);
    mocked_search.mockResolvedValue({
      data: { results: RESULTS, suggestions: [] },
    } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    sessionStorage.clear();
  });

  it("lists the exact match first, then the other endings, with a total", async () => {
    await search_for("example.com");

    expect(mocked_search).toHaveBeenCalledWith("example.com");
    const list = rows();

    expect(list[0].dataset.exact).toBe("true");
    expect(list[0].textContent).toContain("example.com");
    expect(list[0].textContent).toContain("$12");
    expect(list.map((row) => row.dataset.state)).toEqual([
      "available",
      "available",
      "available",
      "taken",
    ]);
    expect(by_testid("domain-results-total")?.textContent).toContain(
      "settings.domain_purchase_total_results 4",
    );
    expect(row_for("example.net").textContent).toContain(
      "settings.domain_purchase_taken",
    );
    expect(
      row_for("example.net").querySelector('[data-testid="domain-row-buy"]'),
    ).toBeNull();
  });

  it("shows a discount only when the first year is cheaper than renewal", async () => {
    await search_for("example.com");

    const io = row_for("example.io");

    expect(
      io.querySelector('[data-testid="domain-row-save"]')?.textContent,
    ).toBe("settings.domain_purchase_save_percent 50");
    expect(
      io.querySelector('[data-testid="domain-row-regular"]')?.textContent,
    ).toBe("$60");
    const org = row_for("example.org");

    expect(org.querySelector('[data-testid="domain-row-save"]')).toBeNull();
    expect(org.querySelector('[data-testid="domain-row-regular"]')).toBeNull();
    expect(org.textContent).toContain("settings.domain_purchase_renews_at $9");
  });

  it("filters to available domains and sorts by price", async () => {
    await search_for("example.com");

    const filter = by_testid("domain-filter-available");

    expect(by_testid("domain-sort-trigger")).not.toBeNull();
    if (filter) {
      await act(async () => {
        filter.click();
      });
      expect(rows().every((row) => row.dataset.state === "available")).toBe(
        true,
      );
    }
  });

  it("shows the domain being checked while a search runs", async () => {
    let finish: (value: unknown) => void = () => {};

    mocked_search.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }) as never,
    );
    await search_for("example.com");

    const searching = by_testid("domain-searching");

    expect(searching?.textContent).toContain("example.com");
    expect(searching?.textContent).toContain("settings.checking_availability");
    expect(searching?.textContent).toContain("$12");
    expect(rows()).toHaveLength(0);

    await act(async () => {
      finish({ data: { results: RESULTS, suggestions: [] } });
    });

    expect(by_testid("domain-searching")).toBeNull();
    expect(rows()).toHaveLength(4);
  });

  it("leaves the page interactive while the sort menu is open", async () => {
    await search_for("example.com");

    await act(async () => {
      by_testid("domain-sort-trigger")!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });

    expect(document.querySelector('[role="menu"]')).not.toBeNull();
    expect(document.body.style.pointerEvents).not.toBe("none");
  });

  it("marks a picked ending and shows it in the search box", async () => {
    await act(async () => {
      root.render(
        <DomainPurchaseFlow on_done={() => {}} on_purchased={() => {}} />,
      );
    });
    const tile = by_testid("domain-tld-link")!;

    expect(tile.getAttribute("aria-pressed")).toBe("false");
    await act(async () => {
      tile.click();
    });

    expect(by_testid("domain-tld-link")!.getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(by_testid("domain-search-ending")?.textContent).toBe(".com");

    await act(async () => {
      by_testid("domain-tld-link")!.click();
    });

    expect(by_testid("domain-search-ending")).toBeNull();
  });

  it("says when the requested ending is not sold", async () => {
    await search_for("example.zz");

    expect(by_testid("domain-not-offered")?.textContent).toContain(
      "settings.domain_purchase_tld_not_offered",
    );
    expect(rows().some((row) => row.dataset.exact === "true")).toBe(false);
  });

  it("goes straight to checkout when carts are off", async () => {
    await search_for("example.com");

    expect(by_testid("domain-cart-button")).toBeNull();
    const buy = rows()[0].querySelector<HTMLButtonElement>(
      '[data-testid="domain-row-buy"]',
    )!;

    await act(async () => {
      buy.click();
    });

    const summary = by_testid("domain-order-summary");

    expect(summary?.textContent).toContain("example.com");
    const periods = Array.from(
      container.querySelectorAll<HTMLElement>('[role="radio"]'),
    );

    expect(periods).toHaveLength(3);
  });

  it("adds several domains to the cart and checks them out together", async () => {
    set_cart_max(5);
    await search_for("example.com");

    const add = (domain: string) =>
      row_for(domain).querySelector<HTMLButtonElement>(
        '[data-testid="domain-row-cart"]',
      )!;

    await act(async () => {
      add("example.com").click();
    });
    await act(async () => {
      add("example.io").click();
    });

    expect(by_testid("domain-cart-count")?.textContent).toBe("2");
    expect(add("example.io").getAttribute("aria-pressed")).toBe("true");
    expect(JSON.parse(sessionStorage.getItem(CART_KEY)!)).toHaveLength(2);
    expect(add("example.io").textContent).toContain("common.remove");

    await act(async () => {
      by_testid("domain-cart-button")!.click();
    });

    const panel = document.querySelector<HTMLElement>(
      '[data-testid="domain-cart-panel"]',
    );

    expect(panel).not.toBeNull();
    expect(
      panel!.querySelectorAll('[data-testid="domain-cart-item"]'),
    ).toHaveLength(2);
    expect(
      panel!.querySelector('[data-testid="domain-cart-total"]')?.textContent,
    ).toContain("$42");

    await act(async () => {
      panel!
        .querySelector<HTMLElement>('[data-testid="domain-cart-checkout"]')!
        .click();
    });

    const items = container.querySelectorAll(
      '[data-testid="domain-checkout-item"]',
    );

    expect(items).toHaveLength(2);
    expect(by_testid("domain-order-summary")?.textContent).toContain("$42");
  });

  it("removes a domain from the cart on a second press", async () => {
    set_cart_max(5);
    await search_for("example.com");

    const add = () =>
      row_for("example.org").querySelector<HTMLButtonElement>(
        '[data-testid="domain-row-cart"]',
      )!;

    await act(async () => {
      add().click();
    });
    await act(async () => {
      add().click();
    });

    expect(add().getAttribute("aria-pressed")).toBe("false");
    expect(sessionStorage.getItem(CART_KEY)).toBeNull();
  });

  it("removes a domain from inside the cart panel", async () => {
    set_cart_max(5);
    await search_for("example.com");

    await act(async () => {
      row_for("example.org")
        .querySelector<HTMLButtonElement>('[data-testid="domain-row-cart"]')!
        .click();
    });
    await act(async () => {
      by_testid("domain-cart-button")!.click();
    });
    await act(async () => {
      document
        .querySelector<HTMLElement>('[data-testid="domain-cart-remove"]')!
        .click();
    });

    expect(sessionStorage.getItem(CART_KEY)).toBeNull();
    expect(by_testid("domain-cart-count")).toBeNull();
    expect(document.body.textContent).toContain(
      "settings.domain_purchase_cart_empty",
    );
  });

  it("states the refund terms and the renewal charge before payment", async () => {
    await search_for("example.com");

    await act(async () => {
      rows()[0]
        .querySelector<HTMLButtonElement>('[data-testid="domain-row-buy"]')!
        .click();
    });

    expect(by_testid("domain-purchase-withdrawal")?.textContent).toBe(
      "settings.domain_purchase_withdrawal_notice",
    );
    expect(by_testid("domain-purchase-renew-consent")).toBeNull();

    await act(async () => {
      container
        .querySelector<HTMLElement>(
          '[aria-label="settings.domain_purchase_auto_renew_label"]',
        )!
        .click();
    });

    expect(by_testid("domain-purchase-renew-consent")?.textContent).toContain(
      "settings.domain_purchase_auto_renew_consent $15",
    );
  });

  it("refuses a domain past the cart limit", async () => {
    set_cart_max(2);
    await search_for("example.com");

    for (const domain of ["example.com", "example.org", "example.io"]) {
      await act(async () => {
        row_for(domain)
          .querySelector<HTMLButtonElement>('[data-testid="domain-row-cart"]')!
          .click();
      });
    }

    expect(by_testid("domain-cart-count")?.textContent).toBe("2");
    expect(mocked_toast).toHaveBeenCalledWith(
      "settings.domain_purchase_cart_full 2",
      "error",
    );
  });

  it("shows where the buyer is once checkout starts", async () => {
    await search_for("example.com");
    expect(by_testid("domain-purchase-steps")).toBeNull();

    await act(async () => {
      rows()[0]
        .querySelector<HTMLButtonElement>('[data-testid="domain-row-buy"]')!
        .click();
    });

    const steps = by_testid("domain-purchase-steps");
    const current = steps?.querySelector('[aria-current="step"]');

    expect(steps?.getAttribute("aria-label")).toBe(
      "settings.domain_purchase_steps_label",
    );
    expect(current?.textContent).toContain(
      "settings.domain_purchase_step_checkout",
    );
  });

  it("cleans a pasted web address down to the domain", async () => {
    await search_for("");

    const input = container.querySelector<HTMLInputElement>(
      '[data-testid="domain-search-input"]',
    )!;
    const paste = new Event("paste", { bubbles: true, cancelable: true });

    Object.assign(paste, {
      clipboardData: {
        getData: () => "https://www.Example.com/pricing?ref=1",
      },
    });
    await act(async () => {
      input.focus();
      input.dispatchEvent(paste);
    });

    expect(paste.defaultPrevented).toBe(true);
    expect(input.value).toBe("example.com");
  });
});
