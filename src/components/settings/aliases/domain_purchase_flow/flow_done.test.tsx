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

import { get_domain_order } from "@/services/api/domains";

vi.mock("@/services/api/domains", async (import_original) => ({
  normalize_domain_input: (
    await import_original<typeof import("@/services/api/domains")>()
  ).normalize_domain_input,
  create_domain_checkout: vi.fn(),
  create_domain_bulk_checkout: vi.fn(),
  get_domain_price_list: vi.fn(async () => ({ data: null })),
  search_purchasable_domains: vi.fn(),
  get_domain_order: vi.fn(),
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

const mocked_order = vi.mocked(get_domain_order);

function order(status: string) {
  return {
    id: "o1",
    domain: "lumenfield.net",
    status,
    order_type: "registration",
    fulfillment_step: null,
    years: 1,
    price_cents: 1200,
    currency: "USD",
    custom_domain_id: "d1",
    expires_at: "2027-12-09T00:00:00Z",
    last_error: null,
    created_at: "2026-12-09T00:00:00Z",
    payment_provider: "stripe",
    auto_renew: true,
    auto_renew_available: true,
  };
}

let container: HTMLDivElement;
let root: Root;

async function open_order(on_create_address?: () => void) {
  await act(async () => {
    root.render(
      <DomainPurchaseFlow
        initial_order_id="o1"
        on_create_address={on_create_address}
        on_done={() => {}}
        on_manage={() => {}}
        on_purchased={() => {}}
      />,
    );
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
}

function button_labels() {
  return Array.from(container.querySelectorAll("button")).map(
    (b) => b.textContent ?? "",
  );
}

describe("domain purchase done and setup screens", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    sessionStorage.clear();
  });

  it("puts Done below the main action and lists the rest as rows", async () => {
    mocked_order.mockResolvedValue({ data: order("complete") } as never);
    await open_order(() => {});

    const done = container.querySelector(
      '[data-testid="domain-purchase-done"]',
    );

    expect(done).not.toBeNull();
    const labels = button_labels();
    const address = labels.findIndex((l) =>
      l.includes("settings.domain_purchase_create_first_address"),
    );

    expect(address).toBeGreaterThanOrEqual(0);
    expect(labels[address + 1]).toBe("common.done");
    expect(
      container.querySelector('[data-testid="domain-purchase-next-dns"]'),
    ).not.toBeNull();
    expect(
      container.querySelector(
        '[data-testid="domain-purchase-next-registration"]',
      ),
    ).not.toBeNull();
    expect(done?.querySelector("dl")).toBeNull();
    expect(done?.textContent).not.toContain(
      "settings.domain_purchase_done_warmup",
    );
  });

  it.each([
    ["registering", null],
    ["pending_payment", "o1"],
  ])("handles the saved order while %s", async (status, saved) => {
    sessionStorage.setItem("aster_pending_domain_order", "o1");
    mocked_order.mockResolvedValue({ data: order(status) } as never);
    await open_order();

    expect(sessionStorage.getItem("aster_pending_domain_order")).toBe(saved);
  });

  it("makes Done the main action when there is no address step", async () => {
    mocked_order.mockResolvedValue({ data: order("complete") } as never);
    await open_order();

    expect(button_labels().filter((l) => l === "common.done")).toHaveLength(1);
    expect(
      container.querySelector('[data-testid="domain-purchase-next-address"]'),
    ).toBeNull();
  });

  it("shows a friendly setup screen while the domain is registered", async () => {
    mocked_order.mockResolvedValue({ data: order("registering") } as never);
    await open_order();

    const text =
      container.querySelector('[data-testid="domain-purchase-progress"]')
        ?.textContent ?? "";

    expect(text).toContain("settings.domain_purchase_setting_up_label");
    expect(text).toContain("settings.domain_purchase_step_registering");
    expect(
      container.querySelector('[data-testid="domain-purchase-steps"]'),
    ).toBeNull();
  });
});
