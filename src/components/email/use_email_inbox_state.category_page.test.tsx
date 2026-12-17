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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, useMemo, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

const { view_state, list_panel_ref, noop } = vi.hoisted(() => ({
  view_state: { current: null as unknown },
  list_panel_ref: { current: null as HTMLDivElement | null },
  noop: () => {},
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/components/email/use_inbox_view_state", () => ({
  use_inbox_view_state: () => view_state.current,
}));

vi.mock("@/services/category_index", () => ({
  is_fully_built: () => false,
  is_index_capped: () => false,
  is_index_reconciled: () => false,
  is_index_settled: () => true,
  is_serving_previous_build: () => false,
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
}));

vi.mock("@/components/email/inbox/use_category_drop", () => ({
  use_category_drop: () => noop,
}));

vi.mock("@/components/email/inbox/use_inbox_selection", () => ({
  use_inbox_selection: () => ({
    handle_toggle_select: noop,
    handle_toggle_select_all: noop,
    handle_clear_selection: noop,
    select_all_mode: false,
    excluded_ids: [] as string[],
    get_excluded_message_ids: () => [] as string[],
  }),
}));

vi.mock("@/components/email/inbox/use_inbox_selection_menu", () => ({
  use_inbox_selection_menu: () => null,
}));

vi.mock("@/components/email/inbox/use_inbox_bulk_actions", () => ({
  use_inbox_bulk_actions: () => ({}),
}));

vi.mock("@/components/email/inbox/use_split_email_view", () => ({
  use_split_email_view: () => ({}),
}));

vi.mock("@/components/email/inbox/use_split_pane", () => ({
  use_split_pane: () => ({ list_panel_ref }),
}));

import { use_email_inbox_state } from "@/components/email/use_email_inbox_state";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const make_email = (id: string): InboxEmail =>
  ({
    id,
    sender_email: `${id}@example.com`,
    item_type: "received",
    is_read: true,
    is_pinned: false,
    is_selected: false,
    is_archived: false,
    is_spam: false,
    is_trashed: false,
  }) as InboxEmail;

const STABLE_VIEW_STATE = {
  t: (key: string) => key,
  user: null,
  preferences: { conversation_grouping: true, custom_categories: [] },
  update_preference: noop,
  mail_stats: { inbox: 500, unread: 0 },
  folders_state: { folders: [] },
  tags_state: { tags: [] },
  page_size: 50,
  continuous: {
    active: false,
    window_batches: 0,
    status: "idle",
    request_more: noop,
    retry: noop,
  },
  is_drafts_view: false,
  is_scheduled_view: false,
  is_snoozed_view: false,
  spam_retention_days: null,
  trash_retention_days: null,
  family_policy: null,
  is_folder_view: false,
  folder_view_token: null,
  folders_loading_for_view: false,
  folder_not_found: false,
  is_tag_view: false,
  tag_view_token: null,
  tag_not_found: false,
  locked_folder: null,
  active_filter: "all",
  set_active_filter: noop,
  read_filter: "all",
  fetch_page: () => Promise.resolve(),
  is_page_cached: () => true,
  update_email: noop,
  refresh_active_list: noop,
  refresh_current_view: noop,
  update_draft: noop,
  scheduled_state: { emails: [] },
  update_scheduled: noop,
  manual_refresh_active: false,
  handle_snooze: () => Promise.resolve(true),
  handle_unsnooze: () => Promise.resolve(),
  handle_category_change: noop,
  handle_edit_thread_draft: noop,
  folders_lookup: new Map(),
  tags_lookup: new Map(),
  toolbar: {},
  context_menu_actions: {},
};

const controls = {
  set_category: (_category: string) => {},
  page: 0,
};
let inbox: ReturnType<typeof use_email_inbox_state> | null = null;

function Inbox({ current_view }: { current_view: string }) {
  const [current_page, set_current_page] = useState(0);
  const [active_category, set_active_category] = useState("primary");
  const page_category_ref = useRef(active_category);
  const email_state = useMemo(
    () => ({
      emails: Array.from({ length: 50 }, (_, index) =>
        make_email(`${active_category}-${current_page}-${index}`),
      ),
      is_loading: false,
      is_loading_more: false,
      total_messages: 500,
      has_more: true,
      has_initial_load: true,
      has_load_error: false,
    }),
    [active_category, current_page],
  );

  controls.set_category = set_active_category;
  controls.page = current_page;
  view_state.current = {
    ...STABLE_VIEW_STATE,
    current_page,
    set_current_page,
    page_category_ref,
    categories: {
      enabled: true,
      restored: true,
      active_category,
      set_active_category,
      counts: {
        primary: { total: 500, unread: 0 },
        social: { total: 500, unread: 0 },
      },
    },
    email_state,
  };
  inbox = use_email_inbox_state({
    current_view,
    on_settings_click: noop,
  } as unknown as Parameters<typeof use_email_inbox_state>[0]);

  return (
    <div
      ref={(node) => {
        list_panel_ref.current = node;
      }}
      data-testid="list"
      onScroll={inbox.handle_list_scroll}
    />
  );
}

describe("use_email_inbox_state category pages", () => {
  let container: HTMLDivElement;
  let root: Root;

  const list = () =>
    container.querySelector('[data-testid="list"]') as HTMLDivElement;

  const user_scroll = (top: number) =>
    act(() => {
      list().scrollTop = top;
      list().dispatchEvent(new Event("scroll", { bubbles: true }));
    });

  beforeEach(() => {
    inbox = null;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(
        <MemoryRouter>
          <Inbox current_view="inbox" />
        </MemoryRouter>,
      );
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("returns to the page and scroll offset a category was left on", () => {
    act(() => inbox!.handle_page_change(1));
    expect(controls.page).toBe(1);
    user_scroll(1200);

    act(() => controls.set_category("social"));
    expect(controls.page).toBe(0);
    expect(list().scrollTop).toBe(0);

    act(() => controls.set_category("primary"));
    expect(controls.page).toBe(1);
    expect(list().scrollTop).toBe(1200);
  });

  it("opens a category it has not shown yet on the first page", () => {
    act(() => inbox!.handle_page_change(2));
    act(() => controls.set_category("social"));

    expect(controls.page).toBe(0);
  });
});
