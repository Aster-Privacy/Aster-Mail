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

import {
  PlanPaymentMethodModal,
  type plan_term_option,
} from "./plan_payment_method_modal";

import { special_offer_checkout } from "@/lib/special_offer";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      params ? `${key}(${Object.values(params).join(",")})` : key,
  }),
}));

vi.mock("@/services/api/billing", () => ({
  format_price: (cents: number) => `$${(cents / 100).toFixed(2)}`,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TERMS: plan_term_option[] = [
  {
    id: "monthly",
    label: "settings.billing_monthly",
    per_month_cents: 299,
    total_cents: 299,
    save_cents: 0,
  },
  {
    id: "yearly",
    label: "settings.billing_yearly",
    per_month_cents: 249,
    total_cents: 2999,
    save_cents: 589,
  },
  {
    id: "biennial",
    label: "settings.biennial",
    per_month_cents: 208,
    total_cents: 4999,
    save_cents: 2177,
    crypto_only: true,
  },
];

function term_button(container: HTMLElement, id: string): HTMLButtonElement {
  const buttons = Array.from(container.querySelectorAll("button"));
  const index = TERMS.findIndex((term) => term.id === id);
  const match = buttons.find((button) =>
    button.textContent?.includes(TERMS[index].label),
  );

  if (!match) throw new Error(`term button not found: ${id}`);

  return match as HTMLButtonElement;
}

function method_button(container: HTMLElement, key: string): HTMLButtonElement {
  const match = Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent?.includes(key),
  );

  if (!match) throw new Error(`method button not found: ${key}`);

  return match as HTMLButtonElement;
}

describe("PlanPaymentMethodModal applied discount", () => {
  it.each([
    [25, "$22.49", "-$7.50"],
    [100, "$0.00", "-$29.99"],
    [null, "$29.99", null],
  ])("takes %s percent off the amount due", (percent, due, saved) => {
    const container = document.createElement("div");
    const root = createRoot(container);

    document.body.appendChild(container);
    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          applied_discount_percent={percent}
          on_choose_card={vi.fn()}
          on_choose_crypto={vi.fn()}
          on_close={vi.fn()}
          plan_name="Star"
          selected_term="yearly"
          term_options={TERMS}
        />,
      );
    });
    const amount = Array.from(
      document.body.querySelectorAll("aside span, span"),
    ).find(
      (el) => el.textContent === "settings.checkout_amount_due",
    )?.nextElementSibling;
    const discount = document.body.querySelector("[data-applied-discount]");

    expect(amount?.textContent).toBe(due);
    if (saved) expect(discount?.textContent).toContain(saved);
    else expect(discount).toBeNull();
    act(() => root.unmount());
    container.remove();
  });
});

describe("PlanPaymentMethodModal crypto-only terms", () => {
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

  function render(on_choose_card = vi.fn()) {
    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          on_choose_card={on_choose_card}
          on_choose_crypto={vi.fn()}
          on_close={vi.fn()}
          plan_name="Nova"
          selected_term="yearly"
          term_options={TERMS}
        />,
      );
    });

    return on_choose_card;
  }

  it("keeps card checkout available for terms Stripe can price", () => {
    render();

    const card = method_button(document.body, "settings.checkout_method_card");

    expect(card.disabled).toBe(false);
    expect(document.body.textContent).not.toContain(
      "settings.checkout_card_term_unavailable",
    );
  });

  it("blocks card checkout on a crypto-only term and says why", () => {
    const on_choose_card = render();

    act(() => {
      term_button(document.body, "biennial").click();
    });

    const card = method_button(document.body, "settings.checkout_method_card");

    expect(card.disabled).toBe(true);
    expect(document.body.textContent).toContain(
      "settings.checkout_card_term_unavailable",
    );

    act(() => card.click());
    expect(on_choose_card).not.toHaveBeenCalled();
  });
});

