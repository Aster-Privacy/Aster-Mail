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
import type { SpecialOfferStatus } from "@/services/api/offers";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { reset_unasked_window } from "@/lib/unasked_window";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  status: {
    status: null as Partial<SpecialOfferStatus> | null,
    is_loaded: false,
  },
  method_props: [] as { card_currency?: string }[],
  crypto_props: [] as { preferred_currency?: string }[],
  is_adding_account: false,
  plan_code: "free" as string | null,
  update_preference: vi.fn(),
  open_gift_checkout: vi.fn(async () => ({ ok: true })),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    is_authenticated: true,
    user: { id: "user_1" },
    is_adding_account: h.is_adding_account,
  }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ plan_code: h.plan_code, refresh: vi.fn() }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { gift_button_dismissed: false },
    update_preference: h.update_preference,
  }),
}));

vi.mock("@/components/upgrade/holiday_offer_hero", async () => {
  const { useEffect } = await vi.importActual<typeof import("react")>("react");

  return {
    HolidayOfferHero: ({
      on_ready,
      ends_on,
    }: {
      on_ready?: () => void;
      ends_on?: string | null;
    }) => {
      useEffect(() => {
        on_ready?.();
      }, [on_ready]);

      return ends_on ? <p data-testid="hero_ends">{ends_on}</p> : null;
    },
  };
});

vi.mock("@/lib/gift_checkout", async () => {
  const actual = await vi.importActual<typeof import("@/lib/gift_checkout")>(
    "@/lib/gift_checkout",
  );

  return { ...actual, open_gift_checkout: h.open_gift_checkout };
});

vi.mock("@/hooks/use_special_offer_checkout", async () => {
  const actual = await vi.importActual<typeof import("@/lib/special_offer")>(
    "@/lib/special_offer",
  );

  return {
    use_special_offer_checkout: () =>
      actual.special_offer_checkout(
        true,
        h.status.status as SpecialOfferStatus | null,
      ),
  };
});

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/api/billing", () => ({
  format_price: (cents: number, currency = "usd") =>
    `${currency.toLowerCase()}:${cents}`,
  start_hosted_checkout: vi.fn(async () => ({
    ok: false,
    server_code: "TEST",
  })),
  remember_checkout_target: vi.fn(),
  get_currency_rates: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/api/family", () => ({
  create_family_group: vi.fn(async () => ({ data: null, server_code: "TEST" })),
}));

vi.mock("@/components/settings/billing/plan_payment_method_modal", () => ({
  PlanPaymentMethodModal: (props: {
    open: boolean;
    card_currency?: string;
    on_choose_card: () => void;
  }) => {
    h.method_props.push({ card_currency: props.card_currency });

    return props.open ? (
      <button
        data-testid="pay_card"
        type="button"
        onClick={props.on_choose_card}
      >
        card
      </button>
    ) : null;
  },
}));

vi.mock("@/components/settings/billing/crypto_term_modal", () => ({
  CryptoTermModal: (props: { preferred_currency?: string }) => {
    h.crypto_props.push({ preferred_currency: props.preferred_currency });

    return null;
  },
}));

vi.mock("@/stores/special_offer_status", () => ({
  use_special_offer_status: () => h.status,
  get_special_offer_status_snapshot: () => h.status,
  claim_special_offer_slot: vi.fn(async () => false),
  get_special_offer_generation: () => 0,
  record_special_offer_accepted: vi.fn(),
  record_special_offer_dismissed: vi.fn(),
  refresh_special_offer_status: vi.fn(),
}));

import { SpecialOfferModal } from "./special_offer_modal";

import { create_family_group } from "@/services/api/family";
import { start_hosted_checkout } from "@/services/api/billing";
import {
  close_special_offer,
  request_special_offer_checkout,
  get_special_offer_snapshot,
  show_special_offer,
} from "@/stores/special_offer_store";

let container: HTMLDivElement;
let root: Root;

