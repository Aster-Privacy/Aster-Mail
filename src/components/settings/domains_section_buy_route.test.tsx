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

import { DomainsSection } from "./domains_section";

import { list_domain_orders } from "@/services/api/domains";
import { get_upgrade_snapshot } from "@/stores/upgrade_store";

const { show_create_alias_spy, open_add_domain_spy, limits } = vi.hoisted(
  () => ({
    show_create_alias_spy: vi.fn(),
    open_add_domain_spy: vi.fn(),
    limits: { max_domains: 5, domains: [] as unknown[] },
  }),
);

vi.mock("@/services/api/domains", () => ({
  list_domain_orders: vi.fn(),
  renew_domain_order: vi.fn(),
  cancel_domain_order: vi.fn(async () => ({ data: { success: true } })),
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

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/settings/hooks/use_aliases", () => {
  const hook = {
    get domains() {
      return limits.domains;
    },
    domains_loading: false,
    domains_load_failed: false,
    get max_domains() {
      return limits.max_domains;
    },
    aliases: [],
    alias_counts: null,
    max_aliases: 5,
    domain_addresses: [],
    available_domains_for_aliases: [],
    domain_delete_confirm: { is_open: false, id: null },
    show_create_alias_modal: false,
    wizard_open: false,
    load_domains: () => {},
    load_aliases: () => {},
    load_alias_counts: () => {},
    load_domain_addresses: () => {},
    handle_open_add_domain: open_add_domain_spy,
    handle_open_setup: () => {},
    handle_domain_delete: () => {},
    handle_wizard_close: () => {},
    handle_domain_added: () => {},
    confirm_domain_delete: () => {},
    set_domain_delete_confirm: () => {},
    set_show_create_alias_modal: show_create_alias_spy,
  };

  return { use_aliases: () => hook };
});

vi.mock("@/components/settings/aliases/alias_form", () => ({
  CreateAliasModal: () => null,
}));
vi.mock("@/components/settings/aliases/domain_setup_wizard", () => ({
  DomainSetupWizard: () => null,
}));
vi.mock("@/components/settings/aliases/domain_purchase_flow/page", () => ({
  DomainPurchasePage: ({ on_close }: { on_close: () => void }) => (
    <div data-testid="domain-purchase-page">
      <button data-testid="purchase-back" onClick={on_close}>
        back
      </button>
    </div>
  ),
}));
vi.mock("@/components/settings/aliases/domain_card_v2", () => ({
  DomainCardV2: () => null,
}));
vi.mock("@/components/settings/aliases/domain_delete_modal", () => ({
  DomainDeleteModal: () => null,
}));
vi.mock("@/components/settings/aliases/purchased_dns_editor", () => ({
  PurchasedDnsEditor: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocked_list = vi.mocked(list_domain_orders);

let container: HTMLDivElement;
let root: Root;
let current_path = "";
let current_search = "";

function PathProbe() {
  const location = useLocation();

  current_path = location.pathname;
  current_search = location.search;

  return null;
}

async function render_at(
  path: string | { pathname: string; search?: string; state?: unknown },
) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <PathProbe />
        <DomainsSection />
      </MemoryRouter>,
    );
  });
}

function find_button(label: string) {
  return Array.from(container.querySelectorAll("button")).find((node) =>
    node.textContent?.includes(label),
  );
}

describe("domains section buy domain route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    limits.max_domains = 5;
    limits.domains = [];
    sessionStorage.clear();
    mocked_list.mockResolvedValue({ data: { orders: [] } } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    sessionStorage.clear();
  });

  it("opens Aster Domains as its own page", async () => {
    await render_at("/settings/domains");

    await act(async () => {
      find_button("settings.domain_purchase_title")!.click();
    });

    expect(current_path).toBe("/domains");
    expect(
      container.querySelector('[data-testid="domain-purchase-page"]'),
    ).toBeNull();
  });

  it("sends a returning order to the domains page", async () => {
    await render_at("/settings/aliases?domain_order=o_1");

    expect(current_path).toBe("/domains");
    expect(current_search).toBe("?domain_order=o_1");
  });

  it("opens the new address form after a purchase", async () => {
    await render_at({
      pathname: "/settings/domains",
      state: { open_create_address: true },
    });

    expect(show_create_alias_spy).toHaveBeenCalledWith(true);
    expect(current_path).toBe("/settings/domains");
  });

  it("opens the connect wizard when the plan has room", async () => {
    await render_at("/settings/domains");
    expect(open_add_domain_spy).not.toHaveBeenCalled();
    await act(async () => {
      find_button("settings.add_domain_you_own")!.click();
    });

    expect(open_add_domain_spy).toHaveBeenCalledTimes(1);
    expect(
      container.querySelector('[data-testid="domain-limit-notice"]'),
    ).toBeNull();
  });

  it("opens the upgrade popup when the plan is full", async () => {
    limits.max_domains = 1;
    limits.domains = [
      {
        id: "d_1",
        domain_name: "example.com",
        purchased: false,
        is_shared: false,
      },
    ];
    await render_at("/settings/domains");
    expect(
      container.querySelector('[data-testid="domain-limit-notice"]'),
    ).toBeNull();
    await act(async () => {
      find_button("settings.add_domain_you_own")!.click();
    });

    expect(open_add_domain_spy).not.toHaveBeenCalled();
    expect(
      container.querySelector('[data-testid="domain-limit-notice"]'),
    ).toBeNull();
    expect(get_upgrade_snapshot().is_open).toBe(true);
    expect(get_upgrade_snapshot().limit_key).toBe("max_custom_domains");
  });
});
