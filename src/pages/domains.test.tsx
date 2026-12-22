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
import { MemoryRouter, useLocation } from "react-router-dom";

import DomainsPage from "./domains";
import { take_pending_compose } from "@/lib/pending_compose";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/settings/aliases/domain_purchase_flow/flow", () => ({
  DomainPurchaseFlow: ({
    initial_order_id,
    initial_query,
    initial_tld,
    on_done,
    on_create_address,
  }: {
    initial_order_id?: string | null;
    initial_query?: string | null;
    initial_tld?: string | null;
    on_done: () => void;
    on_create_address?: () => void;
  }) => (
    <div
      data-order={initial_order_id ?? ""}
      data-query={initial_query ?? ""}
      data-testid="flow"
      data-tld={initial_tld ?? ""}
    >
      <button data-testid="flow-done" onClick={on_done}>
        done
      </button>
      <button data-testid="flow-address" onClick={on_create_address}>
        address
      </button>
    </div>
  ),
}));

vi.mock(
  "@/components/settings/aliases/domain_purchase_flow/pricing_panel",
  () => ({
    DomainPricingPanel: ({ on_pick }: { on_pick: (tld: string) => void }) => (
      <button data-testid="pricing-panel" onClick={() => on_pick("io")}>
        pricing
      </button>
    ),
  }),
);

vi.mock("@/components/settings/domains_section", () => ({
  DomainsSection: () => <div data-testid="domains-list" />,
}));

vi.mock("@/components/settings/aliases/purchased_domain_panels", () => ({
  DnsIncluded: () => <div data-testid="included-list" />,
  PurchasedDnsPanel: () => <div data-testid="dns-panel" />,
  PurchasedDomainSettingsPanel: () => <div data-testid="settings-panel" />,
}));

const manage_state = vi.hoisted(() => ({
  status: "ready" as "loading" | "ready" | "missing",
  last_tab: "" as string,
}));

vi.mock("@/components/settings/aliases/purchased_domain_manage", () => ({
  ManageSkeleton: () => <div data-testid="manage-skeleton" />,
  default_manage_tab: () => "dns",
  manage_summary: () => "summary",
  use_domain_order: (order_id: string) => ({
    order:
      manage_state.status === "ready"
        ? { id: order_id, domain: "harbor.com", status: "complete" }
        : null,
    set_order: () => {},
    status: manage_state.status,
    refresh: () => {},
  }),
  PurchasedDomainManage: ({
    tab,
    on_tab_change,
  }: {
    tab: string;
    on_tab_change: (tab: string) => void;
  }) => {
    manage_state.last_tab = tab;

    return (
      <button
        data-tab={tab}
        data-testid="domain-manage"
        onClick={() => on_tab_change("registration")}
      >
        manage
      </button>
    );
  },
}));

vi.mock("@/components/layout/top_bar", () => ({
  TopBar: ({
    product,
    hide_search,
    is_settings_view,
    on_brand_click,
    on_settings_click,
  }: {
    product?: string;
    hide_search?: boolean;
    is_settings_view?: boolean;
    on_brand_click?: () => void;
    on_settings_click?: () => void;
  }) => (
    <header
      data-hide-search={hide_search ? "true" : "false"}
      data-custom-brand={on_brand_click ? "true" : "false"}
      data-product={product}
      data-testid="top-bar"
    >
      <button data-testid="top-bar-brand" onClick={on_brand_click}>
        brand
      </button>
      <button data-testid="top-bar-settings" onClick={on_settings_click}>
        settings
      </button>
      {is_settings_view && !hide_search && <div id="settings_search_slot" />}
    </header>
  ),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;
let current_path = "";
let current_state: unknown = null;

function PathProbe() {
  const location = useLocation();

  current_path = location.pathname;
  current_state = location.state;

  return null;
}

async function render_with(
  entries: (string | { pathname: string; search?: string; state?: unknown })[],
) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={entries} initialIndex={entries.length - 1}>
        <PathProbe />
        <DomainsPage />
      </MemoryRouter>,
    );
  });
}

function click(test_id: string) {
  container
    .querySelector<HTMLButtonElement>(`[data-testid="${test_id}"]`)!
    .click();
}

