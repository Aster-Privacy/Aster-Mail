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
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";

import { DomainsSection } from "./domains_section";

import { list_domain_orders } from "@/services/api/domains";

const wizard = vi.hoisted(() => ({
  domain_addresses: [] as { domain_id: string }[],
  close: vi.fn(),
  show_create: vi.fn(),
}));

vi.mock("@/services/api/domains", () => ({
  list_domain_orders: vi.fn(),
  cancel_domain_order: vi.fn(async () => ({ data: { success: true } })),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/settings/hooks/use_aliases", () => {
  const hook = {
    domains: [],
    domains_loading: false,
    domains_load_failed: false,
    max_domains: 5,
    aliases: [],
    alias_counts: null,
    max_aliases: 5,
    get domain_addresses() {
      return wizard.domain_addresses;
    },
    wizard_domain_id: "domain-1",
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
    handle_wizard_close: wizard.close,
    handle_domain_added: () => {},
    confirm_domain_delete: () => {},
    set_domain_delete_confirm: () => {},
    set_show_create_alias_modal: wizard.show_create,
  };

  return { use_aliases: () => hook };
});

vi.mock("@/components/settings/aliases/alias_form", () => ({
  CreateAliasModal: () => null,
}));
vi.mock("@/components/settings/aliases/domain_setup_wizard", () => ({
  DomainSetupWizard: ({
    on_create_address,
  }: {
    on_create_address?: () => void;
  }) =>
    on_create_address ? (
      <button data-testid="create-address" onClick={on_create_address} />
    ) : null,
}));
vi.mock("@/components/settings/aliases/domain_purchase_flow/page", () => ({
  DomainPurchasePage: () => null,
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

function ManagePage() {
  const location = useLocation();

  return (
    <div data-testid="manage-page">
      {location.pathname}
      {location.search}
    </div>
  );
}

async function render_section() {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/settings/domains"]}>
        <Routes>
          <Route element={<DomainsSection />} path="/settings/domains" />
          <Route element={<ManagePage />} path="/domains/manage/:order_id" />
        </Routes>
      </MemoryRouter>,
    );
  });
}

describe("domains section manage route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    mocked_list.mockResolvedValue({
      data: {
        orders: [
          {
            id: "order_r1",
            domain: "renew-me.org",
            order_type: "registration",
            status: "complete",
            expires_at: null,
          },
        ],
      },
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

  it("opens the domain's own page when its row is clicked", async () => {
    await render_section();

    const row = Array.from(container.querySelectorAll("button")).find((node) =>
      node.textContent?.includes("renew-me.org"),
    );

    expect(row).toBeDefined();

    await act(async () => {
      (row as HTMLElement).click();
    });

    expect(
      container.querySelector('[data-testid="manage-page"]')?.textContent,
    ).toBe("/domains/manage/order_r1");
  });

  it("goes from the finished setup to the create window", async () => {
    wizard.domain_addresses = [{ domain_id: "another-domain" }];
    await render_section();
    await act(async () => {
      container
        .querySelector<HTMLButtonElement>('[data-testid="create-address"]')!
        .click();
    });

    expect(wizard.close).toHaveBeenCalledTimes(1);
    expect(wizard.show_create).toHaveBeenCalledWith(true);
  });

  it("offers no first address when the domain already has one", async () => {
    wizard.domain_addresses = [{ domain_id: "domain-1" }];
    await render_section();

    expect(
      container.querySelector('[data-testid="create-address"]'),
    ).toBeNull();
  });
});