describe("PlanPaymentMethodModal special offer pricing", () => {
  let container: HTMLDivElement;
  let root: Root;

  const NOVA_TERMS: plan_term_option[] = [
    {
      id: "monthly",
      label: "settings.billing_monthly",
      per_month_cents: 899,
      total_cents: 899,
      save_cents: 0,
    },
    {
      id: "yearly",
      label: "settings.billing_yearly",
      per_month_cents: 725,
      total_cents: 8699,
      save_cents: 2089,
    },
    {
      id: "biennial",
      label: "settings.biennial",
      per_month_cents: 625,
      total_cents: 14999,
      save_cents: 6577,
      crypto_only: true,
    },
  ];

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  function render(
    with_offer: boolean,
    selected_term = "monthly",
    on_choose_crypto = vi.fn(),
  ) {
    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          on_choose_card={vi.fn()}
          on_choose_crypto={on_choose_crypto}
          on_close={vi.fn()}
          plan_name="Nova"
          selected_term={selected_term}
          special_offer={
            with_offer
              ? special_offer_checkout(true).plan_pricing("nova")
              : undefined
          }
          term_options={NOVA_TERMS}
        />,
      );
    });

    return on_choose_crypto;
  }

  function offer_price(selector: string): HTMLElement {
    const match = document.body.querySelector<HTMLElement>(selector);

    if (!match) throw new Error(`special offer price not found: ${selector}`);

    return match;
  }

  function struck_text(element: HTMLElement): string {
    return element.querySelector(".line-through")?.textContent ?? "";
  }

  it("discounts both methods on monthly billing", () => {
    render(true);

    const card = offer_price('[data-special-offer-price="card"]');
    const crypto = offer_price('[data-special-offer-price="crypto"]');

    for (const tile of [card, crypto]) {
      expect(struck_text(tile)).toBe("settings.checkout_term_per_month($8.99)");
      expect(tile.textContent).toContain(
        "settings.checkout_term_per_month($5.39)",
      );
      expect(tile.textContent).toContain(
        "settings.special_offer_save_badge(40)",
      );
    }

    const card_summary = offer_price('[data-special-offer-summary="card"]');

    expect(struck_text(card_summary)).toBe(
      "settings.checkout_term_per_month($8.99)",
    );
    expect(card_summary.textContent).toContain(
      "settings.checkout_term_per_month($5.39)",
    );
  });

  it("discounts both methods on yearly billing and prices the summary for it", () => {
    const on_choose_crypto = render(true, "yearly");

    const card = offer_price('[data-special-offer-price="card"]');

    expect(struck_text(card)).toBe("settings.checkout_term_per_month($7.25)");
    expect(card.textContent).toContain(
      "settings.checkout_term_per_month($4.35)",
    );
    expect(document.body.textContent).toContain("$52.19");

    const crypto = offer_price('[data-special-offer-price="crypto"]');

    expect(struck_text(crypto)).toBe("settings.checkout_term_per_month($7.25)");
    expect(crypto.textContent).toContain(
      "settings.checkout_term_per_month($4.35)",
    );

    act(() =>
      method_button(document.body, "settings.checkout_method_crypto").click(),
    );

    const crypto_summary = offer_price('[data-special-offer-summary="crypto"]');

    expect(crypto_summary.textContent).toContain(
      "settings.checkout_term_per_month($4.35)",
    );
    expect(document.body.textContent).toContain("$52.19");

    act(() => {
      method_button(document.body, "settings.special_offer_cta(40)").click();
    });

    expect(on_choose_crypto).toHaveBeenCalledWith("yearly");
  });

  it("charges full price on the two year term", () => {
    render(true, "biennial");

    expect(
      document.body.querySelector("[data-special-offer-price]"),
    ).toBeNull();
    expect(
      document.body.querySelector("[data-special-offer-summary] .line-through"),
    ).toBeNull();
    expect(
      document.body.querySelector('[data-special-offer-term="biennial"]'),
    ).toBeNull();
    expect(document.body.querySelector("aside")?.textContent).not.toContain(
      "settings.special_offer_save_badge",
    );
    expect(document.body.textContent).toContain(
      "settings.continue_to_checkout",
    );
  });

  it("offers a one-tap switch back to the discounted term", () => {
    const on_select_term = vi.fn();

    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          on_choose_card={vi.fn()}
          on_choose_crypto={vi.fn()}
          on_close={vi.fn()}
          on_select_term={on_select_term}
          plan_name="Nova"
          selected_term="biennial"
          special_offer={special_offer_checkout(true).plan_pricing("nova")}
          term_options={NOVA_TERMS}
        />,
      );
    });

    const switch_button = document.body.querySelector(
      "[data-special-offer-switch]",
    ) as HTMLButtonElement | null;

    expect(switch_button?.textContent).toBe(
      "settings.checkout_offer_switch_term(settings.billing_monthly,40)",
    );

    act(() => switch_button?.click());

    expect(on_select_term).toHaveBeenCalledWith("monthly");
    expect(
      document.body.querySelector('[data-special-offer-summary="card"]'),
    ).not.toBeNull();
    expect(
      document.body.querySelector("[data-special-offer-switch]"),
    ).toBeNull();
    expect(document.body.textContent).toContain(
      "settings.checkout_offer_renewal($5.39,12,$8.99)",
    );
  });

  it("shows the discount on the monthly term row while another term is selected", () => {
    render(true, "biennial");

    const monthly_row = document.body.querySelector(
      '[data-special-offer-term="monthly"]',
    );

    expect(monthly_row?.querySelector(".line-through")?.textContent).toBe(
      "settings.checkout_term_per_month($8.99)",
    );
    expect(monthly_row?.textContent).toContain(
      "settings.checkout_term_per_month($5.39)",
    );
  });

  function render_with_credits(with_offer: boolean, selected_term: string) {
    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          credit_balance_cents={500}
          on_choose_card={vi.fn()}
          on_choose_crypto={vi.fn()}
          on_close={vi.fn()}
          plan_name="Nova"
          selected_term={selected_term}
          special_offer={
            with_offer
              ? special_offer_checkout(true).plan_pricing("nova")
              : undefined
          }
          term_options={NOVA_TERMS}
        />,
      );
    });
  }

  it("hides the credits note when the card offer applies", () => {
    render_with_credits(true, "monthly");

    expect(document.body.textContent).not.toContain(
      "settings.credits_will_be_applied",
    );
  });

  it("keeps the credits note when the card offer does not apply", () => {
    render_with_credits(true, "biennial");

    expect(document.body.textContent).toContain(
      "settings.credits_will_be_applied($5.00)",
    );
  });

  it("adds no offer pricing without a special offer", () => {
    render(false);

    expect(
      document.body.querySelector("[data-special-offer-price]"),
    ).toBeNull();
    expect(document.body.querySelector(".line-through")).toBeNull();
    expect(document.body.textContent).not.toContain(
      "settings.special_offer_save_badge",
    );
  });
});

