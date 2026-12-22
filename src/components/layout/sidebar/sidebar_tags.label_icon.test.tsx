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

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { tag_icon_map } from "@aster/ui";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n, use_translation: () => i18n };
});

import { SidebarTags } from "./sidebar_tags";

import { set_expanded_tags } from "@/services/expanded_tags_store";

const label_color = "rgb(17, 34, 51)";

function tag(
  token: string,
  icon?: string,
  parent_token?: string,
): DecryptedTag {
  return {
    id: `id_${token}`,
    tag_token: token,
    name: token,
    color: label_color,
    icon,
    sort_order: 0,
    parent_token,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

function glyph(name: keyof typeof tag_icon_map): string {
  const holder = document.createElement("div");

  holder.innerHTML = renderToStaticMarkup(createElement(tag_icon_map[name]));

  return holder.querySelector("svg")!.innerHTML;
}

let root: Root;
let container: HTMLDivElement;

function render_tags(
  tags: DecryptedTag[],
  is_collapsed = false,
  tag_unread_counts?: Record<string, number>,
) {
  act(() => {
    root.render(
      createElement(SidebarTags, {
        account_id: "acct_icons",
        is_collapsed,
        effective_selected: null,
        tags,
        labels_expanded: false,
        set_labels_expanded: () => {},
        is_loading: false,
        handle_nav_click: (cb: () => void) => cb(),
        set_selected_item: () => {},
        navigate: () => {},
        set_is_create_tag_open: () => {},
        handle_tag_modal: () => {},
        tag_refs: { current: {} },
        tag_unread_counts,
      }),
    );
  });
}

function label_icons(): SVGElement[] {
  return Array.from(container.querySelectorAll("svg")).filter(
    (icon) => icon.style.color === label_color,
  );
}

function label_dots(): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(".rounded-full"),
  ).filter((dot) => dot.style.backgroundColor === label_color);
}

const cases: [string, string | undefined, keyof typeof tag_icon_map][] = [
  ["the chosen icon", "briefcase", "briefcase"],
  ["the label icon when none is chosen", undefined, "tag"],
  ["the label icon for an unknown name", "not_an_icon", "tag"],
  ["the label icon for a built-in property name", "constructor", "tag"],
];

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe.each(cases)("SidebarTags draws %s", (_title, icon, expected) => {
  it.each([
    ["expanded", false, 4],
    ["collapsed", true, 5],
  ])("in the %s sidebar", (_state, is_collapsed, size) => {
    for (const counts of [undefined, { work: 3 }]) {
      render_tags([tag("work", icon)], is_collapsed, counts);

      const icons = label_icons();

      expect(icons).toHaveLength(1);
      expect(icons[0].innerHTML).toBe(glyph(expected));
      expect(icons[0].classList.contains(`w-${size}`)).toBe(true);
      expect(icons[0].classList.contains(`h-${size}`)).toBe(true);
      expect(label_dots()).toHaveLength(0);
    }
  });

  it("on a label with sublabels", () => {
    set_expanded_tags("acct_icons", new Set(["work"]));
    render_tags([tag("work", icon), tag("sub", "home", "work")]);

    const icons = label_icons();

    expect(icons.map((item) => item.innerHTML)).toEqual([
      glyph(expected),
      glyph("home"),
    ]);
    expect(icons[0].classList.contains("w-4")).toBe(true);
    expect(label_dots()).toHaveLength(0);
  });
});
