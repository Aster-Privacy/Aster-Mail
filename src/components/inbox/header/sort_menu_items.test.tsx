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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
  update_preference: vi.fn(),
  ready: true,
  progress: { building: false, current: 0, total: 0, session: 0 },
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: h.preferences,
    update_preference: h.update_preference,
  }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key} ${JSON.stringify(params)}` : key,
  }),
}));

vi.mock("@/hooks/use_sort_index_ready", () => ({
  use_sort_index_ready: () => ({ ready: h.ready, progress: h.progress }),
}));

import { SortDropdown, SortMenuItems } from "./sort_menu_items";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function open_menu(
  view: string,
  active_filter = "all",
): Promise<HTMLElement> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root!.render(
      <DropdownMenu open>
        <DropdownMenuTrigger>open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <SortMenuItems active_filter={active_filter} current_view={view} />
        </DropdownMenuContent>
      </DropdownMenu>,
    );
  });

  return document.body.querySelector<HTMLElement>('[role="menu"]')!;
}

function item(menu: HTMLElement, test_id: string): HTMLElement {
  const found = menu.querySelector<HTMLElement>(`[data-testid="${test_id}"]`);

  expect(found, test_id).not.toBeNull();

  return found!;
}

function is_checked(el: HTMLElement): boolean {
  return el.querySelector("svg") !== null;
}

function is_disabled(el: HTMLElement): boolean {
  return (
    el.getAttribute("aria-disabled") === "true" ||
    el.hasAttribute("data-disabled")
  );
}

beforeEach(() => {
  h.preferences = { inbox_categories_enabled: false };
  h.update_preference.mockReset();
  h.ready = true;
  h.progress = { building: false, current: 0, total: 0, session: 0 };
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

describe("SortMenuItems", () => {
  it("shows the four fields with the active one checked", async () => {
    h.preferences.inbox_sort_field = "subject";
    const menu = await open_menu("archive");

    expect(
      ["date", "sender", "subject", "size"].map((field) => [
        field,
        is_checked(item(menu, `sort-field-${field}`)),
      ]),
    ).toEqual([
      ["date", false],
      ["sender", false],
      ["subject", true],
      ["size", false],
    ]);
  });

  it("direction labels follow the field", async () => {
    h.preferences.inbox_sort_field = "size";
    h.preferences.inbox_sort_order = "newest_first";
    const menu = await open_menu("archive");

    expect(item(menu, "sort-direction-newest_first").textContent).toBe(
      "mail.sort_largest_first",
    );
    expect(item(menu, "sort-direction-oldest_first").textContent).toBe(
      "mail.sort_smallest_first",
    );
    expect(is_checked(item(menu, "sort-direction-newest_first"))).toBe(true);
  });

  it("names text directions A to Z and dates newest and oldest", async () => {
    h.preferences.inbox_sort_field = "sender";
    let menu = await open_menu("archive");

    expect(item(menu, "sort-direction-newest_first").textContent).toBe(
      "mail.sort_a_to_z",
    );
    act(() => root?.unmount());
    container?.remove();

    h.preferences.inbox_sort_field = "date";
    menu = await open_menu("archive");

    expect(item(menu, "sort-direction-newest_first").textContent).toBe(
      "mail.newest_first",
    );
  });

  it("disables non-date fields while indexing and shows progress", async () => {
    h.ready = false;
    h.progress = { building: true, current: 250, total: 1000, session: 1 };
    const menu = await open_menu("archive");

    expect(is_disabled(item(menu, "sort-field-date"))).toBe(false);
    expect(is_disabled(item(menu, "sort-field-sender"))).toBe(true);
    expect(is_disabled(item(menu, "sort-field-size"))).toBe(true);
    expect(item(menu, "sort-field-reason").textContent).toBe(
      'mail.sort_waiting_for_index {"percent":25}',
    );
  });

  it("disables them in the inbox with categories on", async () => {
    h.preferences = {};
    const menu = await open_menu("inbox");

    expect(is_disabled(item(menu, "sort-field-sender"))).toBe(true);
    expect(item(menu, "sort-field-reason").textContent).toBe(
      "mail.sort_not_with_categories",
    );
  });

  it("disables them in views that only sort by date", async () => {
    const menu = await open_menu("tag-t1");

    expect(is_disabled(item(menu, "sort-field-subject"))).toBe(true);
    expect(item(menu, "sort-field-reason").textContent).toBe(
      "mail.sort_only_by_date_here",
    );
  });

  it("uses date wording where the saved field does not apply", async () => {
    h.preferences.inbox_sort_field = "size";
    const menu = await open_menu("tag-t1");

    expect(item(menu, "sort-direction-newest_first").textContent).toBe(
      "mail.newest_first",
    );
  });

  it("shows no reason line when every field is available", async () => {
    const menu = await open_menu("archive");

    expect(menu.querySelector('[data-testid="sort-field-reason"]')).toBeNull();
  });

  it("choosing Sender saves inbox_sort_field", async () => {
    const menu = await open_menu("archive");

    await act(async () => {
      item(menu, "sort-field-sender").click();
    });

    expect(h.update_preference).toHaveBeenCalledWith(
      "inbox_sort_field",
      "sender",
      true,
    );
  });

  it("choosing a direction saves inbox_sort_order", async () => {
    const menu = await open_menu("archive");

    await act(async () => {
      item(menu, "sort-direction-oldest_first").click();
    });

    expect(h.update_preference).toHaveBeenCalledWith(
      "inbox_sort_order",
      "oldest_first",
      true,
    );
  });

  it("uses date wording with the unread filter on", async () => {
    h.preferences.inbox_sort_field = "sender";
    const menu = await open_menu("archive", "unread");

    expect(is_disabled(item(menu, "sort-field-sender"))).toBe(true);
    expect(item(menu, "sort-field-reason").textContent).toBe(
      "mail.sort_only_by_date_here",
    );
    expect(item(menu, "sort-direction-newest_first").textContent).toBe(
      "mail.newest_first",
    );
  });
});

describe("SortDropdown", () => {
  async function render_button(): Promise<HTMLElement> {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root!.render(<SortDropdown active_filter="all" current_view="archive" />);
    });

    return container.querySelector<HTMLElement>(
      '[data-testid="sort-dropdown-trigger"]',
    )!;
  }

  it("names the current sort, like the contacts sort button", async () => {
    h.preferences.inbox_sort_field = "size";

    const trigger = await render_button();

    expect(trigger.getAttribute("aria-label")).toBe(
      "common.sort: mail.sort_field_size, mail.sort_largest_first",
    );
  });

  it("uses the bars-arrow icon, flipped for the reverse order", async () => {
    let trigger = await render_button();

    expect(trigger.getAttribute("data-sort-icon")).toBe("bars-arrow-down");
    act(() => root?.unmount());
    container?.remove();

    h.preferences.inbox_sort_order = "oldest_first";
    trigger = await render_button();

    expect(trigger.getAttribute("data-sort-icon")).toBe("bars-arrow-up");
  });

  it("marks itself active when the sort is not newest first by date", async () => {
    h.preferences.inbox_sort_field = "size";

    const trigger = await render_button();

    expect(trigger.getAttribute("data-active")).toBe("true");
  });

  it("is not active for the default sort", async () => {
    const trigger = await render_button();

    expect(trigger.getAttribute("data-active")).toBe("false");
  });
});