describe("PlanPaymentMethodModal card currency note", () => {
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

  function render(card_currency?: string) {
    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          card_currency={card_currency}
          on_choose_card={vi.fn()}
          on_choose_crypto={vi.fn()}
          on_close={vi.fn()}
          plan_name="Nova"
          selected_term="yearly"
          term_options={TERMS}
        />,
      );
    });
  }

  it("says the card is charged in USD when prices show another currency", () => {
    render("eur");

    expect(document.body.textContent).toContain(
      "settings.crypto_charged_in_usd",
    );
  });

  it("adds no note when prices already show USD", () => {
    render("usd");

    expect(document.body.textContent).not.toContain(
      "settings.crypto_charged_in_usd",
    );
  });

  it("adds no note without a card currency", () => {
    render();

    expect(document.body.textContent).not.toContain(
      "settings.crypto_charged_in_usd",
    );
  });
});

describe("PlanPaymentMethodModal promo slot", () => {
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

  function render(promo_slot?: string) {
    act(() => {
      root.render(
        <PlanPaymentMethodModal
          open
          on_choose_card={vi.fn()}
          on_choose_crypto={vi.fn()}
          on_close={vi.fn()}
          plan_name="Nova"
          promo_slot={promo_slot}
          selected_term="yearly"
          term_options={TERMS}
        />,
      );
    });
  }

  it("shows the promo entry inside the review step", () => {
    render("promo entry");

    expect(
      document.body.querySelector("[data-checkout-promo]")?.textContent,
    ).toBe("promo entry");
  });

  it("leaves the promo area out when no entry is passed", () => {
    render();

    expect(document.body.querySelector("[data-checkout-promo]")).toBeNull();
  });
});
