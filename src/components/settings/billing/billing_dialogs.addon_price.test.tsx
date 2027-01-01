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

import { BillingDialogs } from "./billing_dialogs";

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/services/api/billing", async (original) => ({
  ...(await original<object>()),
  format_price: (cents: number) => `$${(cents / 100).toFixed(2)}`,
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
  TOAST_DURATION_BILLING_MS: 1000,
}));

vi.mock("@/components/settings/checkout_modal", () => ({
  CheckoutModal: () => null,
}));

vi.mock("@/components/settings/payment_methods_modal", () => ({
  PaymentMethodsModal: () => null,
}));

vi.mock("@/components/settings/billing/cancel_password", () => ({
  clear_cancel_password_cache: vi.fn(),
  verify_cancel_password: vi.fn(),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const noop = () => {};
const load_data = async () => {};

describe("cancel add-on dialog price", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it.each([
    ["year", "settings.per_year_short", "settings.per_month_short"],
    ["month", "settings.per_month_short", "settings.per_year_short"],
  ])("shows a %s price with its own period", async (period, shown, hidden) => {
    await act(async () => {
      root.render(
        <BillingDialogs
          show_cancel_addon_dialog
          addon_to_cancel={{
            user_addon_id: "ua1",
            addon_id: "a1",
            size_label: "100 GB",
            size_bytes: 100,
            price_cents: 2999,
            billing_period: period,
            state: "active",
            created_at: "2026-01-01T00:00:00Z",
            cancel_at_period_end: false,
          }}
          auto_add_card={false}
          cancel_password=""
          cancel_password_error=""
          cancel_reason={null}
          cancel_reason_text=""
          checkout_addon={null}
          handle_cancel={noop}
          handle_switch_billing={noop}
          is_action_loading={false}
          load_data={load_data}
          preferred_currency="usd"
          set_addon_to_cancel={noop}
          set_cancel_password={noop}
          set_cancel_password_error={noop}
          set_cancel_reason={noop}
          set_cancel_reason_text={noop}
          set_checkout_addon={noop}
          set_is_action_loading={noop}
          set_show_addon_checkout={noop}
          set_show_cancel_addon_dialog={noop}
          set_show_cancel_dialog={noop}
          set_show_cancel_password={noop}
          set_show_payment_methods={noop}
          set_show_switch_billing_dialog={noop}
          set_subscription={noop}
          show_addon_checkout={false}
          show_cancel_dialog={false}
          show_cancel_password={false}
          show_payment_methods={false}
          show_switch_billing_dialog={false}
          subscription={null}
          switch_preview={null}
          switch_preview_failed={false}
          switch_preview_loading={false}
          target_billing_interval="year"
          yearly_savings={null}
        />,
      );
    });

    expect(document.body.textContent).toContain(shown);
    expect(document.body.textContent).not.toContain(hidden);
  });
});