async function open_then_mount() {
  show_special_offer("manual");

  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root.render(<SpecialOfferModal />);
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function dialog_title_shown(): boolean {
  return document.body.textContent?.includes("settings.special_offer") ?? false;
}

describe("SpecialOfferModal mounted by a manual open", () => {
  beforeEach(() => {
    reset_unasked_window();
    close_special_offer();
    window.history.pushState({}, "", "/");
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    close_special_offer();
  });

  it("stays open when the offer does not show itself", async () => {
    h.status = {
      status: { available: true, auto_show: false, dismissed: false },
      is_loaded: true,
    };
    await open_then_mount();

    expect(get_special_offer_snapshot().is_open).toBe(true);
    expect(dialog_title_shown()).toBe(true);
  });

  it("stays open when the offer was dismissed before", async () => {
    h.status = {
      status: { available: true, auto_show: false, dismissed: true },
      is_loaded: true,
    };
    await open_then_mount();

    expect(get_special_offer_snapshot().is_open).toBe(true);
  });

  it("closes when the user starts adding another account", async () => {
    h.status = {
      status: { available: true, auto_show: false, dismissed: false },
      is_loaded: true,
    };
    await open_then_mount();
    expect(get_special_offer_snapshot().is_open).toBe(true);

    h.is_adding_account = true;
    try {
      await act(async () => {
        root.render(<SpecialOfferModal />);
      });

      expect(get_special_offer_snapshot().is_open).toBe(false);
    } finally {
      h.is_adding_account = false;
    }
  });

  it("does not show itself while an account is being added", async () => {
    vi.useFakeTimers();
    h.is_adding_account = true;
    h.status = {
      status: { available: true, auto_show: true, dismissed: false },
      is_loaded: true,
    };
    const status_module = await import("@/stores/special_offer_status");
    const claim = vi.mocked(status_module.claim_special_offer_slot);

    claim.mockClear();
    try {
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);
      await act(async () => {
        root.render(<SpecialOfferModal />);
      });
      await act(async () => {
        vi.advanceTimersByTime(30_000);
      });

      expect(claim).not.toHaveBeenCalled();
      expect(get_special_offer_snapshot().is_open).toBe(false);
    } finally {
      h.is_adding_account = false;
      vi.useRealTimers();
    }
  });

  it("still closes when the offer stops being available", async () => {
    h.status = {
      status: { available: true, auto_show: false, dismissed: false },
      is_loaded: true,
    };
    await open_then_mount();

    h.status = {
      status: { available: false, auto_show: false, dismissed: false },
      is_loaded: true,
    };
    await act(async () => {
      root.render(<SpecialOfferModal />);
    });

    expect(get_special_offer_snapshot().is_open).toBe(false);
  });
});

const BLACK_FRIDAY_STATUS: Partial<SpecialOfferStatus> = {
  available: true,
  auto_show: false,
  shown: false,
  dismissed: false,
  plan_code: "nova",
  percent_off: 50,
  duration_months: 12,
  ends_at: "2099-12-02T07:59:59Z",
  theme: "black_friday",
  eligible_terms: [
    "star:year",
    "nova:month",
    "nova:year",
    "supernova:month",
    "supernova:year",
    "duo:month",
    "duo:year",
    "family:month",
    "family:year",
  ],
};

function click_button_with_text(text: string) {
  const button = Array.from(document.body.querySelectorAll("button")).find(
    (candidate) => candidate.textContent === text,
  );

  if (!button) throw new Error(`no button with text ${text}`);

  return act(async () => {
    button.click();
  });
}

function plan_inputs(): HTMLInputElement[] {
  return Array.from(
    document.body.querySelectorAll<HTMLInputElement>(
      'input[name="special_offer_plan"]',
    ),
  );
}

function plan_input(code: string): HTMLInputElement {
  const input = plan_inputs().find((candidate) => candidate.value === code);

  if (!input) throw new Error(`no plan option ${code}`);

  return input;
}

function choose_plan(code: string) {
  return act(async () => {
    plan_input(code).click();
  });
}

function hero_text(): string {
  return (
    document.body.querySelector(".special_offer_hero_plan")?.textContent ?? ""
  );
}

