//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedEmailAlias } from "@/services/api/aliases";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});

vi.mock("@/components/layout/sidebar/alias_context_menu", () => ({
  AliasContextMenu: ({
    alias,
    on_manage,
  }: {
    alias: { id: string };
    on_manage: () => void;
  }) => (
    <button data-manage={alias.id} type="button" onClick={on_manage}>
      manage
    </button>
  ),
}));

import { SidebarAliases } from "./sidebar_aliases";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("SidebarAliases manage action", () => {
  it("passes the chosen alias along", () => {
    const on_manage_alias = vi.fn();
    const props = {
      is_collapsed: false,
      effective_selected: null,
      aliases: ["a1", "domain-a2"].map(
        (id) =>
          ({
            id,
            full_address: `${id}@astermail.org`,
            is_enabled: true,
          }) as DecryptedEmailAlias,
      ),
      aliases_expanded: true,
      set_aliases_expanded: vi.fn(),
      is_loading: false,
      handle_nav_click: (callback: () => void) => callback(),
      set_selected_item: vi.fn(),
      navigate: vi.fn(),
      on_settings_click: vi.fn(),
      on_create_alias: vi.fn(),
      on_manage_alias,
      alias_refs: { current: {} },
    };

    act(() => root.render(<SidebarAliases {...props} />));
    act(() => {
      container
        .querySelector<HTMLButtonElement>('[data-manage="domain-a2"]')!
        .click();
    });

    expect(on_manage_alias).toHaveBeenCalledTimes(1);
    expect(on_manage_alias).toHaveBeenCalledWith("domain-a2");
  });
});
