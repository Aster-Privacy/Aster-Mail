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
import type { DecryptedTag } from "@/hooks/use_tags";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { tag_icon_map } from "@aster/ui";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

import { DrawerNavContent } from "@/components/mobile/mobile_drawer_nav";

const label_color = "rgb(17, 34, 51)";
const folder_color = "rgb(68, 85, 102)";

const folder = {
  id: "receipts",
  folder_token: "receipts",
  name: "Receipts",
  color: folder_color,
  is_locked: false,
  is_password_protected: false,
  sort_order: 0,
} as unknown as DecryptedFolder;

const size_classes = (icon: Element): string[] =>
  Array.from(icon.classList)
    .filter((name) => /^(h|w|size)-/.test(name))
    .sort();

const stats = {
  inbox: 0,
  scheduled: 0,
  snoozed: 0,
  total_items: 0,
  archived: 0,
  spam: 0,
  contacts: 0,
  unread: 0,
  drafts: 0,
  trash: 0,
};

function glyph(name: keyof typeof tag_icon_map): string {
  const holder = document.createElement("div");

  holder.innerHTML = renderToStaticMarkup(createElement(tag_icon_map[name]));

  return holder.querySelector("svg")!.innerHTML;
}

describe("mobile drawer label icons", () => {
  let container: HTMLDivElement;
  let root: Root;

  const label_row = (icon?: string): HTMLElement => {
    const tag: DecryptedTag = {
      id: "work",
      tag_token: "work",
      name: "Work",
      color: label_color,
      icon,
      sort_order: 0,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-01T00:00:00Z",
    };

    act(() => {
      root.render(
        <DrawerNavContent
          active_path="/"
          aliases={[]}
          aliases_loading={false}
          folder_unread_counts={{}}
          folders={[folder]}
          folders_loading={false}
          handle_nav={() => {}}
          indicator_style={{ y: 0, height: 0, opacity: 0 }}
          nav_container_ref={null}
          on_open_create_alias={() => {}}
          on_open_create_folder={() => {}}
          on_open_create_label={() => {}}
          on_open_edit_folder={() => {}}
          on_open_edit_tag={() => {}}
          on_password_modal={() => {}}
          on_toggle_lock={() => {}}
          spam_unread={null}
          stats={stats}
          tag_counts={{ work: 3 }}
          tags={[tag]}
          tags_loading={false}
        />,
      );
    });

    return container.querySelector<HTMLElement>(
      '[data-testid="mobile-tag-row-work"]',
    )!;
  };

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it.each<[string, string | undefined, keyof typeof tag_icon_map]>([
    ["the chosen icon", "briefcase", "briefcase"],
    ["the label icon when none is chosen", undefined, "tag"],
    ["the label icon for an unknown name", "not_an_icon", "tag"],
    ["the label icon for a built-in property name", "constructor", "tag"],
  ])("draws %s", (_title, icon, expected) => {
    const row = label_row(icon);
    const icons = Array.from(row.querySelectorAll("svg")).filter(
      (item) => item.style.color === label_color,
    );

    expect(icons).toHaveLength(1);
    expect(icons[0].innerHTML).toBe(glyph(expected));
    expect(
      Array.from(row.querySelectorAll<HTMLElement>("*")).filter(
        (item) => item.style.backgroundColor === label_color,
      ),
    ).toHaveLength(0);
  });

  it.each<[string, string | undefined]>([
    ["a chosen icon", "briefcase"],
    ["no chosen icon", undefined],
    ["an unknown icon", "not_an_icon"],
  ])("matches the folder icon size with %s", (_title, icon) => {
    const row = label_row(icon);
    const label_icon = Array.from(row.querySelectorAll("svg")).find(
      (item) => item.style.color === label_color,
    );
    const folder_icon = Array.from(container.querySelectorAll("svg")).find(
      (item) => item.style.color === folder_color,
    );

    expect(size_classes(folder_icon!)).toEqual(["h-5", "w-5"]);
    expect(size_classes(label_icon!)).toEqual(size_classes(folder_icon!));
  });
});
