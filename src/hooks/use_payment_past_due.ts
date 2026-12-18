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
import { useEffect, useState } from "react";

import {
  get_subscription,
  type SubscriptionResponse,
} from "@/services/api/billing";
import { BILLING_UPDATED_EVENT } from "@/lib/payment_action";
import { exact_host_https_url, INVOICE_HOSTS } from "@/lib/payment_url";

export interface PaymentPastDueState {
  is_past_due: boolean;
  plan_name: string | null;
  days_left: number | null;
  pay_url: string | null;
  confirm_pay_url: string | null;
}

const POLL_INTERVAL_MS = 5 * 60 * 1000;
const FOCUS_RECHECK_MS = 30 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const PAST_DUE_STATUSES: ReadonlySet<string> = new Set(["past_due", "unpaid"]);

const INITIAL_STATE: PaymentPastDueState = {
  is_past_due: false,
  plan_name: null,
  days_left: null,
  pay_url: null,
  confirm_pay_url: null,
};

export function hosted_pay_url(
  value: string | null | undefined,
): string | null {
  return exact_host_https_url(value, INVOICE_HOSTS)?.toString() ?? null;
}

export function payment_past_due_state(
  subscription: Pick<
    SubscriptionResponse,
    | "status"
    | "plan"
    | "payment_failed_at"
    | "grace_period_end"
    | "pay_url"
    | "payment_action_required"
  >,
  now: number,
): PaymentPastDueState {
  const grace_end = subscription.grace_period_end
    ? new Date(subscription.grace_period_end).getTime()
    : null;
  const known_grace_end =
    grace_end !== null && !Number.isNaN(grace_end) ? grace_end : null;

  const grace_expired = known_grace_end !== null && known_grace_end <= now;
  const is_past_due =
    !grace_expired &&
    (PAST_DUE_STATUSES.has(subscription.status) ||
      (subscription.status === "active" &&
        Boolean(subscription.payment_failed_at)));

  const invoice_url = hosted_pay_url(subscription.pay_url);

  return {
    is_past_due,
    plan_name: subscription.plan.name,
    days_left:
      known_grace_end === null
        ? null
        : Math.max(0, Math.ceil((known_grace_end - now) / DAY_MS)),
    pay_url: is_past_due ? invoice_url : null,
    confirm_pay_url:
      !is_past_due && subscription.payment_action_required === true
        ? invoice_url
        : null,
  };
}

export function use_payment_past_due(): PaymentPastDueState {
  const [state, set_state] = useState<PaymentPastDueState>(INITIAL_STATE);

  useEffect(() => {
    let cancelled = false;
    let last_checked = 0;

    const run = async () => {
      last_checked = Date.now();
      const response = await get_subscription().catch(() => null);

      if (cancelled || !response?.data) return;
      set_state(payment_past_due_state(response.data, Date.now()));
    };

    const run_if_stale = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - last_checked < FOCUS_RECHECK_MS) return;
      void run();
    };

    const run_now = () => void run();

    void run();

    const interval = window.setInterval(run_now, POLL_INTERVAL_MS);

    window.addEventListener("focus", run_if_stale);
    document.addEventListener("visibilitychange", run_if_stale);
    window.addEventListener(BILLING_UPDATED_EVENT, run_now);
    window.addEventListener("aster:plan-changed", run_now);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.removeEventListener("focus", run_if_stale);
      document.removeEventListener("visibilitychange", run_if_stale);
      window.removeEventListener(BILLING_UPDATED_EVENT, run_now);
      window.removeEventListener("aster:plan-changed", run_now);
    };
  }, []);

  return state;
}
