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

import { act, createElement, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const hoisted = vi.hoisted(() => ({
  preferences: {} as Record<string, unknown>,
}));

vi.mock("@/lib/i18n/context", () => {
  const i18n = {
    t: (key: string, params?: { count?: number }) =>
      params?.count === undefined ? key : `${key}:${params.count}`,
  };

  return { use_i18n: () => i18n };
});

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: hoisted.preferences,
    update_preference: () => {},
  }),
}));

vi.mock("@/hooks/use_protected_folder", () => ({
  is_folder_unlocked: () => false,
  count_unlocked_folders: () => 0,
  lock_all_folders: () => 0,
  lock_folder_by_id: () => true,
}));

import { CountBadge } from "@/components/common/count_badge";
import { SidebarFolders } from "@/components/layout/sidebar/sidebar_folders";
import { SidebarNavSection } from "@/components/layout/sidebar/sidebar_nav_section";
import { DrawerNavContent } from "@/components/mobile/mobile_drawer_nav";

const UNREAD_KEY = "mail.tab_unread_count";
const MESSAGES_KEY = "common.n_messages_count";
const CONTACTS_KEY = "common.contact_count";

const stats = {
  inbox: 40,
  unread: 11,
  drafts: 12,
  scheduled: 13,
  snoozed: 14,
  total_items: 90,
  archived: 0,
  spam: 15,
  trash: 16,
  contacts: 17,
};

function make_folder(overrides: Partial<DecryptedFolder> = {}) {
  return {
    id: "id_receipts",
    folder_token: "receipts",
    name: "Receipts",
    is_system: false,
    is_locked: false,
    folder_type: "custom",
    is_password_protected: false,
    password_set: false,
    sort_order: 0,
    unread_count: 21,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    ...overrides,
  } as DecryptedFolder;
}

