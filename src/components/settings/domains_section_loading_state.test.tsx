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

import { DomainsSection } from "./domains_section";

import { clear_domain_orders_cache } from "@/components/settings/aliases/domain_orders_cache";
import { list_domain_orders } from "@/services/api/domains";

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

const hook_state = vi.hoisted(() => ({
  domains: [] as unknown[],
  domains_loading: true,
  domains_load_failed: false,
  max_domains: 5,
  domain_usage: { current: 2, limit: 5 },
}));

vi.mock("@/components/settings/hooks/use_aliases", () => ({
  use_aliases: () => ({
    ...hook_state,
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
  DomainCardV2: ({ domain }: { domain: { domain_name: string } }) =>
    domain.domain_name,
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

function loading_boxes() {
  return container.querySelectorAll('[data-testid="island-empty-loading"]');
}

function visible_text() {
  const clone = container.cloneNode(true) as HTMLElement;

  clone
    .querySelectorAll('[data-testid="island-empty-loading"]')
    .forEach((node) => node.remove());

  return clone.textContent ?? "";
}

describe("domains section loading state", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    clear_domain_orders_cache();
    hook_state.domains = [];
    hook_state.domains_loading = true;
    hook_state.domains_load_failed = false;
    hook_state.max_domains = 5;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("shows one loading box instead of any empty state", async () => {
    mocked_list.mockReturnValue(new Promise(() => {}));

    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection />
        </MemoryRouter>,
      );
    });

    expect(container.querySelector("[data-percent]")?.textContent).toContain(
      "2 / 5",
    );
    expect(loading_boxes()).toHaveLength(1);
    expect(loading_boxes()[0].getAttribute("aria-busy")).toBe("true");
    expect(container.querySelector(".aster_island_empty")).toBeNull();
    expect(container.textContent).not.toContain("settings.no_domains_yet");
  });

  it("keeps loading until both lists arrive, then shows a single empty state", async () => {
    let resolve_orders: (value: unknown) => void = () => {};

    mocked_list.mockReturnValue(
      new Promise<unknown>((resolve) => {
        resolve_orders = resolve;
      }) as ReturnType<typeof list_domain_orders>,
    );

    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection />
        </MemoryRouter>,
      );
    });

    hook_state.domains_loading = false;
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection />
        </MemoryRouter>,
      );
    });

    expect(loading_boxes()).toHaveLength(1);
    expect(visible_text()).not.toContain("settings.no_domains_yet");

    await act(async () => {
      resolve_orders({ data: { orders: [] } });
    });

    expect(loading_boxes()).toHaveLength(0);
    expect(visible_text()).toContain("settings.no_domains_yet");
    expect(visible_text()).not.toContain(
      "settings.domain_purchase_purchased_empty",
    );
    expect(visible_text()).not.toContain(
      "settings.domain_purchase_purchased_label",
    );
  });

  it("shows one way to buy and one way to add while the list is empty", async () => {
    mocked_list.mockResolvedValue({ data: { orders: [] } } as never);
    hook_state.domains_loading = false;

    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection />
        </MemoryRouter>,
      );
    });

    const labels = Array.from(container.querySelectorAll("button")).map(
      (button) => button.textContent,
    );

    expect(
      labels.filter((label) =>
        label?.includes("settings.domain_purchase_title"),
      ),
    ).toHaveLength(1);
    expect(
      labels.filter((label) => label?.includes("settings.add_domain_you_own")),
    ).toHaveLength(1);
  });

  it("lists a bought domain once, under your domains", async () => {
    mocked_list.mockResolvedValue({
      data: {
        orders: [
          {
            id: "order_1",
            domain: "example.org",
            order_type: "registration",
            status: "complete",
            expires_at: null,
          },
        ],
      },
    } as never);
    hook_state.domains_loading = false;
    hook_state.domains = [
      { id: "d_1", domain_name: "example.org", purchased: true },
    ] as never;

    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection />
        </MemoryRouter>,
      );
    });

    expect(visible_text().split("example.org").length - 1).toBe(1);
    expect(visible_text()).toContain("settings.domains_yours_title");
    expect(visible_text()).not.toContain("settings.no_domains_yet");
  });

  it("never shows the purchased empty state before the first response", async () => {
    let resolve_orders: (value: unknown) => void = () => {};
    const seen_empty_before_response: boolean[] = [];

    mocked_list.mockReturnValue(
      new Promise<unknown>((resolve) => {
        resolve_orders = resolve;
      }) as ReturnType<typeof list_domain_orders>,
    );
    hook_state.domains_loading = false;

    act(() => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection />
        </MemoryRouter>,
      );
    });
    seen_empty_before_response.push(
      visible_text().includes("settings.domain_purchase_purchased_empty"),
    );

    await act(async () => {
      resolve_orders({
        data: {
          orders: [
            {
              id: "order_1",
              domain: "example.org",
              order_type: "registration",
              status: "complete",
              expires_at: null,
            },
          ],
        },
      });
    });

    expect(seen_empty_before_response).toEqual([false]);
    expect(visible_text()).toContain("example.org");
    expect(visible_text()).not.toContain(
      "settings.domain_purchase_purchased_empty",
    );
  });

  async function render_section(use_route = true) {
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/settings/domains"]}>
          <DomainsSection use_route={use_route} />
        </MemoryRouter>,
      );
    });
  }

  it("puts existing domains above the ways to add another", async () => {
    mocked_list.mockResolvedValue({ data: { orders: [] } } as never);
    hook_state.domains_loading = false;
    hook_state.domains = [{ id: "d_1", domain_name: "example.org" }];

    await render_section(false);

    const text = visible_text();

    expect(text.indexOf("example.org")).toBeGreaterThan(-1);
    expect(text.indexOf("example.org")).toBeLessThan(
      text.indexOf("settings.domains_add_title"),
    );
    expect(text.indexOf("settings.domains_add_title")).toBeLessThan(
      text.indexOf("settings.domain_purchase_faq_heading"),
    );
  });

  it("keeps showing domains when the plan no longer includes any", async () => {
    mocked_list.mockResolvedValue({ data: { orders: [] } } as never);
    hook_state.domains_loading = false;
    hook_state.max_domains = 0;
    hook_state.domains = [{ id: "d_1", domain_name: "example.org" }];

    await render_section();

    expect(visible_text()).toContain("example.org");
    expect(visible_text()).not.toContain(
      "settings.custom_domains_not_available",
    );
  });

  it("offers a retry instead of the empty state when a list fails", async () => {
    mocked_list.mockResolvedValue({ error: "offline" } as never);
    hook_state.domains_loading = false;

    await render_section();

    expect(visible_text()).toContain("settings.domains_load_failed");
    expect(visible_text()).not.toContain("settings.no_domains_yet");

    const retry = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === "common.try_again_action",
    );

    mocked_list.mockResolvedValue({ data: { orders: [] } } as never);
    await act(async () => retry?.click());

    expect(mocked_list).toHaveBeenCalledTimes(2);
    expect(visible_text()).toContain("settings.no_domains_yet");
  });
});
