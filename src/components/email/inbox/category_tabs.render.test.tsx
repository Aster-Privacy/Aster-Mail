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
import type { CategoryCounts } from "@/services/category_index";

import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children }: { children?: unknown }) => children as never,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      enabled_categories: ["promotions", "social"],
      custom_categories: [],
    },
  }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: null }),
}));

vi.mock("@/hooks/use_category_previews", () => ({
  use_category_previews: () => ({
    promotions: { sender: "Paybis Team", subject: "Get 20% off this week" },
  }),
  use_category_preview_list: () => [],
}));

const { CategoryTabs } = await import("./category_tabs");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(element: React.ReactElement): HTMLDivElement {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(element);
  });

  return container;
}

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

const counts = {
  primary: { total: 4, unread: 1, new_count: 0 },
  promotions: { total: 60, unread: 42, new_count: 42 },
  social: { total: 3, unread: 0, new_count: 0 },
} as unknown as CategoryCounts;

function tab_of(el: HTMLDivElement, label: string): HTMLButtonElement {
  const found = Array.from(el.querySelectorAll("button")).find((button) =>
    button.textContent?.includes(label),
  );

  expect(found, `no tab labelled ${label}`).toBeTruthy();

  return found as HTMLButtonElement;
}

describe("CategoryTabs", () => {
  it("centers the icon itself when the label is hidden", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );

    for (const tab of el.querySelectorAll("button")) {
      expect(tab.querySelector("svg")?.parentElement?.classList).toContain(
        "@max-[480px]/cats:justify-center",
      );
    }
  });

  it("keeps the full active indicator inside the clipped tab", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const indicator = tab_of(el, "category_primary").querySelector(".bg-brand");

    expect(indicator?.classList).toContain("bottom-0");
    expect(indicator?.classList).toContain("h-[3px]");
  });

  it("colors the new badge with the category token", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const promotions = tab_of(el, "category_promotions");
    const badge = promotions.querySelector(".aster_cat_badge");

    expect(badge?.textContent).toContain("42");
    expect(promotions.style.getPropertyValue("--cat-fg")).toBe(
      "var(--cat-green-fg)",
    );
    expect(promotions.style.getPropertyValue("--cat-soft")).toBe(
      "var(--cat-green-soft)",
    );
  });

  it("leaves the icon on the neutral text color", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const icon = tab_of(el, "category_promotions").querySelector("svg");

    expect(icon?.getAttribute("class")).toContain("text-txt-muted");
    expect(icon?.getAttribute("class")).not.toContain("--cat-fg");
  });

  it("keeps the active tab on the brand color, not the category color", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const primary = tab_of(el, "category_primary");

    expect(primary.className).toContain("text-brand");
    expect(primary.querySelector("svg")?.getAttribute("class")).toContain(
      "text-brand",
    );
  });

  it("previews the newest message on a tab with new mail", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );

    expect(tab_of(el, "category_promotions").textContent).toContain(
      "Paybis Team - Get 20% off this week",
    );
    expect(tab_of(el, "category_social").textContent).not.toContain("Paybis");
  });

  it("drops the preview from the tab you are viewing", () => {
    const el = render(
      <CategoryTabs
        active_category="promotions"
        counts={counts}
        on_change={() => {}}
      />,
    );

    expect(tab_of(el, "category_promotions").textContent).not.toContain(
      "Paybis",
    );
  });

  it("hides the new wording on the tab you are viewing", () => {
    const el = render(
      <CategoryTabs
        active_category="promotions"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const promotions = tab_of(el, "category_promotions");

    expect(promotions.textContent).not.toContain("mail.tab_new_count");
    expect(promotions.textContent).not.toContain("Paybis Team");
  });

  it("still counts the unread mail on the tab you are viewing", () => {
    const el = render(
      <CategoryTabs
        active_category="promotions"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const badge = tab_of(el, "category_promotions").querySelector(
      ".aster_cat_badge_muted",
    );

    expect(badge?.textContent).toBe("42");
  });

  it("leaves the inbox tab unbadged because the view header already counts it", () => {
    const el = render(
      <CategoryTabs
        active_category="promotions"
        counts={counts}
        on_change={() => {}}
      />,
    );

    expect(
      tab_of(el, "category_primary").querySelector(".aster_cat_badge"),
    ).toBeNull();
  });

  it("shows no badge on a tab with nothing unread", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );

    expect(
      tab_of(el, "category_social").querySelector(".aster_cat_badge"),
    ).toBeNull();
  });

  it("prefers the new wording over the plain count when mail is unseen", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const promotions = tab_of(el, "category_promotions");

    expect(promotions.textContent).toContain("mail.tab_new_count");
    expect(promotions.querySelector(".aster_cat_badge_muted")).toBeNull();
  });

  it("indicates unread mail the reporter had never opened", () => {
    const reported = {
      primary: { total: 4, unread: 1, new_count: 0 },
      promotions: { total: 9, unread: 1, new_count: 0 },
      social: { total: 3, unread: 1, new_count: 0 },
    } as unknown as CategoryCounts;
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={reported}
        on_change={() => {}}
      />,
    );

    for (const label of ["category_promotions", "category_social"]) {
      expect(
        tab_of(el, label).querySelector(".aster_cat_badge_muted")?.textContent,
        `no unread badge on ${label}`,
      ).toBe("1");
    }

    expect(
      tab_of(el, "category_primary").querySelector(".aster_cat_badge"),
    ).toBeNull();
  });

  it("keeps every tab on a single row of the same height", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const with_preview = tab_of(el, "category_promotions");
    const without_preview = tab_of(el, "category_social");
    const classes_of = (tab: HTMLButtonElement) => tab.className.split(" ");

    for (const tab of [with_preview, without_preview]) {
      expect(classes_of(tab)).toContain("h-12");
      expect(classes_of(tab)).toContain("items-center");
    }

    expect(with_preview.querySelector("span.h-\\[13px\\]")).toBeTruthy();
    expect(without_preview.querySelector("span.h-\\[13px\\]")).toBeNull();
    for (const tab of [with_preview, without_preview]) {
      expect(classes_of(tab)).toContain("overflow-hidden");
      expect(tab.querySelector("span.w-\\[124px\\]")).toBeNull();
    }
  });
  it("shows no count and no dot while the first index build is counting", () => {
    const el = render(
      <CategoryTabs
        counts_pending
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const promotions = tab_of(el, "category_promotions");

    expect(promotions.querySelector(".aster_cat_badge")).toBeNull();
    expect(promotions.textContent).not.toContain("42");
    expect(promotions.textContent).not.toContain("mail.tab_new_count");
    expect(el.querySelector("[class*='counting']")).toBeNull();
  });

  it("puts the label and the count on one text baseline", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const row = tab_of(el, "category_promotions").querySelector(
      ".aster_cat_badge",
    )?.parentElement;

    expect(row?.getAttribute("class")).toContain("items-baseline");
    expect(row?.getAttribute("class")).toContain("gap-1.5");
    expect(row?.getAttribute("class")).not.toContain("items-center");
  });

  it("shows the real count once the index has finished counting", () => {
    const el = render(
      <CategoryTabs
        active_category="primary"
        counts={counts}
        on_change={() => {}}
      />,
    );
    const promotions = tab_of(el, "category_promotions");

    expect(promotions.querySelector(".aster_cat_badge")?.textContent).toContain(
      "42",
    );
  });
});
