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

const probe = vi.hoisted(() => ({
  subscription: null as unknown,
  start_hosted_checkout: vi.fn(),
  purchase_storage_addon: vi.fn(),
  change_plan: vi.fn(),
  get_stripe_config: vi.fn(),
  load_stripe: vi.fn(),
  show_toast: vi.fn(),
}));

vi.mock("@stripe/stripe-js/pure", () => ({ loadStripe: probe.load_stripe }));

const PLANS = vi.hoisted(() => [
  { id: "p1", code: "star", name: "Star" },
  { id: "p2", code: "nova", name: "Nova" },
]);

vi.mock("@/services/api/billing", async (original) => ({
  ...(await original<object>()),
  get_subscription: async () => ({ data: probe.subscription }),
  get_available_plans: async () => ({ data: { plans: PLANS } }),
  get_billing_history: async () => ({ data: { items: [] } }),
  get_plan_limits: async () => ({ data: null }),
  get_storage_addons: async () => ({ data: null }),
  get_credits: async () => ({ data: null }),
  get_stripe_config: probe.get_stripe_config,
  change_plan: probe.change_plan,
  get_academic_discount_status: async () => ({ data: null }),
  start_hosted_checkout: probe.start_hosted_checkout,
  purchase_storage_addon: probe.purchase_storage_addon,
}));

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});

vi.mock("@/hooks/use_mail_stats", () => ({
  use_mail_stats: () => ({
    stats: { storage_total_bytes: 1000, storage_used_bytes: 10 },
  }),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/use_delayed_flag", () => ({
  SKELETON_MIN_VISIBLE_MS: 0,
  use_delayed_flag: () => false,
}));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({ user: null }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: probe.show_toast,
  TOAST_DURATION_BILLING_MS: 1000,
}));

vi.mock("@/lib/settings_links", () => ({ open_settings_target: vi.fn() }));

vi.mock("@/components/layout/storage_meter", () => ({
  scroll_to_storage_addons: vi.fn(),
}));

vi.mock("@/components/settings/billing/use_plan_features", () => ({
  use_plan_features: () => ({}),
}));

vi.mock("@/components/settings/billing/use_pause_status", () => ({
  pause_refresh_key: () => "",
  scheduled_pause_start: () => null,
  use_pause_status: () => ({ pause_status: null, reload: () => {} }),
}));

vi.mock("@/components/settings/billing/cancel_password", () => ({
  clear_cancel_password_cache: vi.fn(),
  get_cancel_password_hash: vi.fn(),
}));

vi.mock("@/components/settings/settings_skeleton", () => ({
  SettingsSkeleton: () => null,
}));

vi.mock("@/components/settings/billing/billing_hero_card", () => ({
  BillingHeroCard: (props: { on_upgrade_next: () => void }) => (
    <button data-testid="upgrade" onClick={props.on_upgrade_next} />
  ),
}));

vi.mock("@/components/settings/billing/storage_addons_section", () => ({
  StorageAddonsSection: (props: {
    on_purchase_addon: (addon: unknown) => void;
  }) => (
    <button
      data-testid="buy_addon"
      onClick={() =>
        props.on_purchase_addon({
          id: "a1",
          name: "100 GB",
          price_cents: 299,
          billing_interval: "month",
        })
      }
    />
  ),
}));

vi.mock("@/components/settings/billing/plan_payment_method_modal", () => ({
  PlanPaymentMethodModal: (props: {
    open: boolean;
    busy: boolean;
    plan_name: string;
    on_choose_card: (term_id?: string) => void;
  }) =>
    props.open ? (
      <button
        data-busy={String(props.busy)}
        data-testid="pay"
        onClick={() => props.on_choose_card("yearly")}
      >
        {props.plan_name}
      </button>
    ) : null,
}));

vi.mock("@/components/settings/billing/plan_change_confirm_modal", () => ({
  PlanChangeConfirmModal: (props: {
    open: boolean;
    plan_code: string;
    on_confirm: () => void;
  }) =>
    props.open ? (
      <button data-testid="plan_change" onClick={() => props.on_confirm()}>
        {props.plan_code}
      </button>
    ) : null,
}));

vi.mock("@/components/settings/billing/billing_more_section", () => ({
  BillingMoreRow: () => null,
  billing_row_icon: () => null,
}));
vi.mock("@/components/settings/billing/special_offer_billing_card", () => ({
  SpecialOfferBillingCard: () => null,
}));
vi.mock("@/components/settings/billing/billing_advantages_card", () => ({
  BillingAdvantagesCard: () => null,
}));
vi.mock("@/components/settings/billing/billing_notice_stack", () => ({
  BillingNoticeStack: () => null,
}));
vi.mock("@/components/settings/billing/available_plans_section", () => ({
  AvailablePlansSection: () => null,
}));
vi.mock("@/components/settings/billing/plan_comparison_section", () => ({
  PlanComparisonSection: () => null,
}));
vi.mock("@/components/settings/billing/credits_section", () => ({
  CreditsSection: () => null,
}));
vi.mock("@/components/settings/billing/academic_discount_section", () => ({
  AcademicDiscountSection: () => null,
}));
vi.mock("@/components/settings/billing/billing_history_section", () => ({
  BillingHistorySection: () => null,
}));
vi.mock("@/components/settings/billing/gift_billing_row", () => ({
  GiftBillingRow: () => null,
}));
vi.mock("@/components/settings/billing/billing_dialogs", () => ({
  BillingDialogs: () => null,
}));
vi.mock("@/components/settings/billing/crypto_addon_term_modal", () => ({
  CryptoAddonTermModal: () => null,
}));
vi.mock("@/components/settings/billing/crypto_term_modal", () => ({
  CryptoTermModal: () => null,
}));