const work_tag: DecryptedTag = {
  id: "work",
  tag_token: "work",
  name: "Work",
  color: "#112233",
  sort_order: 0,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  hoisted.preferences = {};
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render_desktop(selected: string, spam_unread: number | null = null) {
  const refs = Object.fromEntries(
    [
      "inbox",
      "sent",
      "scheduled",
      "snoozed",
      "drafts",
      "starred",
      "all_mail",
      "archive",
      "spam",
      "trash",
      "contacts",
      "subscriptions",
    ].map((name) => [`${name}_ref`, createRef()]),
  );

  act(() => {
    root.render(
      createElement(SidebarNavSection, {
        is_collapsed: false,
        effective_selected: selected,
        stats,
        spam_unread,
        section_collapsed: false,
        on_toggle_section: () => {},
        handle_nav_click: (cb: () => void) => cb(),
        set_selected_item: () => {},
        navigate: () => {},
        ...refs,
      } as unknown as Parameters<typeof SidebarNavSection>[0]),
    );
  });
}

function render_desktop_folders(folders: DecryptedFolder[]) {
  act(() => {
    root.render(
      createElement(SidebarFolders, {
        is_collapsed: false,
        effective_selected: null,
        folders,
        folders_expanded: true,
        set_folders_expanded: () => {},
        is_loading: false,
        handle_nav_click: (cb: () => void) => cb(),
        set_selected_item: () => {},
        navigate: () => {},
        set_is_create_folder_open: () => {},
        handle_folder_modal: () => {},
        handle_folder_lock: () => {},
        set_password_modal_folder: () => {},
        folder_refs: { current: {} } as never,
      }),
    );
  });
}

function render_mobile({
  active_path = "/sent",
  spam_unread = null,
  folders = [make_folder()],
  nav_stats = stats,
}: {
  active_path?: string;
  spam_unread?: number | null;
  folders?: DecryptedFolder[];
  nav_stats?: typeof stats;
} = {}) {
  act(() => {
    root.render(
      <DrawerNavContent
        active_path={active_path}
        alias_unread_counts={{ hash: 22 }}
        aliases={[
          {
            id: "alias",
            full_address: "shop@example.com",
            is_random: false,
            alias_address_hash: "hash",
          },
        ]}
        aliases_loading={false}
        folder_unread_counts={{}}
        folders={folders}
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
        spam_unread={spam_unread}
        stats={nav_stats}
        tag_counts={{ work: 23 }}
        tags={[work_tag]}
        tags_loading={false}
      />,
    );
  });
}

function count_of(label: string): HTMLElement {
  const row = Array.from(
    container.querySelectorAll<HTMLElement>("button.sidebar-nav-btn"),
  ).find((button) => button.textContent?.startsWith(label));
  const count = Array.from(row?.querySelectorAll("span") ?? []).find(
    (span) =>
      !span.hasAttribute("data-sidebar-trailing") &&
      /^[0-9,]+\+?$/.test(span.textContent ?? ""),
  );

  if (!count) throw new Error(`no count for ${label}`);

  return count;
}

function look_of(count: HTMLElement) {
  return {
    strong: count.classList.contains("font-semibold"),
    medium: count.classList.contains("font-medium"),
    color: Array.from(count.classList).find((name) =>
      name.startsWith("text-txt-"),
    ),
    plain: !/\b(bg|rounded|border|px|py)-/.test(count.className),
  };
}

const COUNT_LOOK = {
  strong: false,
  medium: true,
  color: "text-txt-muted",
  plain: true,
};

function expect_name(count: HTMLElement, name: string) {
  expect(count.getAttribute("aria-label")).toBe(name);
  expect(count.getAttribute("title")).toBe(name);
  expect(count.getAttribute("role")).toBe("img");
}

const totals: Array<[string, number]> = [
  ["mail.scheduled", 13],
  ["mail.snoozed", 14],
  ["mail.drafts", 12],
  ["mail.trash", 16],
];

describe("desktop sidebar counts", () => {
  it("shows the Inbox number as unread", () => {
    render_desktop("sent");

    expect(look_of(count_of("mail.inbox"))).toEqual(COUNT_LOOK);
    expect(count_of("mail.inbox").classList).toContain("text-[12px]");
    expect_name(count_of("mail.inbox"), `${UNREAD_KEY}:11`);
  });

  it("keeps the main folder count flush with the row edge", () => {
    render_desktop("sent");

    for (const label of ["mail.inbox", "mail.scheduled", "mail.drafts"]) {
      const trailing = count_of(label).parentElement!;

      expect(trailing.hasAttribute("data-sidebar-trailing")).toBe(true);
      expect(trailing.lastElementChild).toBe(count_of(label));
    }
  });

  it("keeps unread muted in the selected row", () => {
    render_desktop("inbox");

    expect(look_of(count_of("mail.inbox"))).toEqual(COUNT_LOOK);
  });

  it.each(totals)("shows the %s number as a total", (label, count) => {
    render_desktop("sent");

    expect(look_of(count_of(label))).toEqual(COUNT_LOOK);
    expect(count_of(label).classList).toContain("text-[12px]");
    expect_name(count_of(label), `${MESSAGES_KEY}:${count}`);
  });

  it("keeps a total muted in the selected row", () => {
    render_desktop("trash");

    expect(look_of(count_of("mail.trash"))).toEqual(COUNT_LOOK);
  });

  it("shows the Spam number as unread", () => {
    render_desktop("sent", 4);

    expect(look_of(count_of("mail.spam"))).toEqual(COUNT_LOOK);
    expect_name(count_of("mail.spam"), `${UNREAD_KEY}:4`);
  });

  it("shows folder numbers as unread", () => {
    render_desktop_folders([make_folder()]);

    expect(look_of(count_of("Receipts"))).toEqual(COUNT_LOOK);
    expect(count_of("Receipts").classList).toContain("text-[12px]");
    expect_name(count_of("Receipts"), `${UNREAD_KEY}:21`);
  });

  it("shows no number on a locked folder", () => {
    render_desktop_folders([make_folder({ is_locked: true })]);

    expect(() => count_of("Receipts")).toThrow();
  });

  it("treats label and alias badges as unread by default", () => {
    act(() => {
      root.render(
        <button className="sidebar-nav-btn" type="button">
          Work
          <CountBadge count={1234} />
        </button>,
      );
    });

    expect(look_of(count_of("Work"))).toEqual(COUNT_LOOK);
    expect_name(count_of("Work"), `${UNREAD_KEY}:1234`);
  });
});

describe("mobile drawer counts", () => {
  it.each([
    ["mail.inbox", 11],
    ["Receipts", 21],
    ["shop@example.com", 22],
  ])("shows the %s number as unread", (label, count) => {
    render_mobile();

    expect(look_of(count_of(label))).toEqual(COUNT_LOOK);
    expect(count_of(label).classList).toContain("text-[13px]");
    expect_name(count_of(label), `${UNREAD_KEY}:${count}`);
  });

  it("keeps unread muted in the active row", () => {
    render_mobile({ active_path: "/" });

    expect(look_of(count_of("mail.inbox"))).toEqual(COUNT_LOOK);
  });

  it.each([...totals, ["mail.spam", 15] as [string, number]])(
    "shows the %s number as a total",
    (label, count) => {
      render_mobile();

      expect(look_of(count_of(label))).toEqual(COUNT_LOOK);
      expect(count_of(label).classList).toContain("text-[13px]");
      expect_name(count_of(label), `${MESSAGES_KEY}:${count}`);
    },
  );

  it("keeps the drawer main folder count flush with the row edge", () => {
    render_mobile();

    for (const label of ["mail.inbox", "mail.scheduled", "mail.drafts"]) {
      const trailing = count_of(label).parentElement!;

      expect(trailing.hasAttribute("data-sidebar-trailing")).toBe(true);
      expect(trailing.lastElementChild).toBe(count_of(label));
    }
  });

  it("shows the Contacts number as a total of contacts", () => {
    render_mobile();

    expect(look_of(count_of("common.contacts"))).toEqual(COUNT_LOOK);
    expect_name(count_of("common.contacts"), `${CONTACTS_KEY}:17`);
  });

  it("shows the Spam number as unread when it counts unread mail", () => {
    render_mobile({ spam_unread: 4 });

    expect(look_of(count_of("mail.spam"))).toEqual(COUNT_LOOK);
    expect_name(count_of("mail.spam"), `${UNREAD_KEY}:4`);
  });

  it("follows the label setting", () => {
    render_mobile();
    expect(look_of(count_of("Work"))).toEqual(COUNT_LOOK);
    expect_name(count_of("Work"), `${MESSAGES_KEY}:23`);

    hoisted.preferences = { sidebar_label_unread_count: true };
    act(() => root.unmount());
    root = createRoot(container);
    render_mobile();
    expect(look_of(count_of("Work"))).toEqual(COUNT_LOOK);
    expect_name(count_of("Work"), `${UNREAD_KEY}:23`);
  });

  it("names the exact number behind a shortened one", () => {
    render_mobile({ nav_stats: { ...stats, trash: 1234 } });

    expect(count_of("mail.trash").textContent).toBe("999+");
    expect_name(count_of("mail.trash"), `${MESSAGES_KEY}:1234`);
  });

  it("keeps folder guides, mute and lock controls", () => {
    hoisted.preferences = { muted_folder_tokens: ["child"] };
    render_mobile({
      folders: [
        make_folder(),
        make_folder({
          id: "id_child",
          folder_token: "child",
          name: "Child",
          parent_token: "receipts",
          is_password_protected: true,
          password_set: true,
          unread_count: 5,
        }),
      ],
    });
    const muted = container.querySelector('[data-folder-muted="true"]');
    const row = muted?.closest<HTMLElement>("div.relative");

    expect(muted?.getAttribute("aria-label")).toBe(
      "common.notifications_muted",
    );
    expect(row?.style.paddingInlineStart).toBe("16px");
    expect(row?.querySelectorAll("button button")).toHaveLength(1);
    expect(() => count_of("Child")).toThrow();
  });
});
