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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { PurchasedDomainManageModal } from "./purchased_domain_manage_modal";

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

vi.mock("@/components/ui/modal", () => {
  const pass = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );

  return {
    Modal: ({
      is_open,
      children,
    }: {
      is_open: boolean;
      children: React.ReactNode;
    }) => (is_open ? <div>{children}</div> : null),
    ModalHeader: pass,
    ModalTitle: pass,
    ModalDescription: pass,
    ModalBody: pass,
    ModalFooter: pass,
  };
});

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
  Switch: () => <input type="checkbox" />,
  Checkbox: () => <input type="checkbox" />,
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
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
}));

vi.mock("@/services/api/domains", () => ({
  set_domain_auto_renew: vi.fn(),
}));

const future = new Date(Date.now() + 200 * 86_400_000).toISOString();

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

describe("PurchasedDomainManageModal", () => {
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
  }) =>
    act(() => {
      root.render(
        <PurchasedDomainManageModal
          is_open
          captcha_pending={props.captcha_pending ?? false}
          on_close={() => {}}
          on_open_setup={() => {}}
          on_renew={() => {}}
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
    render({ order: make_order(), renewing: true });
    const renew = container.querySelector(
      '[data-testid="domain-manage-renew"]',
    )!;

    expect(renew.querySelector('[data-testid="spinner"]')).not.toBeNull();
    expect(renew.querySelector('[data-testid="arrow-path-icon"]')).toBeNull();

    render({ order: make_order(), renewing: false });
    const idle = container.querySelector(
      '[data-testid="domain-manage-renew"]',
    )!;

    expect(idle.querySelector('[data-testid="spinner"]')).toBeNull();
    expect(
      idle.querySelector('[data-testid="arrow-path-icon"]'),
    ).not.toBeNull();
  });

  it("shows one support action instead of a button and a duplicate note", () => {
    render({ order: make_order() });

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