import { BillingSection } from "./billing_section";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function subscription_on(code: string) {
  return {
    plan: { id: code, code, name: code, billing_period: "month" },
    storage: { total_limit_bytes: 1000 },
    payment_provider: "stripe",
    has_stripe_subscription: code !== "free",
    cancel_at_period_end: false,
  };
}

describe("BillingSection card checkout", () => {
  let container: HTMLDivElement;
  let root: Root;

  const find = (id: string) =>
    container.querySelector<HTMLElement>(`[data-testid='${id}']`);

  const click = async (id: string) => {
    await act(async () => find(id)!.click());
  };

  const open_page = async (plan_code: string) => {
    probe.subscription = subscription_on(plan_code);
    await act(async () => root.render(<BillingSection />));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  };

  beforeEach(() => {
    probe.start_hosted_checkout.mockReset();
    probe.purchase_storage_addon.mockReset();
    probe.change_plan.mockReset();
    probe.show_toast.mockReset();
    probe.load_stripe.mockReset();
    probe.get_stripe_config.mockReset();
    probe.get_stripe_config.mockResolvedValue({ data: null });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("keeps the plan window open and busy, and open after an error", async () => {
    let resolve_checkout: (value: unknown) => void = () => {};

    probe.start_hosted_checkout.mockReturnValue(
      new Promise((resolve) => {
        resolve_checkout = resolve;
      }),
    );
    await open_page("free");
    await click("upgrade");
    await click("pay");

    expect(probe.start_hosted_checkout).toHaveBeenCalledTimes(1);
    expect(find("pay")!.dataset.busy).toBe("true");

    await act(async () => resolve_checkout({ ok: false }));

    expect(find("pay")!.dataset.busy).toBe("false");
    expect(find("pay")!.textContent).toBe("Star");
  });

  it("moves on to the plan change question with a card subscription", async () => {
    await open_page("star");
    await click("upgrade");
    await click("pay");

    expect(find("pay")).toBeNull();
    expect(find("plan_change")!.textContent).toBe("nova");
    expect(probe.start_hosted_checkout).not.toHaveBeenCalled();
  });

  it("says the plan is active after a plan change", async () => {
    probe.change_plan.mockResolvedValue({ ok: true });
    await open_page("star");
    await click("upgrade");
    await click("pay");
    await click("plan_change");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(probe.change_plan).toHaveBeenCalledTimes(1);
    expect(probe.show_toast).toHaveBeenCalledWith(
      "settings.crypto_native_paid_body",
      "success",
    );
    expect(probe.show_toast).not.toHaveBeenCalledWith(
      "settings.payment_success",
      "success",
    );
  });

  it("keeps the plan change open after an error and closes it once done", async () => {
    probe.change_plan.mockResolvedValueOnce({ ok: false });
    await open_page("star");
    await click("upgrade");
    await click("pay");
    await click("plan_change");

    expect(probe.show_toast).toHaveBeenCalledWith(
      expect.any(String),
      "error",
      1000,
    );
    expect(find("plan_change")!.textContent).toBe("nova");

    probe.change_plan.mockResolvedValueOnce({ ok: true });
    await click("plan_change");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(probe.change_plan).toHaveBeenCalledTimes(2);
    expect(find("plan_change")).toBeNull();
  });

  it.each([
    ["needs a new card", { ok: false, server_code: "CARD_DECLINED" }],
    ["throws", null],
  ])("keeps the plan change open when it %s", async (_name, result) => {
    if (result) probe.change_plan.mockResolvedValue(result);
    else probe.change_plan.mockRejectedValue(new Error("offline"));
    await open_page("star");
    await click("upgrade");
    await click("pay");
    await click("plan_change");

    expect(probe.show_toast).toHaveBeenCalledWith(
      expect.any(String),
      "error",
      1000,
    );
    expect(find("plan_change")!.textContent).toBe("nova");
  });

  it("shows no checkout error when the card script does not load", async () => {
    probe.get_stripe_config.mockResolvedValue({
      data: { publishable_key: "pk_example", is_enabled: true },
    });
    probe.load_stripe.mockRejectedValue(new Error("blocked"));
    await open_page("star");

    expect(probe.load_stripe).toHaveBeenCalledTimes(1);
    expect(container.textContent).not.toContain("settings.failed_checkout");
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it("keeps the storage window open after an error", async () => {
    let resolve_purchase: (value: unknown) => void = () => {};

    probe.purchase_storage_addon.mockReturnValue(
      new Promise((resolve) => {
        resolve_purchase = resolve;
      }),
    );
    await open_page("free");
    await click("buy_addon");
    await click("pay");

    expect(find("pay")!.dataset.busy).toBe("true");

    await act(async () => resolve_purchase({ error: "failed" }));

    expect(find("pay")!.dataset.busy).toBe("false");
    expect(find("pay")!.textContent).toBe("100 GB");
  });
});
