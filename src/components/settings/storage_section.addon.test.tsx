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

import { StorageSection } from "./storage_section";

import { purchase_storage_addon } from "@/services/api/billing";
import { get_storage_overview } from "@/services/api/storage";

vi.mock("@/services/api/mail", () => ({
  empty_spam: vi.fn(),
  empty_trash: vi.fn(),
}));

vi.mock("@/services/api/storage", () => ({
  get_storage_overview: vi.fn(),
}));

vi.mock("@/services/api/billing", () => ({
  cancel_storage_addon: vi.fn(),
  get_credits: vi.fn(async () => ({ data: null })),
  get_storage_addons: vi.fn(async () => ({ data: null })),
  purchase_storage_addon: vi.fn(),
  format_price: (cents: number) => `$${(cents / 100).toFixed(2)}`,
}));

vi.mock("@/services/api/request_cache", () => ({
  request_cache: { invalidate: vi.fn() },
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return {
    use_i18n: () => ({ t }),
    use_translation: () => ({ t }),
  };
});

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/settings/billing/storage_addons_section", () => ({
  StorageAddonsSection: (props: {
    on_purchase_addon: (addon: unknown) => void;
    on_cancel_addon: (addon: unknown) => void;
  }) => {
    const cancel = (billing_period: string) =>
      props.on_cancel_addon({
        user_addon_id: "ua1",
        addon_id: "a1",
        size_label: "100 GB",
        price_cents: 2999,
        billing_period,
      });

    return (
      <>
        <button
          onClick={() =>
            props.on_purchase_addon({
              id: "a1",
              name: "100 GB",
              price_cents: 299,
              billing_interval: "month",
            })
          }
        >
          buy
        </button>
        <button onClick={() => cancel("year")}>cancel year</button>
        <button onClick={() => cancel("month")}>cancel month</button>
      </>
    );
  },
}));

vi.mock("@/components/settings/billing/plan_payment_method_modal", () => ({
  PlanPaymentMethodModal: (props: {
    open: boolean;
    busy: boolean;
    plan_name: string;
    on_choose_card: () => void;
  }) =>
    props.open ? (
      <button
        data-busy={String(props.busy)}
        data-testid="pay"
        onClick={props.on_choose_card}
      >
        {props.plan_name}
      </button>
    ) : null,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { profile_color: "" } }),
}));

vi.mock("@/components/settings/hooks/use_storage_format", () => ({
  use_storage_format: () => ({
    storage_format: "aster",
    handle_storage_format_change: vi.fn(),
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("StorageSection add-ons", () => {
  let container: HTMLDivElement;
  let root: Root;

  const click = async (text: string) => {
    const button = Array.from(container.querySelectorAll("button")).find(
      (entry) => entry.textContent === text,
    )!;

    await act(async () => button.click());
  };

  const pay_button = () =>
    document.body.querySelector<HTMLButtonElement>("[data-testid='pay']");

  beforeEach(async () => {
    vi.clearAllMocks();
    vi.mocked(get_storage_overview).mockResolvedValue({
      data: {
        total_used_bytes: 1000,
        total_limit_bytes: 10000,
        percentage_used: 10,
        categories: [],
      },
    } as never);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => root.render(<StorageSection />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("keeps the payment window open and busy until checkout answers", async () => {
    let resolve_purchase: (value: unknown) => void = () => {};

    vi.mocked(purchase_storage_addon).mockReturnValue(
      new Promise((resolve) => {
        resolve_purchase = resolve;
      }) as never,
    );

    await click("buy");
    expect(pay_button()!.dataset.busy).toBe("false");

    await act(async () => pay_button()!.click());
    expect(purchase_storage_addon).toHaveBeenCalledTimes(1);
    expect(pay_button()!.dataset.busy).toBe("true");

    await act(async () => resolve_purchase({ error: "failed" }));
    expect(pay_button()!.dataset.busy).toBe("false");
    expect(pay_button()!.textContent).toBe("100 GB");
  });

  it("frees the payment window when the browser comes back to the page", async () => {
    vi.mocked(purchase_storage_addon).mockReturnValue(
      new Promise(() => {}) as never,
    );

    await click("buy");
    await act(async () => pay_button()!.click());
    expect(pay_button()!.dataset.busy).toBe("true");

    const page_show = new Event("pageshow");

    Object.defineProperty(page_show, "persisted", { value: true });
    await act(async () => {
      window.dispatchEvent(page_show);
    });
    expect(pay_button()!.dataset.busy).toBe("false");
  });

  it("shows the yearly price of a yearly add-on when it is canceled", async () => {
    await click("cancel year");

    expect(document.body.textContent).toContain("settings.per_year_short");
    expect(document.body.textContent).not.toContain("settings.per_month_short");
  });

  it("shows the monthly price of a monthly add-on when it is canceled", async () => {
    await click("cancel month");

    expect(document.body.textContent).toContain("settings.per_month_short");
    expect(document.body.textContent).not.toContain("settings.per_year_short");
  });
});
