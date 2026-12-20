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
  categories: false,
  active_filter: "all",
  has_load_error: false,
  folder_not_found: false,
  tag_not_found: false,
  locked_folder: null as { id: string; name: string } | null,
  show_inbox_footer: true as boolean | undefined,
}));

vi.mock("@/lib/i18n/context", () => {
  const stable_t = (k: string) => k;
  const i18n = { t: stable_t };

  return {
    use_i18n: () => i18n,
  };
});

vi.mock("@/components/email/inbox/inbox_email_list", () => ({
  EmailList: () => <div data-testid="email-list" />,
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
  }: {
    on_page_change?: (page: number) => void;
    on_jump_to_page?: (page: number) => void;
  }) => {
    const change_page = on_page_change ?? on_jump_to_page;

    return change_page ? (
      <button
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
  CategoryTabs: () => null,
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
        continuous: {
          active: false,
          window_batches: 0,
          status: "idle",
          request_more: noop,
          retry: noop,
        },
        categories: { enabled: hoisted.categories, restored: true },
        is_drafts_view: false,
        is_scheduled_view: false,
        is_archive_view: false,
        folder_not_found: hoisted.folder_not_found,
        tag_not_found: hoisted.tag_not_found,
        locked_folder: hoisted.locked_folder,
        refresh_current_view: noop,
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
        empty_state_visible: hoisted.empty,
        list_pending: hoisted.skeleton,
        held_rows: null,
        list_load_blocked: false,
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

const { EmailInbox } = await import("@/components/email/email_inbox");

let root: Root;
let host: HTMLDivElement;

function render_inbox(open_email_id: string | null = null): void {
  act(() => {
    root.render(
      <EmailInbox
        active_email_id={open_email_id}
        current_view="inbox"
        on_settings_click={() => {}}
        split_email_id={open_email_id}
      />,
    );
  });
}

function footers(): NodeListOf<Element> {
  return host.querySelectorAll('[data-testid="inbox-list-footer"]');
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

describe("EmailInbox list footer", () => {
  it("ends the scrolled list after the rows", () => {
    render_inbox();

    expect(footers()).toHaveLength(1);
    expect(list_panel().contains(footers()[0]!)).toBe(true);
    expect(footers()[0]!.previousElementSibling).toBe(
      host.querySelector('[data-testid="email-list"]'),
    );
  });

  it.each([
    ["an empty folder", "empty-state", false, "all"],
    ["an empty category", "category-empty-state", true, "all"],
    ["a filter with no matches", "filter-empty-state", false, "unread"],
  ])("closes %s below the empty state", (_, test_id, categories, filter) => {
    hoisted.empty = true;
    hoisted.categories = categories;
    hoisted.active_filter = filter;
    render_inbox();

    const state = host.querySelector(`[data-testid="${test_id}"]`)!;

    expect(footers()).toHaveLength(1);
    expect(list_panel().contains(footers()[0]!)).toBe(true);
    expect(
      state.compareDocumentPosition(footers()[0]!) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("respects the footer preference in empty and filled views", () => {
    hoisted.show_inbox_footer = false;
    render_inbox();
    expect(footers()).toHaveLength(0);

    hoisted.empty = true;
    render_inbox();
    expect(footers()).toHaveLength(0);
  });

  it("stays hidden while the list loads", () => {
    hoisted.skeleton = true;
    render_inbox();

    expect(footers()).toHaveLength(0);
  });

  it("stays hidden when the list fails to load", () => {
    hoisted.empty = true;
    hoisted.has_load_error = true;
    render_inbox();

    expect(footers()).toHaveLength(0);
  });

  it.each(["folder_not_found", "tag_not_found", "locked_folder"] as const)(
    "stays hidden for %s",
    (state) => {
      if (state === "locked_folder") {
        hoisted.locked_folder = { id: "f1", name: "Folder" };
      } else {
        hoisted[state] = true;
      }
      render_inbox();

      expect(footers()).toHaveLength(0);
    },
  );

  it("keeps its place when an email opens beside the list", () => {
    render_inbox();
    const footer = footers()[0];

    render_inbox("e1");
    expect(footers()[0]).toBe(footer);

    render_inbox();
    expect(footers()[0]).toBe(footer);
  });

  it("steps aside while the reading pane is open below the list", () => {
    hoisted.layout.reading_pane_position = "bottom";
    render_inbox();
    expect(footers()).toHaveLength(1);

    render_inbox("e1");
    expect(host.querySelector('[data-testid="split-viewer"]')).not.toBeNull();
    expect(footers()).toHaveLength(0);

    render_inbox();
    expect(footers()).toHaveLength(1);
  });
});
