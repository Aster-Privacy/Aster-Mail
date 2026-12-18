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
import type { PaymentPastDueState } from "@/hooks/use_payment_past_due";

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

const { PaymentPastDueBanner } = await import("./payment_past_due_banner");
const { reset_invoice_payment_state } = await import("@/lib/invoice_payment");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PAY_URL = "https://invoice.stripe.com/i/acct_1/test_abc";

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

function past_due(
  overrides: Partial<PaymentPastDueState>,
): PaymentPastDueState {
  return {
    is_past_due: true,
    plan_name: "Star",
    days_left: 9,
    pay_url: PAY_URL,
    confirm_pay_url: null,
    ...overrides,
  };
}

function find_button(root_el: HTMLElement, label: string) {
  return Array.from(root_el.querySelectorAll("button")).find((button) =>
    (button.textContent ?? "").includes(label),
  );
}

describe("PaymentPastDueBanner", () => {
  it("offers pay now first and opens the invoice", async () => {
    const on_update_payment = vi.fn();
    const el = await render(
      <PaymentPastDueBanner
        on_update_payment={on_update_payment}
        state={past_due({})}
      />,
    );

    const labels = Array.from(el.querySelectorAll("button")).map(
      (button) => button.textContent ?? "",
    );
    const pay_index = labels.findIndex((label) =>
      label.includes("common.pay_now"),
    );
    const update_index = labels.findIndex((label) =>
      label.includes("settings.update_payment_method"),
    );

    expect(pay_index).toBeGreaterThanOrEqual(0);
    expect(update_index).toBeGreaterThan(pay_index);
    expect(el.textContent).toContain(
      "common.payment_past_due_pay_message_days",
    );
    expect(el.textContent).toContain('"plan":"Star"');
    expect(el.textContent).toContain('"days":9');

    await act(async () => {
      find_button(el, "common.pay_now")!.click();
    });
    expect(open_external).toHaveBeenCalledWith(PAY_URL);

    await act(async () => {
      find_button(el, "settings.update_payment_method")!.click();
    });
    expect(on_update_payment).toHaveBeenCalledTimes(1);
  });

  it("falls back to update payment without a pay link", async () => {
    const el = await render(
      <PaymentPastDueBanner
        on_update_payment={() => {}}
        state={past_due({ pay_url: null })}
      />,
    );

    expect(find_button(el, "common.pay_now")).toBeUndefined();
    expect(find_button(el, "common.payment_past_due_action")).toBeDefined();
  });

  it("renders nothing when the payment is not overdue", async () => {
    const el = await render(
      <PaymentPastDueBanner
        on_update_payment={() => {}}
        state={past_due({ is_past_due: false, pay_url: null })}
      />,
    );

    expect(el.textContent).toBe("");
  });
});