describe("SpecialOfferModal under the Black Friday offer", () => {
  beforeEach(() => {
    reset_unasked_window();
    close_special_offer();
    window.history.pushState({}, "", "/");
    vi.mocked(start_hosted_checkout).mockClear();
    vi.mocked(create_family_group).mockClear();
    h.status = { status: BLACK_FRIDAY_STATUS, is_loaded: true };
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    close_special_offer();
  });

  it("lists Star, Nova, Supernova, Duo, and Family", async () => {
    await open_then_mount();

    expect(plan_inputs().map((input) => input.value)).toEqual([
      "star",
      "nova",
      "supernova",
      "duo",
      "family",
    ]);
    expect(plan_input("nova").checked).toBe(true);
    expect(document.body.textContent).toContain(
      "settings.special_offer_black_friday_title",
    );
  });

  it("opens on the yearly price", async () => {
    await open_then_mount();

    expect(document.body.textContent).toContain("4349");
    expect(document.body.textContent).toContain("8699");
  });

  it("names the selected plan in the hero", async () => {
    await open_then_mount();

    expect(hero_text()).toBe("Nova");

    await choose_plan("supernova");

    expect(hero_text()).toBe("Supernova");
    expect(plan_input("supernova").checked).toBe(true);
  });

  it("disables Star on monthly and moves the choice to a covered plan", async () => {
    await open_then_mount();
    await choose_plan("star");
    await click_button_with_text("settings.billing_monthly");

    expect(plan_input("star").disabled).toBe(true);
    expect(plan_input("nova").checked).toBe(true);
    expect(hero_text()).toBe("Nova");
    expect(document.body.textContent).toContain(
      "settings.special_offer_not_on_star_monthly",
    );
    expect(document.body.textContent).toContain("settings.special_offer_cta");
  });

  it("shows the monthly offer and list prices for each plan", async () => {
    await open_then_mount();
    await click_button_with_text("settings.billing_monthly");

    expect(document.body.textContent).toContain("449");
    expect(document.body.textContent).toContain("899");
    expect(document.body.textContent).toContain("1349");
    expect(document.body.textContent).toContain("2699");
  });

  it("shows no offer button when no plan is covered on that term", async () => {
    h.status = {
      status: {
        ...BLACK_FRIDAY_STATUS,
        eligible_terms: ["star:year", "nova:year", "duo:year"],
      },
      is_loaded: true,
    };
    await open_then_mount();
    await choose_plan("duo");
    await click_button_with_text("settings.billing_monthly");

    expect(plan_input("duo").disabled).toBe(true);
    expect(plan_input("duo").checked).toBe(true);
    expect(document.body.textContent).not.toContain(
      "settings.special_offer_cta",
    );
  });

  it("starts card checkout for Supernova yearly with the offer flag", async () => {
    await open_then_mount();
    await act(async () => {
      request_special_offer_checkout("year", "supernova");
    });
    await click_button_with_text("card");

    expect(start_hosted_checkout).toHaveBeenCalledWith(
      "supernova",
      "year",
      expect.any(String),
      undefined,
      undefined,
      true,
    );
  });

  it("starts family checkout for Family yearly with the offer flag", async () => {
    await open_then_mount();
    await act(async () => {
      request_special_offer_checkout("year", "family");
    });
    await click_button_with_text("card");

    expect(create_family_group).toHaveBeenCalledWith(
      "family",
      "year",
      expect.any(String),
      expect.any(String),
      undefined,
      true,
    );
    expect(start_hosted_checkout).not.toHaveBeenCalled();
  });

  it("does not send the offer flag for Star monthly", async () => {
    await open_then_mount();
    await act(async () => {
      request_special_offer_checkout("month", "star");
    });
    await click_button_with_text("card");

    expect(start_hosted_checkout).toHaveBeenCalledWith(
      "star",
      "month",
      expect.any(String),
      undefined,
      undefined,
      undefined,
    );
  });
});

const LOCALE_CASES: { language: string; stored: string | null }[] = [
  { language: "en-AU", stored: null },
  { language: "en-GB", stored: null },
  { language: "en-US", stored: null },
  { language: "en-NZ", stored: null },
  { language: "en-CA", stored: null },
  { language: "en-IN", stored: null },
  { language: "de-DE", stored: null },
  { language: "ja-JP", stored: null },
  { language: "en-AU", stored: "gbp" },
  { language: "en-AU", stored: "aud" },
];

