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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { reset_unasked_window } from "@/lib/unasked_window";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  imported: [] as string[],
  user_id: "user_1" as string | null,
  email: "lena@astermail.org",
  idle_callbacks: [] as (() => void)[],
  get_currency_rates: vi.fn(),
  load_eligibility: vi.fn(),
  refresh_plan_limits: vi.fn(),
  plan_code: "free" as string | null,
  prefs: {
    has_loaded_from_server: true,
    preferences: { new_domain_announcement_seen: false },
  },
  status: {
    status: null as {
      available: boolean;
      auto_show: boolean;
      dismissed: boolean;
    } | null,
    is_loaded: false,
  },
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    is_authenticated: h.user_id !== null,
    user: h.user_id ? { id: h.user_id, email: h.email } : null,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences_optional: () => h.prefs,
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    plan_code: h.plan_code,
    refresh: h.refresh_plan_limits,
  }),
}));

vi.mock("@/stores/special_offer_status", () => ({
  use_special_offer_status: () => h.status,
}));

vi.mock("@/services/api/primary_address", () => ({
  load_primary_address_eligibility: h.load_eligibility,
}));

vi.mock("@/services/api/billing", () => ({
  get_currency_rates: h.get_currency_rates,
}));

vi.mock("@/components/upgrade/upgrade_modal", async () => {
  h.imported.push("upgrade_modal");
  const { use_currency_rates } =
    await import("@/components/settings/billing/use_currency_rates");

  return {
    UpgradeModal: () => {
      use_currency_rates();

      return <div data-modal="upgrade_modal" />;
    },
  };
});

vi.mock("@/components/upgrade/alias_cap_upsell_modal", async () => {
  h.imported.push("alias_cap_upsell_modal");
  const { use_currency_rates } =
    await import("@/components/settings/billing/use_currency_rates");

  return {
    AliasCapUpsellModal: () => {
      use_currency_rates();

      return <div data-modal="alias_cap_upsell_modal" />;
    },
  };
});

vi.mock("@/components/upgrade/special_offer_modal", async () => {
  h.imported.push("special_offer_modal");
  const { use_currency_rates } =
    await import("@/components/settings/billing/use_currency_rates");

  return {
    SpecialOfferModal: () => {
      use_currency_rates();

      return <div data-modal="special_offer_modal" />;
    },
  };
});

vi.mock("@/components/upgrade/offer_modal", () => ({
  OfferModal: () => <div data-modal="offer_modal" />,
}));

vi.mock("@/components/announcements/new_domain_modal", () => ({
  NewDomainModal: () => <div data-modal="new_domain_modal" />,
}));

import {
  AliasCapUpsellModalHost,
  NewDomainModalHost,
  OfferModalHost,
  SpecialOfferModalHost,
  UpgradeModalHost,
} from "./upgrade_modal_hosts";

import { reset_new_domain_status } from "@/components/announcements/use_new_domain_status";

import {
  close_upgrade_modal,
  show_plan_limit_upgrade,
} from "@/stores/upgrade_store";
import {
  close_alias_cap_upsell,
  show_alias_cap_upsell,
} from "@/stores/alias_cap_upsell_store";
import {
  close_special_offer,
  request_special_offer_checkout,
  show_special_offer,
} from "@/stores/special_offer_store";

let container: HTMLDivElement;
let root: Root;

async function mount(hosts?: ReactNode) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root.render(
      hosts ?? (
        <>
          <UpgradeModalHost />
          <AliasCapUpsellModalHost />
          <SpecialOfferModalHost />
        </>
      ),
    );
  });
}

function rendered(name: string): boolean {
  return container.querySelector(`[data-modal="${name}"]`) !== null;
}

async function settle() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

const MODAL_IMPORT_TIMEOUT_MS = 10000;

async function wait_for_modal(name: string) {
  await vi.waitFor(
    async () => {
      await settle();
      expect(rendered(name)).toBe(true);
    },
    { timeout: MODAL_IMPORT_TIMEOUT_MS },
  );
}

