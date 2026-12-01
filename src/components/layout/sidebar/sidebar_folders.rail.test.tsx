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
import type { DecryptedFolder } from "@/hooks/use_folders";

import { act, createElement } from "react";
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

function folder(
  token: string,
  name: string,
  overrides: Partial<DecryptedFolder> = {},
): DecryptedFolder {
  return {
    id: `id_${token}`,
    folder_token: token,
    name,
    is_system: false,
    is_locked: false,
    folder_type: "custom",
    is_password_protected: false,
    password_set: false,
    sort_order: 0,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render_rail(folders: DecryptedFolder[], is_loading = false) {
  const handlers = {
    navigate: vi.fn(),
    set_selected_item: vi.fn(),
    set_is_create_folder_open: vi.fn(),
    set_password_modal_folder: vi.fn(),
    on_reveal_section: vi.fn(),
  };

  act(() => {
    root!.render(
      createElement(SidebarFolders, {
        account_id: "acct_rail",
        is_collapsed: true,
        effective_selected: null,
        folders,
        folders_expanded: false,
        set_folders_expanded: () => {},
        is_loading,
        handle_nav_click: (cb: () => void) => cb(),
        handle_folder_modal: () => {},
        handle_folder_lock: () => {},
        folder_refs: { current: {} } as never,
        ...handlers,
      }),
    );
  });

  return handlers;
}

function click_rail_button(): HTMLButtonElement {
  const button = container!.querySelector<HTMLButtonElement>(
    ".sidebar-rail-btn",
  );

  expect(button).not.toBeNull();
  act(() => button!.click());

  return button!;
}

describe("SidebarFolders rail button", () => {
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("starts creating a folder when there are none", () => {
    const handlers = render_rail([]);
    const button = click_rail_button();

    expect(button.getAttribute("data-rail-tip")).toBe("common.create_folder");
    expect(handlers.set_is_create_folder_open).toHaveBeenCalledWith(true);
    expect(handlers.on_reveal_section).not.toHaveBeenCalled();
  });

  it("opens the only folder", () => {
    const handlers = render_rail([folder("work", "Work")]);
    const button = click_rail_button();

    expect(button.getAttribute("data-rail-tip")).toBe("common.folders");
    expect(handlers.set_selected_item).toHaveBeenCalledWith("folder-work");
    expect(handlers.navigate).toHaveBeenCalledWith("/folder/work");
    expect(handlers.set_is_create_folder_open).not.toHaveBeenCalled();
  });

  it("opens the only top-level folder when system folders and subfolders exist", () => {
    const handlers = render_rail([
      folder("inbox", "Inbox", { is_system: true, folder_type: "inbox" }),
      folder("sent", "Sent", { is_system: true, folder_type: "sent" }),
      folder("feeds", "Feeds"),
      folder("news", "News", { parent_token: "feeds" }),
    ]);
    const button = click_rail_button();

    expect(button.getAttribute("data-rail-tip")).toBe("common.folders");
    expect(handlers.navigate).toHaveBeenCalledWith("/folder/feeds");
    expect(handlers.on_reveal_section).not.toHaveBeenCalled();
  });

  it("starts creating a folder when only system folders exist", () => {
    const handlers = render_rail([
      folder("inbox", "Inbox", { is_system: true, folder_type: "inbox" }),
    ]);
    const button = click_rail_button();

    expect(button.getAttribute("data-rail-tip")).toBe("common.create_folder");
    expect(handlers.set_is_create_folder_open).toHaveBeenCalledWith(true);
  });

  it("asks for the password before opening the only locked folder", () => {
    const handlers = render_rail([
      folder("vault", "Vault", {
        is_password_protected: true,
        password_set: true,
      }),
    ]);

    click_rail_button();

    expect(handlers.set_password_modal_folder).toHaveBeenCalledWith({
      folder_id: "id_vault",
      folder_name: "Vault",
      folder_token: "vault",
      mode: "unlock",
    });
    expect(handlers.navigate).not.toHaveBeenCalled();
  });

  it("expands the sidebar when there are several folders", () => {
    const handlers = render_rail([
      folder("work", "Work"),
      folder("home", "Home", { sort_order: 1 }),
    ]);

    click_rail_button();

    expect(handlers.on_reveal_section).toHaveBeenCalledTimes(1);
    expect(handlers.navigate).not.toHaveBeenCalled();
    expect(handlers.set_is_create_folder_open).not.toHaveBeenCalled();
  });

  it("does not offer to create a folder while folders are loading", () => {
    const handlers = render_rail([], true);

    click_rail_button();

    expect(handlers.set_is_create_folder_open).not.toHaveBeenCalled();
    expect(handlers.on_reveal_section).toHaveBeenCalledTimes(1);
  });
});
