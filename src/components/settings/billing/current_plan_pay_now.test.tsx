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
import type { SubscriptionResponse } from "@/services/api/billing";

import { afterEach, describe, expect, it, vi } from "vitest";
import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";

const open_external = vi.fn();

vi.mock("@/utils/open_link", () => ({
  open_external: (url: string) => open_external(url),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
    language: "en",
  }),
}));

const { CurrentPlanNotices } = await import("./current_plan_card");
const { reset_invoice_payment_state } = await import("@/lib/invoice_payment");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PAY_URL = "https://invoice.stripe.com/i/acct_1/test_abc";
const DAY_MS = 24 * 60 * 60 * 1000;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  open_external.mockReset();
  reset_invoice_payment_state();
});

async function render(element: ReactElement): Promise<HTMLDivElement> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(element);
  });

  return container;
}

function overdue(
  overrides: Partial<SubscriptionResponse>,
): SubscriptionResponse {
  return {
    plan: {
      id: "plan-1",
      code: "star",
      name: "Star",
      description: null,
      storage_limit_bytes: 1_000_000_000,
      price_cents: 299,
      billing_period: "month",
    },
    status: "past_due",
    cancel_at_period_end: true,
    current_period_start: "2026-11-25T00:00:00Z",
    current_period_end: "2026-12-25T00:00:00Z",
    storage: {
      used_bytes: 0,
      limit_bytes: 1_000_000_000,
      total_limit_bytes: 1_000_000_000,
      percentage_used: 0,
      is_over_limit: false,
    },
    currency: "usd",
    payment_failed_at: "2026-12-01T00:00:00Z",
    grace_period_end: new Date(Date.now() + 9 * DAY_MS).toISOString(),
    payment_provider: null,
    has_stripe_subscription: true,
    pay_url: PAY_URL,
    ...overrides,
  } as SubscriptionResponse;
}

function notices(
  subscription: SubscriptionResponse,
  has_payment_failed = true,
) {
  return (
    <CurrentPlanNotices
      grace_days_remaining={9}
      has_payment_failed={has_payment_failed}
      is_action_loading={false}
      is_over_limit={false}
      on_add_storage={() => {}}
      on_manage_billing={() => {}}
      on_reactivate={() => {}}
      on_renew_with_crypto={() => {}}
      subscription={subscription}
    />
  );
}

function buttons(el: HTMLElement): string[] {
  return Array.from(el.querySelectorAll("button")).map(
    (button) => button.textContent ?? "",
  );
}

describe("overdue invoice notice", () => {
  it("shows pay now before update payment method on a plan set to cancel", async () => {
    const el = await render(notices(overdue({})));
    const labels = buttons(el);
    const pay_index = labels.indexOf("common.pay_now");

    expect(pay_index).toBeGreaterThanOrEqual(0);
    expect(labels.indexOf("settings.update_payment_method")).toBeGreaterThan(
      pay_index,
    );
    expect(el.textContent).toContain("settings.payment_past_due_pay_body_days");
    expect(el.textContent).toContain('"plan":"Star"');
    expect(el.textContent).toContain('"days":9');

    const pay = Array.from(el.querySelectorAll("button")).find(
      (button) => button.textContent === "common.pay_now",
    )!;

    await act(async () => {
      pay.click();
    });
    expect(open_external).toHaveBeenCalledWith(PAY_URL);
  });

  it("shows the notice for a past due status without a failed payment date", async () => {
    const el = await render(
      notices(overdue({ payment_failed_at: null }), false),
    );

    expect(buttons(el)).toContain("common.pay_now");
  });

  it("keeps the old notice without a hosted invoice link", async () => {
    const el = await render(notices(overdue({ pay_url: null })));

    expect(buttons(el)).not.toContain("common.pay_now");
    expect(el.textContent).toContain("settings.payment_failed_warning");
  });
});
