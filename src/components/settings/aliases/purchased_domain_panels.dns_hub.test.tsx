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
import { MemoryRouter } from "react-router-dom";

import { PurchasedDnsPanel, expires_soon } from "./purchased_domain_panels";

import {
  list_domain_orders,
  list_domains,
  type DomainOrder,
} from "@/services/api/domains";

vi.mock("@/services/api/domains", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/domains")>()),
  list_domain_orders: vi.fn(),
  list_domains: vi.fn(),
  set_domain_auto_renew: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const DAY = 24 * 60 * 60 * 1000;

function make_order(overrides: Partial<DomainOrder> = {}): DomainOrder {
  return {
    id: "o1",
    domain: "lumenfield.net",
    status: "complete",
    order_type: "registration",
    fulfillment_step: null,
    years: 1,
    price_cents: 1200,
    currency: "USD",
    custom_domain_id: "d-owned",
    expires_at: new Date(Date.now() + 300 * DAY).toISOString(),
    last_error: null,
    created_at: new Date().toISOString(),
    payment_provider: "stripe",
    auto_renew: true,
    auto_renew_available: true,
    ...overrides,
  };
}

const mocked_orders = vi.mocked(list_domain_orders);
const mocked_domains = vi.mocked(list_domains);

let container: HTMLDivElement;
let root: Root;

async function render_panel() {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <PurchasedDnsPanel on_buy={() => {}} />
      </MemoryRouter>,
    );
  });
}

function by_test_id(id: string) {
  return container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
}

function button_with(text: string) {
  return Array.from(container.querySelectorAll("button")).find((b) =>
    b.textContent?.includes(text),
  );
}

describe("DNS hub", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    mocked_orders.mockResolvedValue({
      data: { orders: [make_order()] },
    } as never);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("flags a domain that expires within 30 days without auto-renew", () => {
    const soon = new Date(Date.now() + 10 * DAY).toISOString();

    expect(
      expires_soon(make_order({ expires_at: soon, auto_renew: false })),
    ).toBe(true);
    expect(
      expires_soon(make_order({ expires_at: soon, auto_renew: true })),
    ).toBe(false);
    expect(expires_soon(make_order({ auto_renew: false }))).toBe(false);
    expect(
      expires_soon(make_order({ expires_at: "not a date", auto_renew: false })),
    ).toBe(false);
  });

  it("lists only domains bought in the app", async () => {
    await render_panel();

    const text = container.textContent ?? "";

    expect(text).toContain("lumenfield.net");
    expect(mocked_domains).not.toHaveBeenCalled();
    expect(text).not.toContain("settings.domain_dns_connect_domain");
    expect(text).not.toContain("settings.domain_dns_connected_title");
    expect(by_test_id("dns-hub-expires-soon")).toBeNull();
  });

  it("stacks the actions under the domain so they never crowd the text", async () => {
    await render_panel();

    expect(container.querySelector(".aster_island_row_stacked")).not.toBeNull();
  });

  it("offers only buying when there are no domains", async () => {
    mocked_orders.mockResolvedValue({ data: { orders: [] } } as never);
    await render_panel();

    expect(button_with("settings.domain_purchase_title")).toBeDefined();
    expect(container.textContent).not.toContain(
      "settings.domain_dns_connect_domain",
    );
  });

  it("warns about a purchased domain that is about to lapse", async () => {
    mocked_orders.mockResolvedValue({
      data: {
        orders: [
          make_order({
            auto_renew: false,
            expires_at: new Date(Date.now() + 5 * DAY).toISOString(),
          }),
        ],
      },
    } as never);
    await render_panel();

    expect(by_test_id("dns-hub-expires-soon")).not.toBeNull();
    expect(button_with("settings.domain_purchase_renew")).toBeDefined();
  });

  it("filters a long list and says when nothing matches", async () => {
    mocked_orders.mockResolvedValue({
      data: {
        orders: Array.from({ length: 6 }, (_, i) =>
          make_order({ id: `o${i}`, domain: `site-${i}.com` }),
        ),
      },
    } as never);
    await render_panel();

    const input = by_test_id("dns-hub-filter") as HTMLInputElement;

    expect(input).not.toBeNull();
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )?.set;

    await act(async () => {
      setter?.call(input, "zzz");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });

    expect(container.textContent).toContain("settings.domain_dns_filter_empty");
  });

  it("shows a warning when the order list request fails", async () => {
    mocked_orders.mockRejectedValue(new Error("offline"));
    await render_panel();

    expect(container.textContent).toContain(
      "settings.domain_purchase_orders_error",
    );
  });
});
