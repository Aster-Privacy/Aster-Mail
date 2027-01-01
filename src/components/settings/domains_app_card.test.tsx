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
// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DomainsAppCard } from "./domains_app_card";

import { clear_domain_orders_cache } from "@/components/settings/aliases/domain_orders_cache";
import { list_domain_orders, list_domains } from "@/services/api/domains";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: vi.fn(),
  list_domain_orders: vi.fn(),
}));

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const mocked_domains = vi.mocked(list_domains);
const mocked_orders = vi.mocked(list_domain_orders);

const connected = {
  id: "domain-1",
  domain_name: "connected.example",
  status: "active",
  txt_verified: true,
  mx_verified: true,
  spf_verified: true,
  dkim_verified: true,
  purchased: false,
};

const bought = {
  id: "order-1",
  domain: "bought.example",
  status: "complete",
  order_type: "registration",
  expires_at: null,
};

let container: HTMLDivElement;
let root: Root;
let current_path = "";
let current_state: unknown = null;

function LocationProbe() {
  const location = useLocation();

  current_path = location.pathname + location.search;
  current_state = location.state;

  return null;
}

function set_lists(domains: unknown[], orders: unknown[]) {
  mocked_domains.mockResolvedValue({ data: { domains } } as never);
  mocked_orders.mockResolvedValue({ data: { orders } } as never);
}

async function open_at(path = "/settings/aliases?tab=domains") {
  window.history.replaceState(null, "", `/#${path}`);
  await act(async () => {
    root.render(
      <HashRouter>
        <Routes>
          <Route element={<DomainsAppCard />} path="/settings/aliases" />
          <Route element={null} path="*" />
        </Routes>
        <LocationProbe />
      </HashRouter>,
    );
  });
}

function find_row(label: string) {
  return Array.from(container.querySelectorAll("button")).find((button) =>
    button.textContent?.includes(label),
  );
}

async function press(label: string) {
  const row = find_row(label);

  expect(row).toBeDefined();
  await act(async () => row?.click());
}

function text() {
  return container.textContent ?? "";
}

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  clear_domain_orders_cache();
  set_lists([], []);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("DomainsAppCard for someone with domains", () => {
  it("lists connected and bought domains before anything else", async () => {
    set_lists([connected], [bought]);
    await open_at();

    const add_position = text().indexOf("settings.domains_add_title");

    expect(text().indexOf("settings.domains_yours_title")).toBe(0);
    for (const name of ["connected.example", "bought.example"]) {
      expect(text().indexOf(name)).toBeGreaterThan(-1);
      expect(text().indexOf(name)).toBeLessThan(add_position);
    }
    expect(text()).not.toContain("settings.no_domains_yet");
  });

  it("lists a bought domain once when both lists return it", async () => {
    set_lists(
      [{ ...connected, domain_name: "bought.example", purchased: true }],
      [bought],
    );
    await open_at();

    expect(text().split("bought.example")).toHaveLength(2);
  });

  it("opens the page of a bought domain", async () => {
    set_lists([], [bought]);
    await open_at();
    await press("bought.example");

    expect(current_path).toBe("/domains/manage/order-1");
  });

  it("opens the details of a connected domain", async () => {
    set_lists([connected], []);
    await open_at();
    await press("connected.example");

    expect(current_path).toBe("/domains/manage");
    expect(current_state).toMatchObject({ open_domain: "domain-1" });
  });

  it("continues setup for a domain that isn't ready", async () => {
    set_lists([{ ...connected, status: "pending", txt_verified: false }], []);
    await open_at();

    expect(text()).toContain("settings.domains_status_setup");
    await press("connected.example");
    expect(current_state).toMatchObject({ open_domain_setup: "domain-1" });
  });
});

describe("DomainsAppCard when a list fails", () => {
  it("shows a retry and never says there are no domains", async () => {
    mocked_domains.mockResolvedValue({ error: "offline" } as never);
    await open_at();

    expect(text()).toContain("settings.domains_load_failed");
    expect(text()).not.toContain("settings.no_domains_yet");
    expect(
      container.querySelector('[data-testid="domain-choices"]'),
    ).toBeNull();

    set_lists([connected], []);
    await press("common.try_again_action");

    expect(text()).toContain("connected.example");
    expect(text()).not.toContain("settings.domains_load_failed");
  });

  it("still lists the domains that did load", async () => {
    set_lists([connected], []);
    mocked_orders.mockRejectedValue(new Error("offline"));
    await open_at();

    expect(text()).toContain("connected.example");
    expect(text()).toContain("settings.domains_load_failed");
  });

  it("shows a loading row until both lists answer", async () => {
    mocked_orders.mockReturnValue(new Promise(() => {}) as never);
    await open_at();

    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(text()).not.toContain("settings.no_domains_yet");
  });
});

describe("DomainsAppCard for someone without domains", () => {
  it.each([
    ["settings.add_domain_you_own", "/domains/manage?add=1"],
    ["settings.domain_purchase_title", "/domains"],
  ])("opens %s inside the app router", async (label, target) => {
    await open_at();

    expect(text()).toContain("settings.no_domains_yet");
    expect(
      container.querySelectorAll('[data-testid="domain-choices"] button'),
    ).toHaveLength(2);
    await press(label);
    expect(current_path).toBe(target);
  });
});

describe("DomainsAppCard inside settings", () => {
  it("stays in settings when the Domains tab is chosen", async () => {
    await open_at();

    expect(current_path).toBe("/settings/aliases?tab=domains");
  });

  it("still opens the domains page for a domain order link", async () => {
    await open_at("/settings/aliases?tab=domains&domain_order=order-1");

    expect(current_path).toContain("/domains/manage?");
  });
});
