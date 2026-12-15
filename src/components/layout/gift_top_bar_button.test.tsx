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
import type { SpecialOfferStatus } from "@/services/api/offers";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  plan_code: "nova" as string | null,
  status: null as Partial<SpecialOfferStatus> | null,
  preferences: { gift_button_dismissed: false },
  has_loaded_from_server: true,
  offers_enabled: true as boolean | null,
  show_special_offer: vi.fn(),
}));

vi.mock("@aster/ui", () => ({
  Button: (props: { children: unknown; onClick?: () => void }) => (
    <button type="button" onClick={props.onClick}>
      {props.children as never}
    </button>
  ),
  Tooltip: (props: { children: unknown }) => <>{props.children as never}</>,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/hooks/use_offer_preferences", () => ({
  use_in_app_offers_enabled: () => h.offers_enabled,
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ plan_code: h.plan_code }),
}));

vi.mock("@/stores/special_offer_status", () => ({
  use_special_offer_status: () => ({ status: h.status, is_loaded: true }),
}));

vi.mock("@/stores/special_offer_store", () => ({
  show_special_offer: h.show_special_offer,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: h.preferences,
    has_loaded_from_server: h.has_loaded_from_server,
    update_preference: (key: "gift_button_dismissed", value: boolean) => {
      h.preferences = { ...h.preferences, [key]: value };
    },
  }),
}));

import {
  GiftTopBarButton,
  is_gift_button_visible,
} from "./gift_top_bar_button";

const GIFT_STATUS: Partial<SpecialOfferStatus> = {
  available: false,
  gifts_enabled: true,
  gift_percent_off: 40,
  gift_plan_codes: ["star", "nova", "supernova", "duo", "family"],
};

let container: HTMLDivElement;
let root: Root;

async function render_button() {
  await act(async () => {
    root.render(<GiftTopBarButton />);
  });
}

function find_button(text: string): HTMLButtonElement | undefined {
  return Array.from(container.querySelectorAll("button")).find(
    (button) =>
      button.textContent === text || button.getAttribute("aria-label") === text,
  );
}

describe("is_gift_button_visible", () => {
  it("shows for a paid user while gifts run", () => {
    expect(is_gift_button_visible(GIFT_STATUS, "nova", false, true)).toBe(true);
  });

  it("stays hidden for free users, after dismissal, or without gifts", () => {
    expect(is_gift_button_visible(GIFT_STATUS, "free", false, true)).toBe(false);
    expect(is_gift_button_visible(GIFT_STATUS, null, false, true)).toBe(false);
    expect(is_gift_button_visible(GIFT_STATUS, "nova", true, true)).toBe(false);
    expect(
      is_gift_button_visible(
        { ...GIFT_STATUS, gifts_enabled: false },
        "nova",
        false,
        true,
      ),
    ).toBe(false);
    expect(
      is_gift_button_visible(
        { ...GIFT_STATUS, gift_percent_off: 0 },
        "nova",
        false,
        true,
      ),
    ).toBe(false);
    expect(
      is_gift_button_visible(
        { ...GIFT_STATUS, gift_plan_codes: [] },
        "nova",
        false,
        true,
      ),
    ).toBe(false);
    expect(is_gift_button_visible(null, "nova", false, true)).toBe(false);
  });

  it("stays hidden when in-app offers are off or unknown", () => {
    expect(is_gift_button_visible(GIFT_STATUS, "nova", false, false)).toBe(
      false,
    );
    expect(is_gift_button_visible(GIFT_STATUS, "nova", false, null)).toBe(
      false,
    );
  });
});

describe("GiftTopBarButton", () => {
  beforeEach(() => {
    h.plan_code = "nova";
    h.status = GIFT_STATUS;
    h.preferences = { gift_button_dismissed: false };
    h.has_loaded_from_server = true;
    h.offers_enabled = true;
    h.show_special_offer.mockClear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("opens the gift pop-up", async () => {
    await render_button();

    await act(async () => {
      find_button("settings.gift_buy_title")?.click();
    });

    expect(h.show_special_offer).toHaveBeenCalledWith("manual");
  });

  it("is gone after the user hides it", async () => {
    await render_button();
    expect(find_button("settings.gift_buy_title")).toBeDefined();

    await act(async () => {
      find_button("settings.gift_button_hide")?.click();
    });
    await render_button();

    expect(h.preferences.gift_button_dismissed).toBe(true);
    expect(find_button("settings.gift_buy_title")).toBeUndefined();
    expect(container.textContent).toBe("");
  });

  it("does not render for a user who turned off in-app offers", async () => {
    h.offers_enabled = false;
    await render_button();

    expect(container.textContent).toBe("");
    expect(find_button("settings.gift_buy_title")).toBeUndefined();
  });

  it("waits for saved preferences before it renders", async () => {
    h.has_loaded_from_server = false;
    await render_button();

    expect(container.textContent).toBe("");
    expect(find_button("settings.gift_buy_title")).toBeUndefined();

    h.has_loaded_from_server = true;
    await render_button();

    expect(find_button("settings.gift_buy_title")).toBeDefined();
  });

  it("does not render for a free user", async () => {
    h.plan_code = "free";
    await render_button();

    expect(container.textContent).toBe("");
  });
});