describe("aster domains page", () => {
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("passes the order and search from the address to the flow", async () => {
    await render_with(["/domains?domain_order=o_1&q=harbor.com"]);

    const flow = container.querySelector<HTMLElement>('[data-testid="flow"]');

    expect(flow?.dataset.order).toBe("o_1");
    expect(flow?.dataset.query).toBe("harbor.com");
    expect(container.querySelector("h1")?.textContent).toBe(
      "settings.domain_purchase_title",
    );
  });

  it("uses the shared top bar and groups the domain pages", async () => {
    await render_with(["/domains"]);

    const top_bar = container.querySelector<HTMLElement>(
      '[data-testid="top-bar"]',
    );
    const active = container.querySelector<HTMLAnchorElement>(
      'aside a[aria-current="page"]',
    );
    const links = Array.from(
      container.querySelectorAll<HTMLAnchorElement>("aside nav a"),
    ).map((link) => link.getAttribute("href"));

    expect(top_bar?.dataset.product).toBe("domains");
    expect(top_bar?.dataset.customBrand).toBe("true");
    expect(top_bar?.dataset.hideSearch).toBe("false");
    expect(active?.getAttribute("href")).toBe("/domains");
    expect(links).toEqual([
      "/domains",
      "/domains/pricing",
      "/domains/manage",
      "/domains/dns",
      "/domains/settings",
    ]);
  });

  it("returns to all settings from the domain workspace", async () => {
    await render_with(["/domains/manage"]);
    await act(async () => click("top-bar-settings"));
    expect(current_path).toBe("/settings/appearance");
  });

  it("searches for a domain from the top bar search", async () => {
    await render_with(["/domains/manage"]);

    const input = container.querySelector<HTMLInputElement>(
      '[data-testid="domain-nav-search-input"]',
    )!;

    expect(input.closest('[data-testid="top-bar"]')).not.toBeNull();
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!;

    await act(async () => {
      setter.call(input, "  https://www.Harbor.COM/path ");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await act(async () => {
      container
        .querySelector<HTMLFormElement>('[data-testid="domain-nav-search"]')!
        .requestSubmit();
    });

    expect(current_path).toBe("/domains");
    expect(
      container.querySelector<HTMLElement>('[data-testid="flow"]')?.dataset
        .query,
    ).toBe("harbor.com");
    expect(input.value).toBe("");
  });

  it("opens My domains without starting a connection", async () => {
    await render_with(["/domains"]);

    await act(async () => click("domain-nav-manage"));

    expect(current_path).toBe("/domains/manage");
    expect(current_state).not.toEqual({ open_add_domain: true });
    expect(
      container.querySelector('[data-testid="domain-nav-connect"]'),
    ).toBeNull();
  });

  it("lists prices and starts a search for the picked ending", async () => {
    await render_with(["/domains/pricing"]);

    expect(container.querySelector("h1")?.textContent).toBe(
      "settings.domain_purchase_nav_pricing",
    );
    await act(async () => click("pricing-panel"));

    expect(current_path).toBe("/domains");
    expect(
      container.querySelector<HTMLElement>('[data-testid="flow"]')?.dataset.tld,
    ).toBe("io");
  });

  it("shows the DNS panel on the DNS page", async () => {
    await render_with(["/domains/dns"]);

    expect(container.querySelector('[data-testid="dns-panel"]')).not.toBeNull();
    expect(container.querySelector("h1")?.textContent).toBe(
      "settings.domain_purchase_nav_dns",
    );
  });

  it("shows domain settings on the settings page", async () => {
    await render_with(["/domains/settings"]);

    expect(
      container.querySelector('[data-testid="settings-panel"]'),
    ).not.toBeNull();
    expect(container.querySelector("h1")?.textContent).toBe("settings.title");
  });

  it("shows the domains brand and leads the logo to the domains home", async () => {
    await render_with(["/domains/manage"]);

    const top_bar = container.querySelector<HTMLElement>(
      '[data-testid="top-bar"]',
    );

    expect(top_bar?.dataset.product).toBe("domains");
    await act(async () => click("top-bar-brand"));
    expect(current_path).toBe("/domains");
  });

  it("keeps a way back to the inbox from the domain workspace", async () => {
    await render_with(["/domains/manage"]);

    const back = Array.from(
      container.querySelectorAll<HTMLButtonElement>("aside button"),
    ).find((button) => button.textContent?.includes("common.back_to_inbox"));

    expect(back).toBeDefined();
    await act(async () => back!.click());
    expect(current_path).toBe("/");
  });

  it("opens an unsent transfer inquiry from My domains", async () => {
    await render_with(["/domains/manage"]);
    await act(async () => click("domain-transfer-in"));
    expect(current_path).toBe("/");
    expect(take_pending_compose()).toEqual({
      to: ["hello@astermail.org"],
      subject: "settings.domain_transfer_in_subject",
      body: "",
    });
  });

  it("shows the domains list on the manage page", async () => {
    await render_with(["/domains/manage"]);

    expect(
      container.querySelector('[data-testid="domains-list"]'),
    ).not.toBeNull();
    expect(
      container.querySelector(
        '[data-testid="domains-manage-extras"] [data-testid="included-list"]',
      ),
    ).not.toBeNull();
    expect(
      container.querySelector(
        '[data-testid="domains-manage-extras"] [data-testid="domain-faq"]',
      ),
    ).not.toBeNull();
    expect(container.querySelector('[data-testid="flow"]')).toBeNull();
    expect(container.querySelector("h1")?.textContent).toBe(
      "settings.domain_purchase_my_domains",
    );
    expect(
      container
        .querySelector<HTMLAnchorElement>('aside a[aria-current="page"]')
        ?.getAttribute("href"),
    ).toBe("/domains/manage");
  });

  it("shows a domain on its own page with a three level breadcrumb", async () => {
    manage_state.status = "ready";
    await render_with(["/domains/manage/o_9"]);

    expect(container.querySelector("h1")?.textContent).toBe("harbor.com");
    const crumbs = Array.from(
      container.querySelectorAll<HTMLAnchorElement>(
        '[data-testid="domain-manage-crumbs"] a',
      ),
    ).map((link) => link.getAttribute("href"));

    expect(crumbs).toEqual(["/domains", "/domains/manage"]);
    expect(
      container
        .querySelector<HTMLAnchorElement>('aside a[aria-current="page"]')
        ?.getAttribute("href"),
    ).toBe("/domains/manage");
    expect(
      container
        .querySelector('[data-testid="domain-manage"]')
        ?.getAttribute("data-tab"),
    ).toBe("dns");
    expect(container.querySelector('[data-testid="domains-list"]')).toBeNull();
  });

  it("keeps the selected domain tab in the address", async () => {
    manage_state.status = "ready";
    await render_with(["/domains/manage/o_9?tab=dns"]);

    await act(async () => click("domain-manage"));

    expect(current_path).toBe("/domains/manage/o_9");
    expect(manage_state.last_tab).toBe("registration");
  });

  it("offers a way back when a domain cannot be found", async () => {
    manage_state.status = "missing";
    await render_with(["/domains/manage/missing"]);

    expect(container.querySelector('[data-testid="domain-manage"]')).toBeNull();
    expect(container.textContent).toContain(
      "settings.domain_manage_missing_title",
    );
    manage_state.status = "ready";
  });

  it("opens my domains after a purchase", async () => {
    await render_with(["/domains"]);

    await act(async () => click("flow-done"));

    expect(current_path).toBe("/domains/manage");
  });

  it("goes back to the previous page when closed after opening from settings", async () => {
    await render_with([
      "/settings/domains",
      { pathname: "/domains", state: { domain_purchase_pushed: true } },
    ]);

    await act(async () => {
      container
        .querySelector<HTMLButtonElement>('button[aria-label="common.close"]')!
        .click();
    });

    expect(current_path).toBe("/settings/domains");
  });

  it("goes to the inbox when closed after opening directly", async () => {
    await render_with(["/domains"]);

    await act(async () => {
      container
        .querySelector<HTMLButtonElement>('button[aria-label="common.close"]')!
        .click();
    });

    expect(current_path).toBe("/");
  });

  it("asks my domains to open the new address form", async () => {
    await render_with(["/domains"]);

    await act(async () => click("flow-address"));

    expect(current_path).toBe("/domains/manage");
    expect(current_state).toEqual({ open_create_address: true });
  });
});
