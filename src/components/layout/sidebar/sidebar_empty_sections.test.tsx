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
import { act, createElement, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n, use_translation: () => i18n };
});

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, update_preference: () => {} }),
}));

import { SidebarAliases } from "./sidebar_aliases";
import { SidebarFolders } from "./sidebar_folders";
import { SidebarTags } from "./sidebar_tags";

let root: Root;
let container: HTMLDivElement;

const noop = () => {};

const shared = {
  is_collapsed: false,
  effective_selected: null,
  is_loading: false,
  handle_nav_click: noop,
  set_selected_item: noop,
  navigate: noop,
};

function render(section: unknown, props: Record<string, unknown>) {
  act(() =>
    root.render(
      createElement(section as ComponentType<Record<string, unknown>>, {
        ...shared,
        ...props,
      }),
    ),
  );
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const sections: [string, unknown, Record<string, unknown>][] = [
  [
    "common.no_folders_yet",
    SidebarFolders,
    {
      folders: [],
      folders_expanded: true,
      set_folders_expanded: noop,
      set_is_create_folder_open: noop,
      handle_folder_modal: noop,
      handle_folder_lock: noop,
      set_password_modal_folder: noop,
      folder_refs: { current: {} },
    },
  ],
  [
    "common.no_labels_yet",
    SidebarTags,
    {
      tags: [],
      labels_expanded: true,
      set_labels_expanded: noop,
      set_is_create_tag_open: noop,
      handle_tag_modal: noop,
      tag_refs: { current: {} },
    },
  ],
  [
    "common.no_aliases_yet",
    SidebarAliases,
    {
      aliases: [],
      aliases_expanded: true,
      set_aliases_expanded: noop,
      alias_refs: { current: {} },
      on_settings_click: noop,
    },
  ],
];

describe("empty sidebar sections", () => {
  it.each(sections)(
    "shows %s in line with the heading after its padding, chevron and gap",
    (key, section, props) => {
      render(section, props);

      const row = Array.from(container.querySelectorAll("p")).find(
        (node) => node.textContent === key,
      );

      expect(row).toBeDefined();
      expect(row!.className.split(" ")).toEqual(
        expect.arrayContaining(["ps-6.5", "min-h-8", "items-end"]),
      );
    },
  );
});
