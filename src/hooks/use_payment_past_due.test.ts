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

import { describe, expect, it } from "vitest";

import { payment_past_due_state } from "./use_payment_past_due";

const NOW = Date.parse("2026-12-09T00:00:00Z");

function subscription(
  overrides: Partial<SubscriptionResponse>,
): SubscriptionResponse {
  return {
    plan: { name: "Star" },
    status: "active",
    cancel_at_period_end: false,
    current_period_start: null,
    current_period_end: null,
    storage: {},
    currency: "usd",
    payment_failed_at: null,
    grace_period_end: null,
    pay_url: "https://invoice.stripe.com/i/acct_1/test_abc",
    payment_action_required: false,
    ...overrides,
  } as SubscriptionResponse;
}

describe("payment_past_due_state", () => {
  it("shows no banner for a healthy subscription", () => {
    const state = payment_past_due_state(subscription({}), NOW);

    expect(state.is_past_due).toBe(false);
    expect(state.confirm_pay_url).toBeNull();
  });

  it("offers the invoice link when the bank needs approval", () => {
    const state = payment_past_due_state(
      subscription({ payment_action_required: true }),
      NOW,
    );

    expect(state.is_past_due).toBe(false);
    expect(state.confirm_pay_url).toBe(
      "https://invoice.stripe.com/i/acct_1/test_abc",
    );
  });

  it("rejects a link that is not a hosted invoice", () => {
    const state = payment_past_due_state(
      subscription({
        payment_action_required: true,
        pay_url: "https://checkout.stripe.com/c/pay/cs_live_a1b2c3",
      }),
      NOW,
    );

    expect(state.confirm_pay_url).toBeNull();
  });

  it("keeps the past due banner ahead of the approval banner", () => {
    const state = payment_past_due_state(
      subscription({
        payment_action_required: true,
        payment_failed_at: "2026-12-01T00:00:00Z",
        grace_period_end: "2026-12-12T00:00:00Z",
      }),
      NOW,
    );

    expect(state.is_past_due).toBe(true);
    expect(state.days_left).toBe(3);
    expect(state.confirm_pay_url).toBeNull();
  });

  it("keeps the approval banner when the plan is set to cancel", () => {
    const state = payment_past_due_state(
      subscription({
        payment_action_required: true,
        cancel_at_period_end: true,
      }),
      NOW,
    );

    expect(state.confirm_pay_url).toBe(
      "https://invoice.stripe.com/i/acct_1/test_abc",
    );
  });

  it("shows the past due banner with a pay link when the plan is set to cancel", () => {
    const state = payment_past_due_state(
      subscription({
        status: "past_due",
        cancel_at_period_end: true,
        payment_failed_at: "2026-12-01T00:00:00Z",
        grace_period_end: "2026-12-18T00:00:00Z",
      }),
      NOW,
    );

    expect(state.is_past_due).toBe(true);
    expect(state.plan_name).toBe("Star");
    expect(state.days_left).toBe(9);
    expect(state.pay_url).toBe("https://invoice.stripe.com/i/acct_1/test_abc");
  });

  it("treats an unpaid subscription as past due", () => {
    const state = payment_past_due_state(
      subscription({ status: "unpaid" }),
      NOW,
    );

    expect(state.is_past_due).toBe(true);
    expect(state.days_left).toBeNull();
  });

  it("drops a pay link that is not a hosted invoice", () => {
    const state = payment_past_due_state(
      subscription({
        status: "past_due",
        pay_url: "https://example.com/pay",
      }),
      NOW,
    );

    expect(state.is_past_due).toBe(true);
    expect(state.pay_url).toBeNull();
  });

  it("stops once the grace period has ended", () => {
    const state = payment_past_due_state(
      subscription({
        status: "past_due",
        grace_period_end: "2026-12-08T00:00:00Z",
      }),
      NOW,
    );

    expect(state.is_past_due).toBe(false);
    expect(state.pay_url).toBeNull();
  });
});
