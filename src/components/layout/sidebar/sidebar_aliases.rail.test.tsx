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
import type { ReactNode } from "react";
import type { DecryptedEmailAlias } from "@/services/api/aliases";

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

vi.mock("@/components/layout/sidebar/alias_context_menu", () => ({
  AliasContextMenu: ({ children }: { children: ReactNode }) => children,
}));

import { SidebarAliases } from "./sidebar_aliases";

function make_alias(id: string, full_address: string): DecryptedEmailAlias {
  const [local_part, domain] = full_address.split("@");

  return {
    id,
    local_part,
    domain,
    full_address,
    alias_address_hash: `hash-${id}`,
    is_enabled: true,
    is_random: false,
    created_at: "2026-10-01T00:00:00Z",
    updated_at: "2026-10-01T00:00:00Z",
  };
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render_rail(aliases: DecryptedEmailAlias[]) {
  const handlers = {
    navigate: vi.fn(),
    set_selected_item: vi.fn(),
    on_create_alias: vi.fn(),
    on_settings_click: vi.fn(),
    on_reveal_section: vi.fn(),
  };

  act(() => {
    root!.render(
      createElement(SidebarAliases, {
        is_collapsed: true,
        effective_selected: null,
        aliases,
        aliases_expanded: false,
        set_aliases_expanded: vi.fn(),
        is_loading: false,
        handle_nav_click: (callback: () => void) => callback(),
        alias_refs: { current: {} },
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

describe("SidebarAliases rail button", () => {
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

  it("starts creating an alias when there are none", () => {
    const handlers = render_rail([]);
    const button = click_rail_button();

    expect(button.getAttribute("data-rail-tip")).toBe("settings.create_alias");
    expect(handlers.on_create_alias).toHaveBeenCalledTimes(1);
    expect(handlers.on_settings_click).not.toHaveBeenCalled();
    expect(handlers.on_reveal_section).not.toHaveBeenCalled();
  });

  it("opens the only alias", () => {
    const handlers = render_rail([make_alias("a1", "dana@astermail.org")]);
    const button = click_rail_button();

    expect(button.getAttribute("data-rail-tip")).toBe("common.aliases");
    expect(handlers.set_selected_item).toHaveBeenCalledWith(
      "alias-dana@astermail.org",
    );
    expect(handlers.navigate).toHaveBeenCalledWith(
      `/alias/${encodeURIComponent("dana@astermail.org")}`,
    );
    expect(handlers.on_create_alias).not.toHaveBeenCalled();
    expect(handlers.on_reveal_section).not.toHaveBeenCalled();
  });

  it("expands the sidebar when there are several aliases", () => {
    const handlers = render_rail([
      make_alias("a1", "dana@astermail.org"),
      make_alias("a2", "work@aster.cx"),
    ]);

    click_rail_button();

    expect(handlers.on_reveal_section).toHaveBeenCalledTimes(1);
    expect(handlers.navigate).not.toHaveBeenCalled();
    expect(handlers.on_create_alias).not.toHaveBeenCalled();
  });
});
