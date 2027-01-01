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
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

interface LayoutPrefs {
  sidebar_section_order: string[];
  sidebar_hidden_items: string[];
  sidebar_item_order: string[];
}

const store = vi.hoisted(() => {
  const initial_state = () => ({
    sidebar_section_order: ["mail", "folders", "labels", "aliases"],
    sidebar_hidden_items: [] as string[],
    sidebar_item_order: [] as string[],
  });
  let state: Record<string, unknown> & ReturnType<typeof initial_state> =
    initial_state();
  const listeners = new Set<() => void>();
  const calls: Array<{ key: string; value: unknown; immediate?: boolean }> = [];

  return {
    get: () => state,
    reset: () => {
      state = initial_state();
    },
    set: (next: Partial<typeof state>) => {
      state = { ...state, ...next };
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
    calls,
  };
});

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string, params?: Record<string, string>) =>
    params?.name ? `${key}:${params.name}` : key;
  const i18n = { t };

  return { use_i18n: () => i18n };
});

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => {
    return {
      preferences: store.get(),
      update_preference: (key: string, value: unknown, immediate?: boolean) => {
        store.calls.push({ key, value, immediate });
        store.set({ [key]: value });
      },
      update_preferences: (
        updates: Record<string, unknown>,
        immediate?: boolean,
      ) => {
        Object.entries(updates).forEach(([key, value]) =>
          store.calls.push({ key, value, immediate }),
        );
        store.set(updates);
      },
    };
  },
}));

import { SidebarLayoutSetting } from "./sidebar_layout_setting";

import { DEFAULT_SIDEBAR_ORDER } from "@/lib/sidebar_order";

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let rendered = false;
let unsubscribe: (() => void) | null = null;

function set_prefs(next: Partial<LayoutPrefs>) {
  act(() => {
    store.set(next);
  });
}

function render_setting() {
  rendered = true;
  act(() => {
    root!.render(createElement(SidebarLayoutSetting));
  });
}

function prefs(): LayoutPrefs {
  return store.get();
}

function switch_for(label: string): HTMLInputElement {
  const input = container!.querySelector<HTMLInputElement>(
    `input[type="checkbox"][aria-label="${label}"]`,
  );

  if (!input) throw new Error(`switch ${label} not found`);

  return input;
}

function move_button(direction: "up" | "down", name: string) {
  const button = container!.querySelector<HTMLButtonElement>(
    `button[aria-label="settings.sidebar_move_section_${direction}:${name}"]`,
  );

  if (!button) throw new Error(`move ${direction} ${name} not found`);

  return button;
}

function find_reset_button(): HTMLButtonElement | undefined {
  return Array.from(container!.querySelectorAll("button")).find(
    (candidate) =>
      candidate.textContent?.trim() === "settings.reset_sidebar_layout",
  );
}

function listed_ids(): string[] {
  return Array.from(container!.querySelectorAll("[data-sidebar-order-id]")).map(
    (row) => row.getAttribute("data-sidebar-order-id")!,
  );
}

function press_on_handle(name: string, key: string) {
  const handle = container!.querySelector(
    `button[aria-label="settings.sidebar_drag_handle:${name}"]`,
  )!;

  act(() => {
    handle.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
  });
}

function click(element: HTMLElement) {
  act(() => {
    element.click();
  });
}

beforeEach(() => {
  localStorage.clear();
  store.calls.length = 0;
  store.reset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  rendered = false;
  unsubscribe = store.subscribe(() => {
    if (rendered) root?.render(createElement(SidebarLayoutSetting));
  });
});

afterEach(() => {
  unsubscribe?.();
  unsubscribe = null;
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  document.body.innerHTML = "";
});

