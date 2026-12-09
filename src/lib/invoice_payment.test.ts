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
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/utils/open_link", () => ({ open_external: vi.fn() }));

const { BILLING_UPDATED_EVENT } = await import("@/lib/payment_action");
const {
  open_invoice_payment,
  refresh_after_invoice_payment,
  reset_invoice_payment_state,
} = await import("./invoice_payment");

afterEach(() => {
  reset_invoice_payment_state();
  vi.useRealTimers();
});

describe("refresh_after_invoice_payment", () => {
  it("does nothing when no payment was started", () => {
    expect(refresh_after_invoice_payment()).toBe(false);
  });

  it("refreshes billing when the user comes back from paying", () => {
    vi.useFakeTimers();
    vi.setSystemTime(Date.parse("2026-12-09T00:00:00Z"));
    const listener = vi.fn();

    window.addEventListener(BILLING_UPDATED_EVENT, listener);
    open_invoice_payment("https://invoice.stripe.com/i/acct_1/test_abc");

    const started = Date.now();

    expect(refresh_after_invoice_payment(started + 500)).toBe(false);
    expect(refresh_after_invoice_payment(started + 60_000)).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(refresh_after_invoice_payment(started + 31 * 60_000)).toBe(false);
    window.removeEventListener(BILLING_UPDATED_EVENT, listener);
  });
});
