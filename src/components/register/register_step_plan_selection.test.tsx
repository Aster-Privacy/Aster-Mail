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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { RegisterStepPlanSelection } from "./register_step_plan_selection";

import { set_checkout_confirming } from "@/lib/checkout_confirmation";
import { get_available_plans } from "@/services/api/billing";

const subscription = vi.hoisted(() => ({ code: "free" }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/api/billing", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/billing")>()),
  get_available_plans: vi.fn(async () => ({ data: { plans: [] } })),
  get_subscription: vi.fn(async () => ({
    data: { plan: { code: subscription.code } },
  })),
}));

vi.mock("@/components/settings/billing/use_currency_rates", () => ({
  use_currency_rates: () => {},
}));

let container: HTMLDivElement;
let root: Root;

const finalize = vi.fn(async () => {});

function plan_codes(): (string | null)[] {
  return Array.from(container.querySelectorAll("article[data-plan]")).map(
    (el) => el.getAttribute("data-plan"),
  );
}

async function click(label: string) {
  const button = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent?.trim() === label,
  );

  if (!button) throw new Error(`missing button ${label}`);

  await act(async () => button.click());
}

beforeEach(async () => {
  (
    globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  finalize.mockClear();
  (document.activeElement as HTMLElement | null)?.blur();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  const reg = {
    t: (key: string) => key,
    is_invited: false,
    finalize_registration: finalize,
    finish_plan_selection: finalize,
  } as unknown as UseRegistrationReturn;

  await act(async () => {
    root.render(<RegisterStepPlanSelection reg={reg} />);
  });
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("signup plan step", () => {
  it("offers every plan and the free choice while the plan list still loads", async () => {
    act(() => root.unmount());
    vi.mocked(get_available_plans).mockImplementationOnce(
      () => new Promise(() => {}),
    );
    root = createRoot(container);
    act(() => {
      root.render(
        <RegisterStepPlanSelection
          reg={
            {
              t: (key: string) => key,
              is_invited: false,
              finalize_registration: finalize,
            } as unknown as UseRegistrationReturn
          }
        />,
      );
    });

    expect(plan_codes()).toEqual(["free", "star", "nova", "supernova"]);
    await click("auth.plan_continue_as_free");
    expect(finalize).toHaveBeenCalledTimes(1);
  });

  it("moves the reading position to the title", () => {
    expect(document.activeElement?.textContent).toBe("plan_pricing.title");
  });

  it("shows the four personal plans with yearly billing selected", () => {
    expect(plan_codes()).toEqual(["free", "star", "nova", "supernova"]);
    expect(container.textContent).toContain("plan_pricing.per_month_annual");
    expect(container.textContent).toContain("plan_pricing.title");
    expect(container.textContent).toContain("plan_pricing.card_guarantee");
  });

  it("switches to the family plans", async () => {
    await click("plan_pricing.tab_family");

    expect(plan_codes()).toEqual(["duo", "family"]);
    expect(container.textContent).toContain("auth.plan_continue_as_free");
  });

  it("finishes signup from the free card", async () => {
    await click("plan_pricing.cta_free");

    expect(finalize).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["nova", 1],
    ["free", 0],
  ])(
    "on a plan change to %s, finishes signup %i times",
    async (code, times) => {
      subscription.code = code;
      await act(async () => {
        window.dispatchEvent(new CustomEvent("aster:plan-changed"));
      });
      expect(finalize).toHaveBeenCalledTimes(times);
    },
  );

  it("covers the plans while a payment is being confirmed", async () => {
    expect(container.querySelector(".fixed.inset-0")).toBeNull();
    await act(async () => set_checkout_confirming(true));
    expect(container.querySelector(".fixed.inset-0")).not.toBeNull();
    await act(async () => set_checkout_confirming(false));
    expect(container.querySelector(".fixed.inset-0")).toBeNull();
  });
});