describe("SidebarLayoutSetting", () => {
  it("lists everything in the sidebar in one list", () => {
    render_setting();

    expect(listed_ids()).toEqual([...DEFAULT_SIDEBAR_ORDER]);
  });

  it("cannot move the first row up or the last row down", () => {
    render_setting();

    expect(move_button("up", "mail.inbox").getAttribute("aria-disabled")).toBe(
      "true",
    );
    expect(
      move_button("down", "mail.inbox").getAttribute("aria-disabled"),
    ).toBe("false");
    expect(
      move_button("down", "common.aliases").getAttribute("aria-disabled"),
    ).toBe("true");
  });

  it("moves a mailbox and saves right away", () => {
    render_setting();
    click(move_button("up", "mail.drafts"));

    expect(listed_ids().slice(0, 5)).toEqual([
      "inbox",
      "sent",
      "scheduled",
      "drafts",
      "snoozed",
    ]);
    expect(prefs().sidebar_item_order).toEqual(listed_ids());
    expect(store.calls.every((call) => call.immediate === true)).toBe(true);
    expect(prefs().sidebar_hidden_items).toEqual([]);
  });

  it("moves a section and keeps older apps in step", () => {
    render_setting();
    click(move_button("up", "common.labels"));

    expect(listed_ids().slice(-3)).toEqual(["labels", "folders", "aliases"]);
    expect(prefs().sidebar_section_order).toEqual([
      "mail",
      "labels",
      "folders",
      "aliases",
    ]);
  });

  it("moves a row with the arrow keys on its handle", () => {
    render_setting();
    press_on_handle("mail.sent", "ArrowUp");

    expect(listed_ids().slice(0, 2)).toEqual(["sent", "inbox"]);
  });

  it("does not flip the switch when a drag ends on a row", () => {
    render_setting();
    const row = container!.querySelector('[data-sidebar-order-id="drafts"]')!;
    const label = row.querySelector(".aster_island_row")!;
    const pointer = (type: string, y: number) =>
      Object.assign(
        new MouseEvent(type, { bubbles: true, button: 0, clientY: y }),
        { pointerType: "mouse", pointerId: 1 },
      );

    act(() => {
      label.dispatchEvent(pointer("pointerdown", 10));
    });
    act(() => {
      window.dispatchEvent(pointer("pointermove", 40));
    });
    act(() => {
      window.dispatchEvent(pointer("pointerup", 40));
      label.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(prefs().sidebar_hidden_items).toEqual([]);
  });

  it("marks the rows tucked under More", () => {
    render_setting();
    const under = Array.from(
      container!.querySelectorAll("[data-under-more]"),
    ).map((row) => row.getAttribute("data-sidebar-order-id"));

    expect(under).toEqual([
      "starred",
      "all",
      "archive",
      "spam",
      "trash",
      "subscriptions",
    ]);
  });

  it("offers no switch for Inbox or More", () => {
    render_setting();

    expect(
      container!.querySelector('input[aria-label="mail.inbox"]'),
    ).toBeNull();
    expect(
      container!.querySelector('input[aria-label="common.more"]'),
    ).toBeNull();
  });

  it("hides and shows a row", () => {
    render_setting();
    click(switch_for("common.labels"));
    expect(prefs().sidebar_hidden_items).toEqual(["labels"]);

    click(switch_for("common.labels"));
    expect(prefs().sidebar_hidden_items).toEqual([]);
  });

  it("turns showing every folder on and off and saves right away", () => {
    render_setting();

    expect(switch_for("settings.sidebar_show_all_folders").checked).toBe(false);

    click(switch_for("settings.sidebar_show_all_folders"));
    expect(store.calls.at(-1)).toEqual({
      key: "sidebar_folders_show_all",
      value: true,
      immediate: true,
    });
    expect(switch_for("settings.sidebar_show_all_folders").checked).toBe(true);
    expect(
      JSON.parse(localStorage.getItem("aster_sidebar_state") ?? "{}"),
    ).toEqual({ sidebar_folders_show_all: true });

    click(switch_for("settings.sidebar_show_all_folders"));
    expect(store.calls.at(-1)).toEqual({
      key: "sidebar_folders_show_all",
      value: false,
      immediate: true,
    });
    expect(prefs().sidebar_hidden_items).toEqual([]);
  });

  it("turns the Spam unread count on and off and saves right away", () => {
    render_setting();

    expect(switch_for("settings.sidebar_spam_unread_count").checked).toBe(
      false,
    );

    click(switch_for("settings.sidebar_spam_unread_count"));
    expect(store.calls.at(-1)).toEqual({
      key: "sidebar_spam_unread_count",
      value: true,
      immediate: true,
    });
    expect(switch_for("settings.sidebar_spam_unread_count").checked).toBe(true);

    click(switch_for("settings.sidebar_spam_unread_count"));
    expect(store.calls.at(-1)).toEqual({
      key: "sidebar_spam_unread_count",
      value: false,
      immediate: true,
    });
  });

  it("turns the label unread count on and off and saves right away", () => {
    render_setting();

    expect(switch_for("settings.sidebar_label_unread_count").checked).toBe(
      false,
    );

    click(switch_for("settings.sidebar_label_unread_count"));
    expect(store.calls.at(-1)).toEqual({
      key: "sidebar_label_unread_count",
      value: true,
      immediate: true,
    });
    expect(switch_for("settings.sidebar_label_unread_count").checked).toBe(
      true,
    );

    click(switch_for("settings.sidebar_label_unread_count"));
    expect(store.calls.at(-1)).toEqual({
      key: "sidebar_label_unread_count",
      value: false,
      immediate: true,
    });
  });

  it("keeps unknown hidden ids when toggling", () => {
    set_prefs({ sidebar_hidden_items: ["future_item"] });
    render_setting();
    click(switch_for("mail.spam"));

    expect(prefs().sidebar_hidden_items).toEqual(["future_item", "spam"]);
  });

  it("shows reset only after a change, and resets everything", () => {
    render_setting();
    expect(find_reset_button()).toBeUndefined();

    click(switch_for("mail.sent"));
    click(move_button("up", "common.aliases"));
    click(find_reset_button()!);

    expect(listed_ids()).toEqual([...DEFAULT_SIDEBAR_ORDER]);
    expect(prefs().sidebar_hidden_items).toEqual([]);
    expect(find_reset_button()).toBeUndefined();
  });

  it("keeps ids from newer apps when resetting", () => {
    set_prefs({
      sidebar_section_order: ["aliases", "calendar", "labels", "mail"],
      sidebar_hidden_items: ["calendar_tasks", "spam"],
      sidebar_item_order: ["calendar_row", "sent", "inbox"],
    });
    render_setting();
    click(find_reset_button()!);

    expect(prefs().sidebar_section_order).toContain("calendar");
    expect(prefs().sidebar_hidden_items).toEqual(["calendar_tasks"]);
    expect(prefs().sidebar_item_order.at(-1)).toBe("calendar_row");
  });
});
