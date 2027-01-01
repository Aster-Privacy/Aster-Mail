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
import type { InboxEmail } from "@/types/email";
import type { EmailInboxProps } from "@/components/email/inbox/inbox_types";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const hoisted = vi.hoisted(() => ({
  row_ids: ["e0", "e1", "e2"],
  layout: {
    view_mode: "split" as "split" | "fullpage",
    reading_pane_position: "right" as "right" | "bottom",
  },
  list_mounts: 0,
  empty: false,
  skeleton: false,
  held: false,
  held_view: "sent",
  blocked: false,
  page_rows_pending: false,
  row_clicks: 0,
  categories: false,
  active_filter: "all",
  has_load_error: false,
  folder_not_found: false,
  tag_not_found: false,
  locked_folder: null as { id: string; name: string } | null,
  show_inbox_footer: true as boolean | undefined,
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => false }));

vi.mock("@/lib/i18n/context", () => {
  const stable_t = (k: string) => k;
  const i18n = { t: stable_t };

  return {
    use_i18n: () => i18n,
  };
});

vi.mock("@/components/email/inbox/inbox_email_list", () => ({
  EmailList: (props: { current_view: string }) => (
    <button
      data-testid="email-list"
      data-view={props.current_view}
      type="button"
      onClick={() => {
        hoisted.row_clicks += 1;
      }}
    />
  ),
  LoadingState: () => <div data-testid="loading-state" />,
  EmptyState: () => <div data-testid="empty-state" />,
  FolderNotFoundState: () => null,
  TagNotFoundState: () => null,
  LockedFolderState: () => null,
}));

vi.mock("@/components/email/inbox/inbox_list_footer", () => ({
  InboxListFooter: () => <footer data-testid="inbox-list-footer" />,
}));
vi.mock("@/components/email/inbox/category_empty_state", () => ({
  CategoryEmptyState: () => <div data-testid="category-empty-state" />,
}));
vi.mock("@/components/email/inbox/inbox_bottom_pagination", () => ({
  BottomPagination: () => null,
}));
vi.mock("@/components/email/email_list_header", () => ({
  EmailListHeader: ({
    on_page_change,
    on_jump_to_page,
    display_count,
  }: {
    display_count?: number;
    on_page_change?: (page: number) => void;
    on_jump_to_page?: (page: number) => void;
  }) => {
    const change_page = on_page_change ?? on_jump_to_page;

    return change_page ? (
      <button
        data-count={display_count}
        data-testid="next-page"
        type="button"
        onClick={() => change_page(1)}
      >
        next
      </button>
    ) : null;
  },
}));
vi.mock("@/components/email/inbox/category_tabs", () => ({
  CategoryTabs: ({ active_category }: { active_category: string }) => (
    <div data-active={active_category} data-testid="category-tabs" />
  ),
}));
vi.mock("@/components/email/inbox/mail_filter_chips", () => ({
  MailFilterChips: () => null,
}));
vi.mock("@/components/email/inbox/alias_indexing_notice", () => ({
  AliasIndexingNotice: () => null,
}));
vi.mock("@/hooks/use_sender_alias_backfill", () => ({
  use_sender_alias_backfill: () => "idle",
}));
vi.mock("@/components/email/split_email_viewer", () => ({
  SplitEmailViewer: () => <div data-testid="split-viewer" />,
}));
vi.mock("@/components/scheduled/split_scheduled_viewer", () => ({
  SplitScheduledViewer: () => null,
}));
vi.mock("@/components/email/full_email_viewer", () => ({
  FullEmailViewer: () => <div data-testid="full-viewer" />,
}));
vi.mock("@/components/email/inbox/inbox_dialogs", () => ({
  InboxDialogs: () => null,
}));
vi.mock("@/components/email/inbox/inbox_confirmation_dialog", () => ({
  ConfirmModal: () => null,
}));
vi.mock("@/components/email/inbox/inbox_storage_banner", () => ({
  StorageBanner: () => null,
}));
vi.mock("@/components/email/inbox/inbox_trash_banner", () => ({
  TrashBanner: () => null,
}));
vi.mock("@/components/email/inbox/inbox_view_helpers", () => ({
  get_view_title: () => "Inbox",
  get_search_context: () => undefined,
}));