describe("upgrade modal hosts", () => {
  beforeEach(() => {
    reset_unasked_window();
    vi.clearAllMocks();
    close_upgrade_modal();
    close_alias_cap_upsell();
    close_special_offer();
    h.plan_code = "free";
    h.user_id = "user_1";
    h.idle_callbacks.length = 0;
    vi.stubGlobal("requestIdleCallback", (callback: () => void) => {
      h.idle_callbacks.push(callback);

      return h.idle_callbacks.length;
    });
    vi.stubGlobal("cancelIdleCallback", () => undefined);
    h.status = { status: null, is_loaded: false };
    reset_new_domain_status();
    h.prefs = {
      has_loaded_from_server: true,
      preferences: { new_domain_announcement_seen: false },
    };
    h.load_eligibility.mockResolvedValue({
      data: {
        predates_new_domain: true,
        current_address: "lena@astermail.org",
        new_domain_move: {
          domain: "aster.me",
          suggested_address: "lena@aster.me",
          own_name_available: true,
        },
      },
    });
    h.get_currency_rates.mockResolvedValue({ data: { rates: { eur: 1 } } });
    window.history.pushState({}, "", "/");
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("loads no modal code and fetches no currency rates while closed", async () => {
    h.status = {
      status: { available: true, auto_show: false, dismissed: false },
      is_loaded: true,
    };
    await mount();
    await settle();

    expect(h.imported).toEqual([]);
    expect(h.get_currency_rates).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe("");
    expect(h.refresh_plan_limits).toHaveBeenCalled();
  });

  it("does not load the special offer for a paid plan", async () => {
    h.plan_code = "nova";
    h.status = {
      status: { available: true, auto_show: true, dismissed: false },
      is_loaded: true,
    };
    await mount();
    await settle();

    expect(h.imported).toEqual([]);
    expect(h.get_currency_rates).not.toHaveBeenCalled();
  });

  it("renders the upgrade modal when the store opens it and keeps it mounted after close", async () => {
    await mount();

    await act(async () => {
      show_plan_limit_upgrade({ resource: "aliases" });
    });
    await wait_for_modal("upgrade_modal");

    expect(h.imported).toEqual(["upgrade_modal"]);
    expect(h.get_currency_rates).toHaveBeenCalledTimes(1);

    await act(async () => {
      close_upgrade_modal();
    });

    expect(rendered("upgrade_modal")).toBe(true);
  });

  it("renders the alias cap upsell when the store opens it", async () => {
    await mount();

    expect(rendered("alias_cap_upsell_modal")).toBe(false);

    await act(async () => {
      show_alias_cap_upsell({ used: 3, limit: 3 });
    });
    await wait_for_modal("alias_cap_upsell_modal");

    expect(h.imported).toContain("alias_cap_upsell_modal");
    expect(h.imported).not.toContain("special_offer_modal");
  });

  it("renders the special offer when it may show itself", async () => {
    h.status = {
      status: { available: true, auto_show: true, dismissed: false },
      is_loaded: true,
    };
    await mount();

    await wait_for_modal("special_offer_modal");
    expect(h.imported).toContain("special_offer_modal");
  });

  it("renders the special offer when it is opened by hand", async () => {
    await mount();

    expect(rendered("special_offer_modal")).toBe(false);

    await act(async () => {
      show_special_offer("manual");
    });
    await wait_for_modal("special_offer_modal");
  });

  it("renders the special offer when a checkout is requested", async () => {
    await mount();

    expect(rendered("special_offer_modal")).toBe(false);

    await act(async () => {
      request_special_offer_checkout("year");
    });
    await wait_for_modal("special_offer_modal");
  });

  const announcement_hosts = (
    <>
      <NewDomainModalHost />
      <OfferModalHost />
    </>
  );

  it("shows the new domain before the plan offer", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    await mount(announcement_hosts);
    await wait_for_modal("new_domain_modal");

    expect(rendered("offer_modal")).toBe(false);
    expect(h.load_eligibility).toHaveBeenCalledTimes(1);
  });

  it("shows a new account the plan offer and never the new domain", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    h.load_eligibility.mockResolvedValue({
      data: { predates_new_domain: false },
    });
    await mount(announcement_hosts);
    await wait_for_modal("offer_modal");

    expect(rendered("new_domain_modal")).toBe(false);
  });

  it("never shows the new domain to an account that already moved", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    h.load_eligibility.mockResolvedValue({
      data: { predates_new_domain: true, current_address: "hello@aster.me" },
    });
    await mount(announcement_hosts);
    await wait_for_modal("offer_modal");

    expect(rendered("new_domain_modal")).toBe(false);
  });

  it("never shows the new domain again after another device showed it", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    h.prefs = {
      has_loaded_from_server: true,
      preferences: { new_domain_announcement_seen: true },
    };
    await mount(announcement_hosts);
    await wait_for_modal("offer_modal");

    expect(rendered("new_domain_modal")).toBe(false);
  });

  it("falls back to the plan offer when the server does not answer", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    h.load_eligibility.mockResolvedValue({
      data: undefined,
      code: "NETWORK_ERROR",
    });
    await mount(announcement_hosts);
    await wait_for_modal("offer_modal");

    expect(rendered("new_domain_modal")).toBe(false);
  });

  it("holds the plan offer until the server answers", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    h.load_eligibility.mockReturnValue(new Promise(() => undefined));
    await mount(announcement_hosts);
    await settle();

    expect(rendered("offer_modal")).toBe(false);
    expect(rendered("new_domain_modal")).toBe(false);
  });

  it("keeps the plan offer unchanged until the new domain is live", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");
    await mount(announcement_hosts);
    await wait_for_modal("offer_modal");

    expect(rendered("new_domain_modal")).toBe(false);
    expect(h.load_eligibility).not.toHaveBeenCalled();
  });

  it("holds the new domain while the special offer shows itself", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    h.status = {
      status: { available: true, auto_show: true, dismissed: false },
      is_loaded: true,
    };
    await mount(announcement_hosts);
    await settle();

    expect(rendered("new_domain_modal")).toBe(false);
  });
});
