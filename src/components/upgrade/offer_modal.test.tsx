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
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  snooze_offer: vi.fn(),
  t: (key: string) => key,
}));

vi.mock("./offer_state", () => ({
  dismiss_offer: vi.fn(),
  offer_discount_percent: () => 50,
  should_show_offer: () => true,
  snooze_offer: h.snooze_offer,
}));
vi.mock("./offer_led_hero", () => ({ OfferLedHero: () => null }));
vi.mock("react-router-dom", () => ({
  useLocation: () => ({ pathname: "/" }),
}));
vi.mock("@/components/ui/button", () => ({
  Button: ({ children }: { children: ReactNode }) => (
    <button type="button">{children}</button>
  ),
}));
vi.mock("@/components/ui/modal", () => ({
  Modal: ({ is_open, children }: { is_open: boolean; children: ReactNode }) =>
    is_open ? <div data-offer-open>{children}</div> : null,
  ModalBody: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  ModalDescription: ({ children }: { children: ReactNode }) => (
    <p>{children}</p>
  ),
  ModalFooter: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  ModalTitle: ({ children }: { children: ReactNode }) => <h2>{children}</h2>,
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ is_authenticated: true, is_adding_account: false }),
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/services/api/billing", () => ({
  format_price: (cents: number) => String(cents),
  get_subscription: async () => ({
    data: {
      plan: { code: "free" },
      pending_offer: {
        code: "BACK50",
        discount_label: "50% off",
        expires_at: "2099-01-01T00:00:00Z",
      },
    },
  }),
}));
vi.mock("@/components/settings/billing/billing_constants", () => ({
  PLAN_TIERS: [
    { id: "nova", name: "Nova", yearly_cents: 1200, is_recommended: true },
  ],
  convert_cents: (cents: number) => cents,
  detect_currency_from_locale: () => "usd",
}));
vi.mock("@/components/settings/billing/use_currency_rates", () => ({
  use_currency_rates: () => undefined,
}));
vi.mock("@/components/settings/billing/checkout_highlights", () => ({
  checkout_highlights: () => [],
}));
vi.mock("@/components/settings/billing/win_back_offer_card", () => ({
  days_until: () => 5,
}));
vi.mock("@/stores/upgrade_store", () => ({
  is_on_auth_route: () => false,
  show_offer_upgrade: vi.fn(),
  use_upgrade_state: () => ({ is_open: false }),
}));

const { OfferModal } = await import("./offer_modal");

let container: HTMLDivElement;
let root: Root;

async function show_and_wait() {
  await act(async () => root.render(<OfferModal />));
  await act(async () => {
    await vi.advanceTimersByTimeAsync(2_000);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  h.snooze_offer.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("OfferModal", () => {
  it("opens when nothing else is open", async () => {
    await show_and_wait();

    expect(container.querySelector("[data-offer-open]")).not.toBeNull();
    expect(h.snooze_offer).toHaveBeenCalledWith("BACK50");
  });

  it.each(["dialog", "alertdialog"])(
    "stays closed and unspent while a %s is open",
    async (role) => {
      const other = document.createElement("div");

      other.setAttribute("role", role);
      document.body.appendChild(other);
      await show_and_wait();

      expect(container.querySelector("[data-offer-open]")).toBeNull();
      expect(h.snooze_offer).not.toHaveBeenCalled();
    },
  );
});
