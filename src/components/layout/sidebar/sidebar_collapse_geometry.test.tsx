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
import type { DecryptedTag } from "@/hooks/use_tags";
import type { DecryptedFolder } from "@/hooks/use_folders";

import { act, createElement, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const stable_t = (k: string) => k;
  const i18n = { t: stable_t };

  return {
    use_i18n: () => i18n,
    use_translation: () => i18n,
  };
});

vi.mock("@/hooks/use_protected_folder", () => ({
  is_folder_unlocked: (id: string) => id !== "id_vault",
  count_unlocked_folders: () => 0,
  lock_all_folders: () => 0,
  lock_folder_by_id: () => true,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { muted_folder_tokens: [] },
    update_preference: () => {},
  }),
}));

vi.mock("@/components/ui/context_menu", async () => {
  const { createElement: h } = await import("react");

  return {
    ContextMenu: ({ children }: { children?: unknown }) =>
      h("div", { "data-folder-menu": "" }, children as never),
    ContextMenuTrigger: ({ children }: { children?: unknown }) => children,
    ContextMenuContent: ({ children }: { children?: unknown }) =>
      h("div", { "data-menu-content": "" }, children as never),
    ContextMenuItem: ({
      children,
      onClick,
      disabled,
      ...rest
    }: {
      children?: unknown;
      onClick?: () => void;
      disabled?: boolean;
    }) =>
      h(
        "button",
        { ...rest, type: "button", disabled, onClick },
        children as never,
      ),
    ContextMenuSeparator: () => h("hr"),
  };
});

import { SidebarFolders } from "./sidebar_folders";
import { SidebarTags } from "./sidebar_tags";
import { SidebarComposeButton } from "./sidebar_compose_button";
import { SidebarAccountSwitcher } from "./sidebar_account_switcher";

function entry(token: string, sort_order: number) {
  return {
    id: `id_${token}`,
    name: token,
    sort_order,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

const names = ["one", "two", "three", "four", "five", "six", "seven"];

const folders: DecryptedFolder[] = names.map((token, index) => ({
  ...entry(token, index),
  folder_token: token,
  is_system: false,
  is_locked: false,
  folder_type: "custom",
  is_password_protected: false,
  password_set: false,
}));

const tags: DecryptedTag[] = names.map((token, index) => ({
  ...entry(token, index),
  tag_token: token,
  color: "rgb(17, 34, 51)",
}));

const shared = {
  account_id: "acct_geometry",
  effective_selected: null,
  is_loading: false,
  handle_nav_click: (cb: () => void) => cb(),
  set_selected_item: () => {},
  navigate: () => {},
};

const cases: [string, (is_collapsed: boolean) => ReactElement][] = [
  [
    "folder rows",
    (is_collapsed) =>
      createElement(SidebarFolders, {
        ...shared,
        is_collapsed,
        folders,
        folders_expanded: false,
        set_folders_expanded: () => {},
        set_is_create_folder_open: () => {},
        set_password_modal_folder: () => {},
        on_reveal_section: () => {},
        handle_folder_modal: () => {},
        handle_folder_lock: () => {},
        folder_refs: { current: {} } as never,
      }),
  ],
  [
    "label rows",
    (is_collapsed) =>
      createElement(SidebarTags, {
        ...shared,
        is_collapsed,
        tags,
        labels_expanded: false,
        set_labels_expanded: () => {},
        set_is_create_tag_open: () => {},
        handle_tag_modal: () => {},
        tag_refs: { current: {} },
      }),
  ],
  [
    "the compose button",
    (is_collapsed) =>
      createElement(SidebarComposeButton, {
        is_collapsed,
        label: "compose",
        on_click: () => {},
      }),
  ],
  [
    "the bottom buttons",
    (is_collapsed) =>
      createElement(SidebarAccountSwitcher, {
        is_collapsed,
        storage_percentage: 90,
        storage_total_bytes: 1024,
        storage_used_bytes: 900,
        on_settings_click: () => {},
        on_toggle_collapse: () => {},
      }),
  ],
];

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const stylesheet_overrides = new Set([
  "justify-center",
  "px-0",
  "gap-2.5",
  "px-2.5",
  "w-4",
  "h-4",
  "w-5",
  "h-5",
]);

function layout_classes(node: Element): string {
  const classes = (node.getAttribute("class") ?? "").split(/\s+/);

  if (!node.closest(".sidebar-nav-btn")) return classes.join(" ");

  return classes.filter((name) => !stylesheet_overrides.has(name)).join(" ");
}

function box_chain(start: Element): string {
  const chain: string[] = [];

  for (
    let node: Element | null = start;
    node && node !== container;
    node = node.parentElement
  ) {
    const style = (node as HTMLElement).style;

    chain.push(
      [
        node.tagName,
        layout_classes(node),
        style.width,
        style.height,
        style.margin,
        style.padding,
        style.marginInlineStart,
        style.paddingInlineStart,
        style.paddingInlineEnd,
      ].join("|"),
    );
  }

  return chain.join(" < ");
}

function row_boxes(
  render: (is_collapsed: boolean) => ReactElement,
  is_collapsed: boolean,
): string[] {
  act(() => root.render(render(is_collapsed)));

  const rows = Array.from(
    container.querySelectorAll(
      "button.sidebar-nav-btn, button.sidebar_footer_row, button.sidebar-rail-btn, [data-sidebar-compose] > button, [data-onboarding='compose-button']",
    ),
  ).filter((row) => !row.closest("[data-sidebar-section-rail]"));

  return Array.from(new Set(rows)).map((row) => {
    const icon = Array.from(
      row.querySelectorAll("svg, img, div.rounded-full"),
    ).find((node) => !node.closest("[role='button']"));

    return box_chain(icon ?? row);
  });
}

describe.each(cases)("collapsing the sidebar keeps %s in place", (_n, render) => {
  it("draws the same icon boxes in both states", () => {
    const expanded = row_boxes(render, false);
    const collapsed = row_boxes(render, true);

    expect(expanded.length).toBeGreaterThan(0);
    expect(collapsed).toEqual(expanded);
  });
});
