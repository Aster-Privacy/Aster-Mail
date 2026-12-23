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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DomainOrder } from "@/services/api/domains";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  PurchasedDomainManage,
  PurchasedDomainManageView,
  type ManageTab,
} from "./purchased_domain_manage";

import { renew_domain_order } from "@/services/api/domains";
import { open_payment_url } from "@/services/api/billing";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const stable_i18n = { t: (key: string) => key };

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => stable_i18n,
}));

vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
}));

vi.mock("@/components/ui/spinner", () => ({
  ButtonSpinner: () => <span data-testid="spinner" />,
}));

vi.mock("@heroicons/react/24/outline", () => {
  const icon = (name: string) => {
    const Icon = () => <svg data-testid={name} />;

    Icon.displayName = name;

    return Icon;
  };

  return {
    ArrowPathIcon: icon("arrow-path-icon"),
    ArrowRightStartOnRectangleIcon: icon("transfer-icon"),
    EnvelopeIcon: icon("envelope-icon"),
    LifebuoyIcon: icon("lifebuoy-icon"),
  };
});

vi.mock("@aster/ui", () => ({
  Button: ({
    children,
    onClick,
    disabled,
    ...rest
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    "data-testid"?: string;
  }) => (
    <button
      data-testid={rest["data-testid"]}
      disabled={disabled}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  ),
  Island: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  IslandEmpty: ({ title }: { title?: React.ReactNode }) => (
    <div data-testid="island-empty">{title}</div>
  ),
  IslandSections: ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  ),
  IslandSection: ({
    children,
    title,
  }: {
    children?: React.ReactNode;
    title?: React.ReactNode;
  }) => (
    <section data-testid="island-section">
      <h3>{title}</h3>
      {children}
    </section>
  ),
  Skeleton: () => <div />,
  Switch: () => <input type="checkbox" />,
  Checkbox: () => <input type="checkbox" />,
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TURNSTILE_SITE_KEY: "",
  TurnstileWidget: () => <div data-testid="turnstile" />,
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));

vi.mock("@/components/settings/aliases/purchased_dns_editor", () => ({
  PurchasedDnsEditor: ({ embedded }: { embedded?: boolean }) => (
    <div data-embedded={String(!!embedded)} data-testid="inline-dns-editor" />
  ),
}));

vi.mock("@/services/api/billing", () => ({
  format_price: () => "$12.00",
  open_payment_url: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/client/helpers", () => ({
  is_tauri_env: () => false,
}));

vi.mock("@/services/api/domains", () => ({
  get_domain_order: vi.fn(),
  renew_domain_order: vi.fn(),
  set_domain_auto_renew: vi.fn(),
}));

const future = new Date(Date.now() + 200 * 86_400_000).toISOString();

function Harness({
  order,
  renewing,
  captcha_pending,
  initial_tab,
}: {
  order: DomainOrder;
  renewing: boolean;
  captcha_pending: boolean;
  initial_tab: ManageTab;
}) {
  const [tab, set_tab] = useState<ManageTab>(initial_tab);

  return (
    <PurchasedDomainManageView
      captcha_pending={captcha_pending}
      on_renew={() => {}}
      on_tab_change={set_tab}
      order={order}
      renewing={renewing}
      tab={tab}
    />
  );
}

const make_order = (overrides: Partial<DomainOrder> = {}): DomainOrder => ({
  id: "order-1",
  domain: "example.com",
  status: "complete",
  order_type: "registration",
  fulfillment_step: null,
  years: 1,
  price_cents: 1200,
  currency: "usd",
  custom_domain_id: "cd-1",
  expires_at: future,
  last_error: null,
  created_at: new Date().toISOString(),
  payment_provider: "stripe",
  auto_renew: true,
  auto_renew_available: true,
  ...overrides,
});