vi.mock("@/components/email/use_email_inbox_state", async () => {
  const { use_split_pane } =
    await import("@/components/email/inbox/use_split_pane");
  const { use_inbox_list_scroll } =
    await import("@/components/email/inbox/use_inbox_list_scroll");
  const noop = () => {};
  const is_page_cached = () => true;
  const t = (key: string) => key;
  const emails = hoisted.row_ids.map(
    (id) => ({ id, is_spam: false }) as unknown as InboxEmail,
  );

  return {
    use_email_inbox_state: (props: EmailInboxProps) => {
      const { view_mode, reading_pane_position } = hoisted.layout;
      const split_email_id = props.split_email_id ?? null;
      const is_split_view = !!split_email_id;
      const is_full_view_mode = view_mode === "fullpage";
      const show_full_email_viewer = is_full_view_mode && !!split_email_id;
      const is_bottom_pane = reading_pane_position === "bottom";
      const split_pane = use_split_pane({
        is_split_view,
        is_bottom_pane,
        split_pane_width: 400,
        split_pane_height: 300,
        update_preference: noop,
      });
      const list_scroll = use_inbox_list_scroll({
        show_full_email_viewer,
        split_pane,
        current_page: 0,
        page_size: 100,
        is_page_cached,
        set_is_paginating: noop,
        set_current_page: noop,
        set_active_filter: noop,
      });

      return {
        t,
        user: null,
        preferences: {
          email_view_mode: view_mode,
          reading_pane_position,
          show_email_preview: true,
          show_inbox_footer: hoisted.show_inbox_footer,
        },
        mail_stats: { trash: 0 },
        folders_state: { folders: [] },
        tags_state: { tags: [] },
        current_page: 0,
        page_size: 100,
        categories: {
          enabled: hoisted.categories,
          restored: true,
          active_category: "social",
        },
        is_drafts_view: false,
        is_scheduled_view: false,
        is_archive_view: false,
        folder_not_found: hoisted.folder_not_found,
        tag_not_found: hoisted.tag_not_found,
        locked_folder: hoisted.locked_folder,
        refresh_current_view: noop,
        continuous: { active: false },
        manual_refresh_active: false,
        handle_snooze: noop,
        handle_category_change: noop,
        email_state: {
          emails,
          is_loading_more: false,
          has_load_error: hoisted.has_load_error,
        },
        handle_edit_thread_draft: noop,
        toolbar: {},
        context_menu_actions: {},
        active_filter: hoisted.active_filter,
        custom_snooze_email: null,
        set_custom_snooze_email: noop,
        show_toolbar_custom_snooze: false,
        set_show_toolbar_custom_snooze: noop,
        filtered_emails: hoisted.empty ? [] : emails,
        pinned_emails: [],
        primary_emails: hoisted.empty ? [] : emails,
        all_primary_emails: hoisted.empty ? [] : emails,
        date_groups: {
          groups: null,
          collapsed: new Set(),
          visible: hoisted.empty ? [] : emails,
          toggle: noop,
        },
        toggle_date_group: noop,
        handle_category_drop: noop,
        empty_state_visible: hoisted.empty && !hoisted.skeleton,
        list_pending: hoisted.skeleton,
        held_scope: hoisted.held
          ? {
              view: hoisted.held_view,
              category: hoisted.categories ? "primary" : null,
              filter: "all",
              row_count: 1,
            }
          : null,
        held_rows: hoisted.held
          ? {
              view: "sent",
              pinned_emails: [],
              primary_emails: emails,
              date_groups: null,
              collapsed_date_groups: new Set(),
              row_count: emails.length,
              category: null,
              page: 0,
              filter: "all",
            }
          : null,
        list_load_blocked: hoisted.blocked,
        page_rows_pending: hoisted.page_rows_pending,
        list_scope_key: "scope",
        is_online: true,
        return_to_held_list: null,
        effective_total_for_pages: emails.length,
        header_display_count: emails.length,
        total_pages: 1,
        selection: { excluded_ids: [] },
        scope_for_view: null,
        active_category_title: undefined,
        pending_select_all_action: null,
        set_pending_select_all_action: noop,
        selection_menu: {},
        nav: {
          visible_ids: hoisted.row_ids,
          local_email_index: -1,
          message_position: { index: -1, total: 0 },
          effective_email_id: split_email_id,
          handle_email_click: noop,
        },
        is_split_view,
        is_full_view_mode,
        show_full_email_viewer,
        list_tags: [],
        viewer_folders: [],
        is_bottom_pane,
        split_pane,
        ...list_scroll,
      };
    },
  };
});