describe("SpecialOfferModal currency", () => {
  let language_spy: ReturnType<typeof vi.spyOn> | null = null;

  beforeEach(() => {

    reset_unasked_window();
    close_special_offer();
    window.history.pushState({}, "", "/");
    vi.mocked(start_hosted_checkout).mockClear();
    h.method_props.length = 0;
    h.crypto_props.length = 0;
    h.status = { status: BLACK_FRIDAY_STATUS, is_loaded: true };
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    close_special_offer();
    language_spy?.mockRestore();
    language_spy = null;
    localStorage.removeItem("aster_preferred_currency");
  });

  for (const { language, stored } of LOCALE_CASES) {
    const label = stored ? `${language} with ${stored} saved` : language;

    it(`shows and charges offer prices in USD for ${label}`, async () => {
      language_spy = vi
        .spyOn(navigator, "language", "get")
        .mockReturnValue(language);
      if (stored) localStorage.setItem("aster_preferred_currency", stored);

      await open_then_mount();

      const text = document.body.textContent ?? "";

      expect(text).toContain("usd:4349");
      expect(text).toContain("usd:8699");
      expect(text).toContain("settings.special_offer_prices_in_usd");
      expect(text).not.toMatch(/(gbp|aud|eur|cad|nzd|inr|jpy):/);

      await act(async () => {
        request_special_offer_checkout("year", "supernova");
      });
      await click_button_with_text("card");

      expect(
        h.method_props.every((props) => props.card_currency === "usd"),
      ).toBe(true);
      expect(
        h.crypto_props.every((props) => props.preferred_currency === "usd"),
      ).toBe(true);
      expect(start_hosted_checkout).toHaveBeenCalledWith(
        "supernova",
        "year",
        "usd",
        undefined,
        undefined,
        true,
      );
    });
  }
});

const GIFT_STATUS: Partial<SpecialOfferStatus> = {
  available: false,
  auto_show: false,
  shown: false,
  dismissed: false,
  plan_code: "nova",
  percent_off: 40,
  duration_months: 12,
  eligible_terms: [],
  gifts_enabled: true,
  gift_percent_off: 40,
  gift_plan_codes: ["star", "nova", "supernova", "duo", "family"],
};

const HOLIDAY_FREE_STATUS: Partial<SpecialOfferStatus> = {
  ...GIFT_STATUS,
  available: true,
  theme: "holiday",
  ends_at: "2099-01-04T07:59:59Z",
  eligible_terms: ["star:year", "nova:year", "nova:month"],
};

function gift_input(code: string): HTMLInputElement {
  const input = document.body.querySelector<HTMLInputElement>(
    `input[name="special_offer_gift_plan"][value="${code}"]`,
  );

  if (!input) throw new Error(`no gift option ${code}`);

  return input;
}

