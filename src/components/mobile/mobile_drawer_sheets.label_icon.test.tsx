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
import type { ReactNode } from "react";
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

vi.mock("@/components/mobile/mobile_bottom_sheet", () => ({
  MobileBottomSheet: ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/mobile/mobile_account_list", () => ({
  MobileAccountList: () => null,
}));

vi.mock("@/components/folders/folder_password_modal", () => ({
  FolderPasswordModal: () => null,
}));

vi.mock("@/components/tags/tag_icon_picker", () => ({
  TagIconPicker: () => null,
}));

vi.mock("@/components/ui/color_wheel_picker", () => ({
  ColorSwatchRow: () => null,
}));

import {
  CreateLabelSheet,
  EditTagSheet,
} from "@/components/mobile/mobile_drawer_sheets";

const label_color = "rgb(17, 34, 51)";
const noop = () => {};

const editing_tag: DecryptedTag = {
  id: "work",
  tag_token: "work",
  name: "Work",
  color: label_color,
  sort_order: 0,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

function glyph(name: keyof typeof tag_icon_map): string {
  const holder = document.createElement("div");

  holder.innerHTML = renderToStaticMarkup(createElement(tag_icon_map[name]));

  return holder.querySelector("svg")!.innerHTML;
}

const sheets: [string, (icon?: string) => ReactNode][] = [
  [
    "the new label sheet",
    (icon) => (
      <CreateLabelSheet
        is_open
        handle_create={noop}
        is_creating={false}
        label_color={label_color}
        label_icon={icon}
        label_input_ref={null}
        label_name="Work"
        on_close={noop}
        set_label_color={noop}
        set_label_icon={noop}
        set_label_name={noop}
      />
    ),
  ],
  [
    "the edit label sheet",
    (icon) => (
      <EditTagSheet
        edit_color={label_color}
        edit_icon={icon}
        edit_name="Work"
        editing_tag={editing_tag}
        handle_delete={noop}
        handle_save={noop}
        on_close={noop}
        set_edit_color={noop}
        set_edit_icon={noop}
        set_edit_name={noop}
      />
    ),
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

describe.each(sheets)("%s", (_sheet, view) => {
  it.each<[string, string | undefined, keyof typeof tag_icon_map]>([
    ["the chosen icon", "briefcase", "briefcase"],
    ["the label icon when none is chosen", undefined, "tag"],
    ["the label icon for an unknown name", "not_an_icon", "tag"],
  ])("previews %s", (_title, icon, expected) => {
    act(() => root.render(view(icon)));

    const icons = Array.from(document.body.querySelectorAll("svg")).filter(
      (item) => item.style.color === label_color,
    );
    const dots = Array.from(
      document.body.querySelectorAll<HTMLElement>("span"),
    ).filter((item) => item.style.backgroundColor === label_color);

    expect(icons.map((item) => item.innerHTML)).toEqual([glyph(expected)]);
    expect(dots).toHaveLength(0);
  });
});