const { LoadingToastHost } = await import(
  "@/components/common/loading_toast_host"
);
const { EmailInbox } = await import("@/components/email/email_inbox");

let root: Root;
let host: HTMLDivElement;

function render_inbox(open_email_id: string | null = null): void {
  act(() => {
    root.render(
      <>
        <LoadingToastHost />
        <EmailInbox
          active_email_id={open_email_id}
          current_view="inbox"
          on_settings_click={() => {}}
          split_email_id={open_email_id}
        />
      </>,
    );
  });
}

function list_panel(): HTMLElement {
  return host.querySelector<HTMLElement>(
    "[data-list-column] > .overflow-y-auto",
  )!;
}

beforeEach(() => {
  hoisted.layout.view_mode = "split";
  hoisted.layout.reading_pane_position = "right";
  hoisted.empty = false;
  hoisted.skeleton = false;
  hoisted.held = false;
  hoisted.held_view = "sent";
  hoisted.blocked = false;
  hoisted.page_rows_pending = false;
  hoisted.row_clicks = 0;
  hoisted.categories = false;
  hoisted.active_filter = "all";
  hoisted.has_load_error = false;
  hoisted.folder_not_found = false;
  hoisted.tag_not_found = false;
  hoisted.locked_folder = null;
  hoisted.show_inbox_footer = true;
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("EmailInbox while a view loads", () => {
  function list(): HTMLElement {
    return host.querySelector<HTMLElement>('[data-testid="email-list"]')!;
  }

  it("keeps the previous rows on screen and renders no skeleton", () => {
    hoisted.skeleton = true;
    hoisted.empty = true;
    hoisted.held = true;
    render_inbox();

    expect(list().getAttribute("data-view")).toBe("sent");
    expect(host.querySelector('[data-testid="loading-state"]')).toBeNull();
    expect(host.querySelector('[data-testid="empty-state"]')).toBeNull();
    expect(list_panel().getAttribute("aria-busy")).toBe("true");
  });

  it("renders no rows from the previous page while another page loads", () => {
    hoisted.skeleton = true;
    hoisted.page_rows_pending = true;
    render_inbox();

    expect(host.querySelector('[data-testid="email-list"]')).toBeNull();
  });

  it("keeps the unread count while another page of the same list loads", () => {
    const count = () =>
      host
        .querySelector('[data-testid="next-page"]')
        ?.getAttribute("data-count");

    render_inbox();
    expect(count()).toBe("3");

    hoisted.skeleton = true;
    hoisted.empty = true;
    hoisted.held = true;
    hoisted.held_view = "inbox";
    render_inbox();
    expect(count()).toBe("3");

    hoisted.held_view = "sent";
    render_inbox();
    expect(count()).toBeNull();
  });

  it("highlights the chosen category tab while the previous rows stay", () => {
    hoisted.skeleton = true;
    hoisted.empty = true;
    hoisted.held = true;
    hoisted.categories = true;
    render_inbox();

    expect(
      host
        .querySelector('[data-testid="category-tabs"]')!
        .getAttribute("data-active"),
    ).toBe("social");
  });

  it("makes held rows inert so they cannot be activated", () => {
    hoisted.skeleton = true;
    hoisted.empty = true;
    hoisted.held = true;
    render_inbox();
    const region = host.querySelector<HTMLElement>("[data-held-list]")!;

    expect(region.hasAttribute("inert")).toBe(true);
    expect(region.contains(list())).toBe(true);

    act(() => {
      list().click();
      list().dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });
    expect(hoisted.row_clicks).toBe(0);
  });

  it("keeps the rendered rows when another view starts loading", () => {
    hoisted.held_view = "inbox";
    render_inbox();
    const rendered = list();

    hoisted.skeleton = true;
    hoisted.empty = true;
    hoisted.held = true;
    render_inbox();

    expect(list()).toBe(rendered);
    expect(host.querySelector("[data-held-list]")!.hasAttribute("inert")).toBe(
      true,
    );

    hoisted.skeleton = false;
    hoisted.empty = false;
    hoisted.held = false;
    render_inbox();

    expect(rendered.isConnected).toBe(false);
  });

  it("returns the rows to normal once the view is ready", () => {
    hoisted.skeleton = true;
    hoisted.empty = true;
    hoisted.held = true;
    render_inbox();
    const previous = list();

    hoisted.skeleton = false;
    hoisted.empty = false;
    hoisted.held = false;
    render_inbox();

    expect(host.querySelector("[data-held-list]")).toBeNull();
    expect(previous.isConnected).toBe(false);
    expect(host.querySelector("[inert]")).toBeNull();
    expect(list().getAttribute("data-view")).toBe("inbox");
    expect(list_panel().getAttribute("aria-busy")).toBe("false");

    act(() => list().click());
    expect(hoisted.row_clicks).toBe(1);
  });

  it("shows the loading pill instead of skeleton rows on a cold load", () => {
    vi.useFakeTimers();
    try {
      hoisted.skeleton = true;
      hoisted.empty = true;
      render_inbox();
      act(() => {
        vi.advanceTimersByTime(1_000);
      });

      expect(host.querySelector('[data-testid="loading-state"]')).toBeNull();
      expect(
        document
          .querySelector("[data-list-loading-indicator]")
          ?.getAttribute("data-list-loading-indicator"),
      ).toBe("loading");
    } finally {
      vi.useRealTimers();
    }
  });

  it("shows the pill and no skeleton when a later load holds rows", () => {
    vi.useFakeTimers();
    try {
      hoisted.skeleton = true;
      hoisted.empty = true;
      hoisted.held = true;
      render_inbox();
      act(() => {
        vi.advanceTimersByTime(1_000);
      });

      expect(host.querySelector('[data-testid="loading-state"]')).toBeNull();
      expect(
        document
          .querySelector("[data-list-loading-indicator]")
          ?.getAttribute("data-list-loading-indicator"),
      ).toBe("loading");
    } finally {
      vi.useRealTimers();
    }
  });

  it("drops the skeleton once rows arrive", () => {
    hoisted.skeleton = true;
    hoisted.empty = true;
    render_inbox();

    hoisted.skeleton = false;
    hoisted.empty = false;
    render_inbox();

    expect(host.querySelector('[data-testid="loading-state"]')).toBeNull();
    expect(list().getAttribute("data-view")).toBe("inbox");
  });

  it("keeps the previous rows under a failed load", () => {
    hoisted.empty = true;
    hoisted.has_load_error = true;
    hoisted.held = true;
    hoisted.blocked = true;
    render_inbox();

    expect(list().getAttribute("data-view")).toBe("sent");
    expect(host.querySelector('[data-testid="empty-state"]')).toBeNull();
    expect(
      document
        .querySelector("[data-list-loading-indicator]")
        ?.getAttribute("data-list-loading-indicator"),
    ).toBe("error");
  });
});
