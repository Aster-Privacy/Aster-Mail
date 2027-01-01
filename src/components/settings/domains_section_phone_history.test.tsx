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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DomainsSection } from "./domains_section";

import { clear_domain_orders_cache } from "@/components/settings/aliases/domain_orders_cache";
import { cancel_domain_order } from "@/services/api/domains";

vi.mock("@/services/api/domains", () => ({
  list_domain_orders: vi.fn(async () => ({ data: { orders: [] } })),
  cancel_domain_order: vi.fn(async () => ({ data: { success: true } })),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/settings/hooks/use_aliases", () => ({
  use_aliases: () => ({
    domains: [],
    domains_loading: false,
    domains_load_failed: false,
    max_domains: 5,
    domain_usage: { current: 0, limit: 5 },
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
    handle_open_add_domain: () => {},
    handle_open_setup: () => {},
    handle_domain_delete: () => {},
    handle_wizard_close: () => {},
    handle_domain_added: () => {},
    confirm_domain_delete: () => {},
    set_domain_delete_confirm: () => {},
    set_show_create_alias_modal: () => {},
  }),
}));
vi.mock("@/components/settings/aliases/alias_form", () => ({
  CreateAliasModal: () => null,
}));
vi.mock("@/components/settings/aliases/domain_setup_wizard", () => ({
  DomainSetupWizard: () => null,
}));
vi.mock("@/components/settings/aliases/domain_card_v2", () => ({
  DomainCardV2: () => null,
}));
vi.mock("@/components/settings/aliases/domain_delete_modal", () => ({
  DomainDeleteModal: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/components/settings/aliases/domain_purchase_flow/page", () => ({
  DomainPurchasePage: ({
    initial_order_id,
  }: {
    initial_order_id: string | null;
  }) => <div data-order={initial_order_id} data-testid="purchase_page" />,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

const render_section = async () => {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <DomainsSection use_route={false} />
      </MemoryRouter>,
    );
  });
};

const purchase_page = () =>
  container.querySelector<HTMLElement>('[data-testid="purchase_page"]');

const go_back = async () => {
  await act(async () => {
    const popped = new Promise<void>((resolve) => {
      window.addEventListener("popstate", () => resolve(), { once: true });
    });

    window.history.back();
    await popped;
  });
};

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  clear_domain_orders_cache();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  sessionStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("domains section history on phones", () => {
  it("goes back to domains from an order opened after checkout", async () => {
    window.history.replaceState(
      { settings_section: "domains" },
      "",
      "/settings",
    );
    sessionStorage.setItem("aster_pending_domain_order", "abc");

    await render_section();

    expect(purchase_page()?.dataset.order).toBe("abc");
    expect(window.history.state).toEqual({ aster_domain_purchase: true });

    await go_back();

    expect(purchase_page()).toBeNull();
    expect(window.history.state).toEqual({ settings_section: "domains" });
    expect(window.location.search).toBe("");
  });

  it("stays on domains after a canceled checkout", async () => {
    window.history.replaceState(
      { settings_section: "domains" },
      "",
      "/settings?domain_order=abc&cancelled=1",
    );

    await render_section();

    expect(cancel_domain_order).toHaveBeenCalledWith("abc");
    expect(purchase_page()).toBeNull();
    expect(window.history.state).toEqual({ settings_section: "domains" });
    expect(window.location.search).toBe("");
  });
});
