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
import { describe, expect, it } from "vitest";

import { billing_alert_state, hosted_pay_url } from "./billing_alert_banner";

describe("hosted_pay_url", () => {
  it("accepts a stripe hosted invoice link", () => {
    expect(hosted_pay_url("https://invoice.stripe.com/i/acct_1/test_abc")).toBe(
      "https://invoice.stripe.com/i/acct_1/test_abc",
    );
  });

  it("rejects a missing link", () => {
    expect(hosted_pay_url(null)).toBeNull();
    expect(hosted_pay_url(undefined)).toBeNull();
    expect(hosted_pay_url("")).toBeNull();
  });

  it("rejects a link that is not stripe", () => {
    expect(hosted_pay_url("https://example.com/pay")).toBeNull();
  });

  it("rejects an insecure or malformed link", () => {
    expect(hosted_pay_url("http://invoice.stripe.com/i/acct_1")).toBeNull();
    expect(hosted_pay_url("javascript:alert(1)")).toBeNull();
    expect(hosted_pay_url("not a url")).toBeNull();
  });

  it("rejects a link with a port or user info", () => {
    expect(
      hosted_pay_url("https://invoice.stripe.com:8443/i/acct_1/test_abc"),
    ).toBeNull();
    expect(
      hosted_pay_url("https://user:pass@invoice.stripe.com/i/acct_1/test_abc"),
    ).toBeNull();
    expect(
      hosted_pay_url("https://user@invoice.stripe.com/i/acct_1/test_abc"),
    ).toBeNull();
  });

  it("rejects checkout and billing hosts", () => {
    expect(
      hosted_pay_url("https://checkout.stripe.com/c/pay/cs_live_a1b2c3"),
    ).toBeNull();
    expect(
      hosted_pay_url("https://billing.stripe.com/p/session/live_abc"),
    ).toBeNull();
  });

  it("matches the invoice host regardless of case", () => {
    expect(hosted_pay_url("https://INVOICE.STRIPE.COM/i/acct_1/test_abc")).toBe(
      "https://invoice.stripe.com/i/acct_1/test_abc",
    );
  });
});

describe("billing_alert_state", () => {
  const base = {
    payment_failed_at: null,
    cancel_at_period_end: false,
    grace_period_end: null,
    pay_url: "https://invoice.stripe.com/i/acct_1/test_abc",
    payment_action_required: false,
  };

  it("shows nothing for a healthy subscription", () => {
    expect(billing_alert_state(base)).toEqual({ kind: "none" });
  });

  it("asks to approve the payment when the bank needs it", () => {
    expect(
      billing_alert_state({ ...base, payment_action_required: true }),
    ).toEqual({
      kind: "confirm_payment",
      pay_url: "https://invoice.stripe.com/i/acct_1/test_abc",
    });
  });

  it("ignores an approval request without a trusted link", () => {
    expect(
      billing_alert_state({
        ...base,
        payment_action_required: true,
        pay_url: "https://example.com/pay",
      }),
    ).toEqual({ kind: "none" });
    expect(
      billing_alert_state({
        ...base,
        payment_action_required: true,
        pay_url: null,
      }),
    ).toEqual({ kind: "none" });
  });

  it("prefers the failed payment alert", () => {
    expect(
      billing_alert_state({
        ...base,
        payment_action_required: true,
        payment_failed_at: "2026-12-01T00:00:00Z",
      }).kind,
    ).toBe("past_due");
  });

  it("shows nothing once the plan is set to cancel", () => {
    expect(
      billing_alert_state({
        ...base,
        payment_action_required: true,
        cancel_at_period_end: true,
      }),
    ).toEqual({ kind: "none" });
  });
});
