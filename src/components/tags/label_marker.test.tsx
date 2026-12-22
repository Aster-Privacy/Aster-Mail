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
import type { ComponentProps, ReactNode } from "react";

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { tag_icon_map } from "@aster/ui";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({ tags: [] as unknown[] }));

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});

vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    state: { tags: mocks.tags, is_loading: false },
    fetch_tags: vi.fn(),
    create_new_tag: vi.fn(),
    update_existing_tag: vi.fn(),
    delete_existing_tag: vi.fn(),
  }),
}));

vi.mock("@/hooks/use_folders", async (import_original) => ({
  ...(await import_original<object>()),
  use_folders: () => ({
    state: { folders: [], is_loading: false },
    fetch_folders: vi.fn(),
    create_new_folder: vi.fn(),
  }),
}));

vi.mock("@/provider", async (import_original) => ({
  ...(await import_original<object>()),
  use_should_reduce_motion: () => true,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, update_preference: vi.fn() }),
}));

vi.mock("@/components/inbox/header/header_toolbar", () => ({
  HeaderToolbar: () => null,
  MobileOverflowMenu: () => null,
  ToolbarModals: () => null,
  use_batch_actions: () => ({}),
}));

vi.mock("@/components/inbox/header/header_filters", () => ({
  FilterDropdown: () => null,
}));

vi.mock("@/components/inbox/header/sort_menu_items", () => ({
  SortDropdown: () => null,
}));

vi.mock("@/components/inbox/header/header_pagination", () => ({
  HeaderPagination: () => null,
}));

vi.mock("@/components/inbox/header/select_all_control", () => ({
  SelectAllControl: () => null,
}));

vi.mock("@/components/tags/tag_icon_picker", () => ({
  TagIconPicker: () => null,
}));

vi.mock("@/components/ui/dropdown_menu", () => {
  const pass = ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  );
  const item = ({
    children,
    onClick,
  }: {
    children?: ReactNode;
    onClick?: () => void;
  }) => (
    <button data-menu-item="" type="button" onClick={onClick}>
      {children}
    </button>
  );

  return {
    DropdownMenu: pass,
    DropdownMenuTrigger: pass,
    DropdownMenuContent: pass,
    DropdownMenuItem: item,
    DropdownMenuLabel: pass,
    DropdownMenuSeparator: () => null,
    DropdownMenuSub: pass,
    DropdownMenuSubTrigger: pass,
    DropdownMenuSubContent: pass,
  };
});

vi.mock("@/components/ui/context_menu", () => {
  const pass = ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  );

  return {
    ContextMenu: pass,
    ContextMenuTrigger: pass,
    ContextMenuContent: pass,
    ContextMenuItem: pass,
    ContextMenuLabel: pass,
    ContextMenuSeparator: () => null,
    ContextMenuSub: pass,
    ContextMenuSubTrigger: pass,
    ContextMenuSubContent: pass,
  };
});

import { EmailContextMenuContent } from "@/components/email/email_context_menu";
import { InboxHeader } from "@/components/inbox/inbox_header";
import { ActionTargetDropdown } from "@/components/mail_rules/dropdowns/action_target_dropdown";
import { CreateTagModal } from "@/components/tags/create_tag_modal";
import { TagManagementModal } from "@/components/tags/tag_management_modal";
import { TagPicker } from "@/components/tags/tag_picker";

const label_color = "rgb(17, 34, 51)";
const noop = () => {};

function make_label(icon?: string) {
  return {
    id: "id_work",
    tag_token: "work",
    name: "Work",
    color: label_color,
    icon,
    sort_order: 0,
    depth: 0,
    status: "none" as const,
    is_assigned: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  };
}

function glyph(name: keyof typeof tag_icon_map): string {
  const holder = document.createElement("div");

  holder.innerHTML = renderToStaticMarkup(createElement(tag_icon_map[name]));

  return holder.querySelector("svg")!.innerHTML;
}

function inbox_header() {
  return (
    <MemoryRouter>
      <InboxHeader
        some_selected
        on_settings_click={noop}
        on_tag_toggle={noop}
        selected_count={1}
        tags={mocks.tags as never}
        view_title="Inbox"
      />
    </MemoryRouter>
  );
}

type Place = [string, number, () => ReactNode];

const places: Place[] = [
  [
    "the message context menu",
    1,
    () => {
      const props = {
        email: {
          id: "a",
          sender_name: "Sender",
          sender_email: "a@example.com",
          subject: "Subject",
          is_read: true,
          folders: [],
          tags: [],
        },
        current_view: "inbox",
        folders: [],
        tags: mocks.tags,
        on_tag_toggle: noop,
      };

      return (
        <EmailContextMenuContent
          {...(props as unknown as ComponentProps<
            typeof EmailContextMenuContent
          >)}
        />
      );
    },
  ],
  ["the overflow menu above the list", 1, inbox_header],
  [
    "the toolbar and overflow menus above the list",
    2,
    () => {
      window.localStorage.setItem("astermail:advanced_toolbar", "1");

      return inbox_header();
    },
  ],
  [
    "the parent list for a new label",
    1,
    () => <CreateTagModal is_open on_close={noop} />,
  ],
  [
    "the chosen parent of a new label",
    2,
    () => (
      <CreateTagModal is_open initial_parent_token="work" on_close={noop} />
    ),
  ],
  [
    "the parent list for moving a label",
    1,
    () => (
      <TagManagementModal
        is_open
        action="move"
        on_close={noop}
        tag_color="#3b82f6"
        tag_id="id_other"
        tag_name="Other"
      />
    ),
  ],
  [
    "the label picker",
    1,
    () => (
      <TagPicker
        is_open
        assigned_tag_tokens={[]}
        on_close={noop}
        on_toggle_tag={noop}
      />
    ),
  ],
  [
    "the label list of a mail rule",
    1,
    () => {
      const props = {
        action_type: "apply_labels",
        value: [],
        on_commit: noop,
        trigger: <button type="button">labels</button>,
        open: true,
        on_open_change: noop,
      };

      return (
        <ActionTargetDropdown
          {...(props as unknown as ComponentProps<typeof ActionTargetDropdown>)}
        />
      );
    },
  ],
];

const cases: [string, string | undefined, keyof typeof tag_icon_map][] = [
  ["the chosen icon", "briefcase", "briefcase"],
  ["the label icon when none is chosen", undefined, "tag"],
  ["the label icon for an unknown name", "not_an_icon", "tag"],
];

let root: Root;
let container: HTMLDivElement;

function label_icons(): SVGElement[] {
  return Array.from(document.body.querySelectorAll("svg")).filter(
    (icon) => icon.parentElement?.style.color === label_color,
  );
}

function label_dots(): HTMLElement[] {
  return Array.from(
    document.body.querySelectorAll<HTMLElement>("span, div"),
  ).filter(
    (dot) =>
      dot.style.backgroundColor === label_color ||
      dot.classList.contains("bg-current"),
  );
}

beforeEach(() => {
  window.localStorage.clear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  mocks.tags = [];
});

describe.each(places)("%s", (_place, count, view) => {
  it.each(cases)("draws %s", (_title, icon, expected) => {
    mocks.tags = [make_label(icon)];
    act(() => root.render(view()));

    const icons = label_icons();

    expect(icons.map((item) => item.innerHTML)).toEqual(
      Array.from({ length: count }, () => glyph(expected)),
    );
    expect(icons.every((item) => item.classList.contains("size-4"))).toBe(true);
    expect(label_dots()).toHaveLength(0);
  });
});
