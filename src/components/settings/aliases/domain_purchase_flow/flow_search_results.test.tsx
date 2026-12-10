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

import { search_purchasable_domains } from "@/services/api/domains";

vi.mock("@/services/api/domains", async (import_original) => ({
  normalize_domain_input: (
    await import_original<typeof import("@/services/api/domains")>()
  ).normalize_domain_input,
  create_domain_checkout: vi.fn(),
  search_purchasable_domains: vi.fn(),
  get_domain_order: vi.fn(async () => ({ data: null })),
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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocked_search = vi.mocked(search_purchasable_domains);

const RESULTS = [
  {
    domain: "example.com",
    available: true,
    price_cents: 1200,
    renewal_price_cents: 1500,
    currency: "USD",
  },
  {
    domain: "example.net",
    available: false,
    price_cents: null,
    renewal_price_cents: null,
    currency: "USD",
  },
  {
    domain: "example.org",
    available: true,
    price_cents: 900,
    renewal_price_cents: 900,
    currency: "USD",
  },
];

let container: HTMLDivElement;
let root: Root;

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

function spotlight() {
  return container.querySelector<HTMLElement>(
    '[data-testid="domain-spotlight"]',
  );
}

describe("domain purchase search results", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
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

  it("leads with the exact domain and lists the other endings with prices", async () => {
    await search_for("example.com");

    expect(mocked_search).toHaveBeenCalledWith("example.com");
    expect(spotlight()?.dataset.state).toBe("available");
    expect(spotlight()?.textContent).toContain("example.com");
    expect(spotlight()?.textContent).toContain("$12");

    const rows = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-testid="domain-price-row"]',
      ),
    );

    expect(rows.map((row) => row.dataset.state)).toEqual([
      "available",
      "taken",
    ]);
    expect(rows[0].textContent).toContain("$9");
    expect(rows[1].textContent).toContain("settings.domain_purchase_taken");
    expect(
      rows[1].querySelector('[data-testid="domain-state-icon-taken"]'),
    ).not.toBeNull();
    expect(rows[0].textContent).toContain("settings.domain_purchase_renews_at");
    expect(
      spotlight()?.querySelector('[data-testid="domain-spotlight-facts"]'),
    ).not.toBeNull();
  });

  it("says when the requested ending is not sold", async () => {
    await search_for("example.zz");

    expect(spotlight()?.dataset.state).toBeUndefined();
    expect(spotlight()?.textContent).toContain(
      "settings.domain_purchase_tld_not_offered",
    );
    expect(
      container.querySelectorAll('[data-testid="domain-price-row"]'),
    ).toHaveLength(3);
  });

  it("moves to checkout with the order summary", async () => {
    await search_for("example.com");

    const continue_button = Array.from(
      spotlight()!.querySelectorAll("button"),
    ).find((node) => node.textContent === "settings.domain_purchase_buy_action");

    await act(async () => {
      continue_button!.click();
    });

    const summary = container.querySelector(
      '[data-testid="domain-order-summary"]',
    );

    expect(summary?.textContent).toContain("example.com");
    expect(summary?.textContent).toContain("settings.domain_purchase_buy");
    const periods = Array.from(
      container.querySelectorAll<HTMLElement>('[role="radio"]'),
    );

    expect(periods).toHaveLength(3);
    for (const period of periods) {
      expect(period.textContent).toContain("settings.domain_purchase_per_year");
    }
  });
  it("shows where the buyer is in the purchase", async () => {
    await search_for("example.com");

    const steps = container.querySelector<HTMLElement>(
      '[data-testid="domain-purchase-steps"]',
    );
    const current = steps?.querySelector('[aria-current="step"]');

    expect(steps?.getAttribute("aria-label")).toBe(
      "settings.domain_purchase_steps_label",
    );
    expect(current?.textContent).toBe("settings.domain_purchase_step_choose");
  });

  it("cleans a pasted web address down to the domain", async () => {
    await search_for("");

    const input = container.querySelector<HTMLInputElement>("input")!;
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