describe("PurchasedDomainManageView", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  const render = (props: {
    order: DomainOrder;
    renewing?: boolean;
    captcha_pending?: boolean;
    tab?: ManageTab;
  }) =>
    act(() => {
      root.render(
        <Harness
          captcha_pending={props.captcha_pending ?? false}
          initial_tab={
            props.tab ??
            (props.order.status === "complete" ? "dns" : "registration")
          }
          order={props.order}
          renewing={props.renewing ?? false}
        />,
      );
    });

  const panel = (id: string) =>
    container.querySelector<HTMLElement>(`#domain-manage-panel-${id}`)!;

  it("shows the DNS records editor inline on the first tab", () => {
    render({ order: make_order() });

    const editor = container.querySelector('[data-testid="inline-dns-editor"]');

    expect(editor).not.toBeNull();
    expect(editor!.getAttribute("data-embedded")).toBe("true");
    expect(panel("dns").hidden).toBe(false);
    expect(panel("registration").hidden).toBe(true);
    expect(
      container
        .querySelector('[data-testid="domain-manage-tab-dns"]')!
        .getAttribute("aria-selected"),
    ).toBe("true");
  });

  it("switches to registration details and keeps the DNS editor mounted", () => {
    render({ order: make_order() });

    act(() => {
      container
        .querySelector<HTMLButtonElement>(
          '[data-testid="domain-manage-tab-registration"]',
        )!
        .click();
    });

    expect(panel("registration").hidden).toBe(false);
    expect(panel("dns").hidden).toBe(true);
    expect(
      container.querySelector('[data-testid="inline-dns-editor"]'),
    ).not.toBeNull();
  });

  it("never shows the renew icon and spinner together", () => {
    render({ order: make_order(), renewing: true, tab: "registration" });
    const renew = container.querySelector(
      '[data-testid="domain-manage-renew"]',
    )!;

    expect(renew.querySelector('[data-testid="spinner"]')).not.toBeNull();
    expect(renew.querySelector('[data-testid="arrow-path-icon"]')).toBeNull();

    render({ order: make_order(), renewing: false, tab: "registration" });
    const idle = container.querySelector(
      '[data-testid="domain-manage-renew"]',
    )!;

    expect(idle.querySelector('[data-testid="spinner"]')).toBeNull();
    expect(
      idle.querySelector('[data-testid="arrow-path-icon"]'),
    ).not.toBeNull();
  });

  it("shows registration details, renewal and support as floating rows", () => {
    render({
      order: make_order({
        created_at: "2020-01-01T00:00:00Z",
        expires_at: "2099-01-01T00:00:00Z",
      }),
      tab: "registration",
    });
    const sections = Array.from(
      container.querySelectorAll('[data-testid="island-section"]'),
    );
    const rows = sections.map(
      (section) => section.querySelectorAll('[class*="rounded-[4px]"]').length,
    );

    expect(sections.map((s) => s.querySelector("h3")!.textContent)).toEqual([
      "settings.domain_manage_details_title",
      "settings.domain_manage_renewal_title",
      "settings.domain_manage_help_title",
    ]);
    expect(rows).toEqual([5, 2, 2]);
  });

  it("shows one support action instead of a button and a duplicate note", () => {
    render({ order: make_order(), tab: "registration" });

    expect(container.textContent).not.toContain(
      "settings.domain_purchase_manage_support_note",
    );
    expect(
      container.querySelectorAll('[data-testid="lifebuoy-icon"]').length,
    ).toBe(1);
  });

  it("opens on registration when the domain is not fully registered", () => {
    render({ order: make_order({ status: "pending" }) });

    expect(panel("registration").hidden).toBe(false);
    expect(
      container.querySelector('[data-testid="inline-dns-editor"]'),
    ).toBeNull();
  });
});

describe("PurchasedDomainManage renewal checkout", () => {
  let container: HTMLDivElement;
  let root: Root;
  const mocked_renew = vi.mocked(renew_domain_order);
  const mocked_open = vi.mocked(open_payment_url);

  beforeEach(() => {
    vi.clearAllMocks();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  const click_renew = async () => {
    await act(async () => {
      root.render(
        <PurchasedDomainManage
          on_order_change={() => {}}
          on_refresh={() => {}}
          on_tab_change={() => {}}
          order={make_order({
            id: "order_r1",
            auto_renew: false,
            auto_renew_available: true,
          })}
          tab="registration"
        />,
      );
    });
    await act(async () => {
      container
        .querySelector<HTMLButtonElement>(
          '[data-testid="domain-manage-renew"]',
        )!
        .click();
    });
  };

  it("opens an https renewal checkout through the payment url opener", async () => {
    mocked_renew.mockResolvedValue({
      data: { checkout_url: "https://checkout.stripe.com/c/pay/cs_renew_1" },
    } as never);

    await click_renew();

    expect(mocked_renew).toHaveBeenCalledWith("order_r1", 1, undefined, false);
    expect(mocked_open).toHaveBeenCalledWith(
      "https://checkout.stripe.com/c/pay/cs_renew_1",
    );
  });

  it("refuses a renewal checkout url that is not https", async () => {
    mocked_renew.mockResolvedValue({
      data: { checkout_url: "javascript:alert(1)" },
    } as never);

    await click_renew();

    expect(mocked_renew).toHaveBeenCalled();
    expect(mocked_open).not.toHaveBeenCalled();
    expect(container.querySelector('[role="alert"]')).not.toBeNull();
  });
});
