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
import { CHECKOUT_KEY } from "./shared";

import {
  create_domain_bulk_checkout,
  create_domain_checkout,
} from "@/services/api/domains";
import { open_payment_url } from "@/services/api/billing";

vi.mock("@/services/api/domains", () => ({
  create_domain_checkout: vi.fn(),
  create_domain_bulk_checkout: vi.fn(),
  get_domain_price_list: vi.fn(async () => ({
    data: { prices: [], cart_max: 5 },
  })),
  search_purchasable_domains: vi.fn(async () => ({
    data: { results: [], suggestions: [] },
  })),
  get_domain_order: vi.fn(async () => ({ data: null })),
  format_domain_price: (cents: number | null) => `${cents ?? 0}`,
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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocked_checkout = vi.mocked(create_domain_checkout);
const mocked_open = vi.mocked(open_payment_url);
const mocked_bulk = vi.mocked(create_domain_bulk_checkout);

let container: HTMLDivElement;
let root: Root;

const SHOP = {
  domain: "example-shop.com",
  available: true,
  price_cents: 1200,
  renewal_price_cents: 1500,
  currency: "USD",
};

function seed_draft(items = [SHOP]) {
  sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify({ items, years: 1 }));
}

async function click_buy() {
  await act(async () => {
    root.render(
      <DomainPurchaseFlow on_done={() => {}} on_purchased={() => {}} />,
    );
  });

  const buy = container.querySelector<HTMLButtonElement>(
    '[data-testid="domain-purchase-buy"]',
  );

  expect(buy).not.toBeNull();
  expect(buy!.disabled).toBe(true);

  const agree = container.querySelector<HTMLInputElement>(
    'input[data-testid="domain-purchase-agree"]',
  );

  expect(agree).not.toBeNull();

  await act(async () => {
    agree!.click();
  });

  expect(buy!.disabled).toBe(false);

  await act(async () => {
    buy!.click();
  });
}

describe("domain purchase checkout redirect", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    seed_draft();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    sessionStorage.clear();
  });

  it("keeps buy disabled until the terms are accepted", async () => {
    await act(async () => {
      root.render(
        <DomainPurchaseFlow on_done={() => {}} on_purchased={() => {}} />,
      );
    });

    const buy = container.querySelector<HTMLButtonElement>(
      '[data-testid="domain-purchase-buy"]',
    );

    expect(buy?.disabled).toBe(true);
    expect(
      container.querySelector('[data-testid="domain-purchase-agree-hint"]')
        ?.textContent,
    ).toBe("settings.domain_purchase_agree_required");

    await act(async () => {
      buy!.click();
    });

    expect(mocked_checkout).not.toHaveBeenCalled();
  });

  it("opens an https checkout through the payment url opener", async () => {
    mocked_checkout.mockResolvedValue({
      data: {
        order_id: "order_1",
        checkout_url: "https://checkout.stripe.com/c/pay/cs_test_1",
      },
    } as never);

    await click_buy();

    expect(mocked_open).toHaveBeenCalledWith(
      "https://checkout.stripe.com/c/pay/cs_test_1",
    );
    expect(sessionStorage.getItem("aster_pending_domain_order")).toBe(
      "order_1",
    );
  });

  it("refuses a checkout url that is not https", async () => {
    const before = window.location.href;

    mocked_checkout.mockResolvedValue({
      data: {
        order_id: "order_2",
        checkout_url: "javascript:alert(1)",
      },
    } as never);

    await click_buy();

    expect(mocked_open).not.toHaveBeenCalled();
    expect(window.location.href).toBe(before);
    expect(sessionStorage.getItem("aster_pending_domain_order")).toBeNull();
    expect(container.textContent).toContain("settings.domain_purchase_error");
  });

  it("refuses a plain http checkout url", async () => {
    mocked_checkout.mockResolvedValue({
      data: {
        order_id: "order_3",
        checkout_url: "http://checkout.example.test/pay",
      },
    } as never);

    await click_buy();

    expect(mocked_open).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("aster_pending_domain_order")).toBeNull();
  });
  it("checks out several domains as one bulk order", async () => {
    seed_draft([
      SHOP,
      { ...SHOP, domain: "example-shop.net", price_cents: 900 },
    ]);
    mocked_bulk.mockResolvedValue({
      data: {
        order_ids: ["order_a", "order_b"],
        checkout_url: "https://checkout.stripe.com/c/pay/cs_test_bulk",
      },
    } as never);

    await click_buy();

    expect(mocked_checkout).not.toHaveBeenCalled();
    expect(mocked_bulk).toHaveBeenCalledWith(
      ["example-shop.com", "example-shop.net"],
      1,
      undefined,
      expect.any(Boolean),
    );
    expect(
      container.querySelectorAll('[data-testid="domain-checkout-item"]'),
    ).toHaveLength(2);
    expect(mocked_open).toHaveBeenCalledWith(
      "https://checkout.stripe.com/c/pay/cs_test_bulk",
    );
    expect(sessionStorage.getItem("aster_pending_domain_order")).toBe(
      "order_a",
    );
  });

  it("refuses a bulk checkout with a non https url", async () => {
    seed_draft([SHOP, { ...SHOP, domain: "example-shop.net" }]);
    mocked_bulk.mockResolvedValue({
      data: {
        order_ids: ["order_c"],
        checkout_url: "http://evil.test/pay",
      },
    } as never);

    await click_buy();

    expect(mocked_open).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("aster_pending_domain_order")).toBeNull();
  });

  it("names the domain that was taken in a bulk order", async () => {
    seed_draft([SHOP, { ...SHOP, domain: "example-shop.net" }]);
    mocked_bulk.mockResolvedValue({
      error: "example-shop.net is not available.",
      code: "CONFLICT",
    } as never);

    await click_buy();

    expect(mocked_open).not.toHaveBeenCalled();
    expect(container.textContent).toContain(
      "settings.domain_purchase_error_item_taken",
    );
  });

  it("describes a blocked bulk order as an order", async () => {
    seed_draft([SHOP, { ...SHOP, domain: "example-shop.net" }]);
    mocked_bulk.mockResolvedValue({
      error: "Not allowed.",
      code: "FORBIDDEN",
    } as never);

    await click_buy();

    expect(container.textContent).toContain(
      "settings.domain_purchase_error_order_not_allowed",
    );
  });
});
