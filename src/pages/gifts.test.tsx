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
import type { GiftSummary } from "@/services/api/gifts";

import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  gifts: [] as GiftSummary[],
  open_gift_checkout: vi.fn(async () => ({ ok: true })),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/upgrade/holiday_offer_hero", () => ({
  HolidayOfferHero: ({
    ends_on,
    show_snow,
  }: {
    ends_on?: string | null;
    show_snow?: boolean;
  }) => (
    <p>
      {ends_on ? `hero_ends:${ends_on} ` : ""}
      {`hero_snow:${String(show_snow ?? true)}`}
    </p>
  ),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/api/billing", () => ({
  format_price: (cents: number, currency = "usd") =>
    `${currency.toLowerCase()}:${cents}`,
  format_date: (value: string) => value,
}));

vi.mock("@/services/api/gifts", () => ({
  list_gifts: vi.fn(async () => ({ data: h.gifts })),
}));

vi.mock("@/lib/gift_checkout", async () => {
  const actual = await vi.importActual<typeof import("@/lib/gift_checkout")>(
    "@/lib/gift_checkout",
  );

  return { ...actual, open_gift_checkout: h.open_gift_checkout };
});

vi.mock("@/stores/special_offer_status", () => ({
  use_special_offer_status: () => ({
    is_loaded: true,
    status: {
      available: false,
      gifts_enabled: true,
      gift_percent_off: 40,
      gift_ends_at: "2099-01-04T07:59:59Z",
      gift_plan_codes: ["star", "nova", "supernova", "duo", "family"],
    },
  }),
}));

import GiftsPage from "./gifts";

let container: HTMLDivElement;
let root: Root;

async function mount() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/gifts"]}>
        <GiftsPage />
      </MemoryRouter>,
    );
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  h.gifts = [];
});

describe("GiftsPage", () => {
  it("turns the back arrow around in right-to-left languages", async () => {
    await mount();

    expect(
      container.querySelector('a[href="/"] svg')?.getAttribute("class"),
    ).toContain("rtl:-scale-x-100");
  });


  it("leads with the gift offer and hides an empty history", async () => {
    await mount();

    const text = container.textContent ?? "";

    expect(text).toContain("settings.gift_modal_title");
    expect(text).toContain("settings.gift_page_lead");
    expect(text).toContain("settings.gift_features_title");
    expect(text).toContain("settings.gift_cta_full");
    expect(text).toContain("plan_f_storage");
    expect(text).not.toContain("settings.gift_how_it_works_title");
    expect(text).not.toContain("settings.gift_support_line");
    expect(text).toContain("hero_ends:");
    expect(text).toContain("hero_snow:false");
    expect(
      container.querySelectorAll(".aster_island_row_icon svg").length,
    ).toBeGreaterThanOrEqual(8);
    expect(text).not.toContain("settings.gift_offer_ends_on");
    expect(text).toContain("settings.gift_how_it_works");
    expect(text).not.toContain("settings.gift_history_title");
  });

  it("lists past gifts below the offer", async () => {
    h.gifts = [
      {
        id: "g1",
        code: "AB12CD34",
        plan_code: "nova",
        status: "ready",
        created_at: "2026-12-14T10:00:00Z",
        redeemed_at: null,
        link: "https://example.com/gift/AB12CD34",
        term_months: 3,
      },
    ];
    await mount();

    const text = container.textContent ?? "";

    expect(text).toContain("settings.gift_history_title");
    expect(text.indexOf("settings.gift_cta_full")).toBeLessThan(
      text.indexOf("settings.gift_history_title"),
    );
    expect(text).toContain("settings.gift_page_body");
    expect(text).toContain("settings.gift_copy_link");
  });

  it("starts checkout for the chosen plan and length", async () => {
    await mount();

    const button = Array.from(container.querySelectorAll("button")).find(
      (node) => node.textContent?.includes("settings.gift_cta_full"),
    );

    await act(async () => {
      button?.click();
    });

    expect(h.open_gift_checkout).toHaveBeenCalledWith("star", 12);
  });

  it("shows the pending gift after checkout and then the real one", async () => {
    const gifts_module = await import("@/services/api/gifts");
    const list = vi.mocked(gifts_module.list_gifts);
    const ready_gift: GiftSummary = {
      id: "g2",
      code: "EF56GH78",
      plan_code: "nova",
      status: "ready",
      created_at: "2026-12-15T10:00:00Z",
      redeemed_at: null,
      link: "https://example.com/gift/EF56GH78",
      term_months: 12,
    };

    vi.useFakeTimers();
    try {
      list.mockClear();
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);

      await act(async () => {
        root.render(
          <MemoryRouter initialEntries={["/gifts?session_id=cs_test_1"]}>
            <GiftsPage />
          </MemoryRouter>,
        );
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });

      expect(container.textContent).toContain("settings.gift_history_title");
      expect(container.textContent).toContain("settings.gift_pending");

      h.gifts = [ready_gift];
      await act(async () => {
        await vi.advanceTimersByTimeAsync(3000);
      });

      expect(container.textContent).not.toContain("settings.gift_pending");
      expect(container.textContent).toContain("settings.gift_copy_link");
    } finally {
      vi.useRealTimers();
    }
  });

  it("puts the pending gift above a repeat buyer's gifts until it arrives", async () => {
    const { remember_known_gift_ids } = await import("@/lib/gift_checkout");
    const gift = (id: string, created_at: string): GiftSummary => ({
      id,
      code: `CODE${id}`,
      plan_code: "nova",
      status: "ready",
      created_at,
      redeemed_at: null,
      link: `https://example.com/gift/CODE${id}`,
      term_months: 12,
    });
    const earlier = [
      gift("g1", "2026-12-01T10:00:00Z"),
      gift("g2", "2026-12-02T10:00:00Z"),
    ];

    vi.useFakeTimers();
    try {
      remember_known_gift_ids(earlier.map((entry) => entry.id));
      h.gifts = earlier;
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);

      await act(async () => {
        root.render(
          <MemoryRouter initialEntries={["/gifts?session_id=cs_test_2"]}>
            <GiftsPage />
          </MemoryRouter>,
        );
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0);
      });

      const text = container.textContent ?? "";

      expect(text).toContain("settings.gift_pending");
      expect(text.indexOf("settings.gift_pending")).toBeLessThan(
        text.indexOf("settings.gift_row_title"),
      );
      expect(text.match(/settings\.gift_copy_link/g)).toHaveLength(2);

      await act(async () => {
        await vi.advanceTimersByTimeAsync(10000);
      });
      expect(container.textContent).toContain("settings.gift_pending");

      h.gifts = [gift("g3", "2026-12-15T10:00:00Z"), ...earlier];
      await act(async () => {
        await vi.advanceTimersByTimeAsync(3000);
      });

      expect(container.textContent).not.toContain("settings.gift_pending");
      expect(
        container.textContent?.match(/settings\.gift_copy_link/g),
      ).toHaveLength(3);
    } finally {
      vi.useRealTimers();
    }
  });
});
