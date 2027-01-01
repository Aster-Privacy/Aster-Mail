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

import { CreditsSection } from "./credits_section";

import {
  create_crypto_native_credit_invoice,
  get_credit_packages,
  get_crypto_native_coins,
  purchase_credits,
  type CreditPackageItem,
} from "@/services/api/billing";

vi.mock("@/services/api/billing", () => ({
  get_credit_packages: vi.fn(),
  purchase_credits: vi.fn(),
  purchase_credits_crypto: vi.fn(),
  get_crypto_native_coins: vi.fn(),
  create_crypto_native_credit_invoice: vi.fn(),
  get_credit_transactions: vi.fn(),
  update_credit_settings: vi.fn(),
  format_price: (cents: number) => `$${(cents / 100).toFixed(2)}`,
  format_date: () => "date",
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/settings/billing/billing_constants", () => ({
  convert_cents: (cents: number) => cents,
  notify_crypto_invoice_changed: vi.fn(),
}));

vi.mock("@/pages/crypto_invoice/prefetch", () => ({
  prefetch_crypto_invoice_page: vi.fn(),
}));

const mocked_packages = vi.mocked(get_credit_packages);
const mocked_purchase = vi.mocked(purchase_credits);
const mocked_coins = vi.mocked(get_crypto_native_coins);
const mocked_credit_invoice = vi.mocked(create_crypto_native_credit_invoice);

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PACKAGE: CreditPackageItem = {
  id: "pkg_1",
  price_cents: 500,
  amount_cents: 500,
  bonus_cents: 0,
} as CreditPackageItem;

const BONUS_PACKAGE: CreditPackageItem = {
  id: "pkg_25",
  price_cents: 2500,
  amount_cents: 2500,
  bonus_cents: 250,
} as CreditPackageItem;

describe("CreditsSection top-up bfcache restore", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render_section = async () => {
    await act(async () => {
      root.render(
        <MemoryRouter>
          <CreditsSection
            credit_balance={null}
            preferred_currency="usd"
            set_credit_balance={vi.fn()}
          />
        </MemoryRouter>,
      );
    });
  };

  const find_button = (text: string) =>
    Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes(text),
    ) as HTMLButtonElement | undefined;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    mocked_packages.mockReset();
    mocked_purchase.mockReset();
    mocked_coins.mockReset();
    mocked_credit_invoice.mockReset();
    mocked_packages.mockResolvedValue({ data: { packages: [PACKAGE] } });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.restoreAllMocks();
  });

  it("re-enables the buy button after a bfcache restore (pageshow persisted)", async () => {
    const assign = vi.fn();

    Object.defineProperty(window, "location", {
      value: { ...window.location, assign },
      writable: true,
    });

    let resolve_purchase:
      ((value: { data: { url: string } }) => void) | undefined;

    mocked_purchase.mockReturnValue(
      new Promise((resolve) => {
        resolve_purchase = resolve;
      }) as ReturnType<typeof purchase_credits>,
    );

    await render_section();

    await act(async () => {
      find_button("settings.top_up_credits")!.click();
    });

    const buy_button = find_button("settings.buy_credits")!;

    expect(buy_button.textContent).toContain("settings.buy_credits");
    expect(buy_button.disabled).toBe(false);

    await act(async () => {
      buy_button.click();
    });

    expect(find_button("settings.buying_credits")!.disabled).toBe(true);

    await act(async () => {
      resolve_purchase?.({
        data: { url: "https://checkout.stripe.com/c/pay/cs_test" },
      });
    });

    expect(assign).toHaveBeenCalledWith(
      "https://checkout.stripe.com/c/pay/cs_test",
    );
    expect(find_button("settings.buying_credits")!.disabled).toBe(true);

    await act(async () => {
      const evt = new Event("pageshow");

      Object.defineProperty(evt, "persisted", { value: true });
      window.dispatchEvent(evt);
    });

    const restored = find_button("settings.buy_credits")!;

    expect(restored.textContent).toContain("settings.buy_credits");
    expect(restored.disabled).toBe(false);
  });

  it("leaves the button untouched on a normal (non-persisted) pageshow", async () => {
    await render_section();

    await act(async () => {
      find_button("settings.top_up_credits")!.click();
    });

    await act(async () => {
      const evt = new Event("pageshow");

      Object.defineProperty(evt, "persisted", { value: false });
      window.dispatchEvent(evt);
    });

    expect(find_button("settings.buy_credits")!.disabled).toBe(false);
  });
});