describe("SpecialOfferModal gifts", () => {
  beforeEach(() => {
    reset_unasked_window();
    close_special_offer();
    window.history.pushState({}, "", "/");
    h.update_preference.mockClear();
    h.open_gift_checkout.mockClear();
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    close_special_offer();
    h.plan_code = "free";
  });

  it("shows only the gift option to a paid user", async () => {
    h.plan_code = "nova";
    h.status = { status: GIFT_STATUS, is_loaded: true };
    await open_then_mount();

    const text = document.body.textContent ?? "";

    expect(get_special_offer_snapshot().is_open).toBe(true);
    expect(text).not.toContain("settings.holiday_offer_for_me");
    expect(text).not.toContain("settings.holiday_offer_as_gift");
    expect(text).toContain("settings.gift_modal_title");
    expect(text).toContain("settings.gift_recipient_benefit");
    expect(text).toContain("settings.gift_cta_full");
    expect(text).toContain("settings.gift_how_it_works");
    expect(text).not.toContain("settings.special_offer_cta");
    expect(text).toContain("usd:5219");
  });

  it("shows the gift offer end date", async () => {
    h.plan_code = "nova";
    h.status = {
      status: { ...GIFT_STATUS, ends_at: "2099-01-04T07:59:59Z" },
      is_loaded: true,
    };
    await open_then_mount();

    expect(
      document.body.querySelector('[data-testid="hero_ends"]')?.textContent,
    ).toBeTruthy();
    expect(document.body.textContent).not.toContain(
      "settings.gift_offer_ends_on",
    );
  });

  it("keeps both options for a free user", async () => {
    h.status = { status: HOLIDAY_FREE_STATUS, is_loaded: true };
    await open_then_mount();

    const text = document.body.textContent ?? "";

    expect(text).toContain("settings.holiday_offer_for_me");
    expect(text).toContain("settings.holiday_offer_as_gift");
  });

  it("prices shorter gifts and blocks Star for one month", async () => {
    h.plan_code = "nova";
    h.status = { status: GIFT_STATUS, is_loaded: true };
    await open_then_mount();

    await click_button_with_text("settings.gift_term_3_months");
    expect(document.body.textContent).toContain("usd:538");
    expect(gift_input("star").disabled).toBe(false);

    await click_button_with_text("settings.gift_term_1_month");
    expect(gift_input("star").disabled).toBe(true);
    expect(gift_input("nova").checked).toBe(true);
    expect(document.body.textContent).toContain("settings.gift_star_min_term");
    expect(document.body.textContent).toContain("usd:539");

    await click_button_with_text("settings.gift_cta_full");
    expect(h.open_gift_checkout).toHaveBeenCalledWith("nova", 1);
  });

  it("hides the gift button for good from a paid user's pop-up", async () => {
    h.plan_code = "nova";
    h.status = { status: GIFT_STATUS, is_loaded: true };
    await open_then_mount();

    await click_button_with_text("settings.gift_button_dont_show");

    expect(h.update_preference).toHaveBeenCalledWith(
      "gift_button_dismissed",
      true,
      true,
    );
    expect(get_special_offer_snapshot().is_open).toBe(false);
  });

  it.each([
    ["gifts turn off", { ...GIFT_STATUS, gifts_enabled: false, gift_plan_codes: [] }],
    ["the status is gone", null],
  ])(
    "never turns a paid user's gift pop-up into the free offer when %s",
    async (_label, next_status) => {
      const toast_module = await import("@/components/toast/simple_toast");
      const status_module = await import("@/stores/special_offer_status");
      const toast = vi.mocked(toast_module.show_toast);
      const dismissed = vi.mocked(status_module.record_special_offer_dismissed);

      toast.mockClear();
      dismissed.mockClear();
      h.plan_code = "nova";
      h.status = { status: GIFT_STATUS, is_loaded: true };
      await open_then_mount();

      h.status = {
        status: next_status as Partial<SpecialOfferStatus> | null,
        is_loaded: true,
      };
      await act(async () => {
        root.render(<SpecialOfferModal />);
      });

      const text = document.body.textContent ?? "";

      expect(text).not.toContain("settings.special_offer_dismiss");
      expect(text).not.toContain("settings.special_offer_cta");
      expect(get_special_offer_snapshot().is_open).toBe(false);
      expect(toast).toHaveBeenCalledWith(
        "settings.gift_buy_unavailable",
        "error",
        4000,
      );
      expect(dismissed).not.toHaveBeenCalled();
    },
  );

  it("shows one notice when gifts stop during a paid user's checkout", async () => {
    const toast_module = await import("@/components/toast/simple_toast");
    const status_module = await import("@/stores/special_offer_status");
    const toast = vi.mocked(toast_module.show_toast);
    const refresh = vi.mocked(status_module.refresh_special_offer_status);

    toast.mockClear();
    h.plan_code = "nova";
    h.status = { status: GIFT_STATUS, is_loaded: true };
    h.open_gift_checkout.mockResolvedValueOnce({
      ok: false,
      error_key: "settings.gift_error_unavailable",
    } as { ok: boolean });
    refresh.mockImplementationOnce(async () => {
      h.status = {
        status: { ...GIFT_STATUS, gifts_enabled: false, gift_plan_codes: [] },
        is_loaded: true,
      };
    });
    await open_then_mount();

    await click_button_with_text("settings.gift_cta_full");
    await act(async () => {
      root.render(<SpecialOfferModal />);
    });

    const notices = toast.mock.calls.filter(([message]) =>
      [
        "settings.gift_error_unavailable",
        "settings.gift_buy_unavailable",
      ].includes(message as string),
    );

    expect(notices).toHaveLength(1);
    expect(get_special_offer_snapshot().is_open).toBe(false);
  });
});