describe("CreditsSection top-up review and pay", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render_section = async () => {
    await act(async () => {
      root.render(
        <MemoryRouter>
          <CreditsSection
            credit_balance={null}
            preferred_currency="usd"
            set_credit_balance={vi.fn()}
          />
        </MemoryRouter>,
      );
    });
  };

  const find_button = (text: string) =>
    Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes(text),
    ) as HTMLButtonElement | undefined;

  const open_picker = async () => {
    await render_section();
    await act(async () => {
      find_button("settings.top_up_credits")!.click();
    });
  };

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    mocked_packages.mockReset();
    mocked_purchase.mockReset();
    mocked_coins.mockReset();
    mocked_credit_invoice.mockReset();
    mocked_packages.mockResolvedValue({ data: { packages: [BONUS_PACKAGE] } });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.restoreAllMocks();
  });

  it("renders the order summary with the amount due", async () => {
    await open_picker();

    const dialog = document.body.querySelector('[role="dialog"]')!;
    const text = dialog.textContent ?? "";

    expect(text).toContain("settings.checkout_review_title");
    expect(text).toContain("settings.domain_purchase_order_summary");
    expect(text).toContain("settings.checkout_amount_due");
    expect(text).toContain("settings.payment_details");
    expect(text).toContain("$25.00");
  });

  const press_escape = () =>
    act(async () => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });

  const asks_to_discard = () =>
    Array.from(document.body.querySelectorAll('[role="dialog"]')).some((el) =>
      el.textContent?.includes("settings.checkout_abandon_title"),
    );

  it("closes an untouched pop-up when escape is pressed", async () => {
    await open_picker();
    await press_escape();

    await vi.waitFor(() =>
      expect(document.body.querySelector('[role="dialog"]')).toBeNull(),
    );
  });

  it("asks before escape discards a started payment", async () => {
    await open_picker();
    await act(async () => {
      Array.from(document.body.querySelectorAll('[role="radio"]'))
        .find((el) =>
          el.textContent?.includes("settings.checkout_method_crypto"),
        )!
        .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    await press_escape();
    expect(asks_to_discard()).toBe(true);

    await press_escape();
    await vi.waitFor(() => expect(asks_to_discard()).toBe(false));
    expect(document.body.querySelector('[role="dialog"]')).not.toBeNull();
  });

  it("asks before discarding a started payment", async () => {
    await open_picker();

    await act(async () => {
      Array.from(document.body.querySelectorAll('[role="radio"]'))
        .find((el) =>
          el.textContent?.includes("settings.checkout_method_crypto"),
        )!
        .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    await act(async () => {
      (
        document.body.querySelector(
          'button[aria-label="common.close"]',
        ) as HTMLButtonElement
      ).click();
    });

    expect(
      Array.from(document.body.querySelectorAll('[role="dialog"]')).some((el) =>
        el.textContent?.includes("settings.checkout_abandon_title"),
      ),
    ).toBe(true);
  });

  it("offers self-custodial coins for a crypto top-up", async () => {
    mocked_coins.mockResolvedValue({
      data: {
        enabled: true,
        coins: [
          {
            currency: "BTC",
            chain: "bitcoin",
            display_name: "Bitcoin",
            recommended: true,
          },
        ],
      },
    } as Awaited<ReturnType<typeof get_crypto_native_coins>>);
    mocked_credit_invoice.mockResolvedValue({
      data: { id: "inv_1" },
    } as Awaited<ReturnType<typeof create_crypto_native_credit_invoice>>);

    await open_picker();

    await act(async () => {
      Array.from(document.body.querySelectorAll('[role="radio"]'))
        .find((el) =>
          el.textContent?.includes("settings.checkout_method_crypto"),
        )!
        .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    await act(async () => {
      find_button("settings.buy_credits")!.click();
    });

    const coin_button = find_button("Bitcoin");

    expect(coin_button).toBeDefined();
    expect(find_button("settings.crypto_native_stripe_option")).toBeDefined();

    await act(async () => {
      coin_button!.click();
    });

    expect(mocked_credit_invoice).toHaveBeenCalledWith(
      "pkg_25",
      "BTC",
      "bitcoin",
    );
    expect(mocked_purchase).not.toHaveBeenCalled();
  });
});
