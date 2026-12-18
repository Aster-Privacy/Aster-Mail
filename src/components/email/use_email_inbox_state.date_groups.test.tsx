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
import type { Dispatch, SetStateAction } from "react";
import type { InboxEmail, InboxFilterType } from "@/types/email";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, createElement, useMemo, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/components/email/use_inbox_view_state", () => ({
  use_inbox_view_state: () => {
    const [active_filter, set_active_filter] = useState<InboxFilterType>("all");

    return {
      ...view_state,
      email_state: harness.email_state,
      active_filter,
      set_active_filter,
      read_filter:
        active_filter === "unread" || active_filter === "read"
          ? active_filter
          : "all",
    };
  },
}));

vi.mock("@/services/category_index", () => ({
  is_fully_built: () => true,
  is_index_reconciled: () => true,
  is_index_settled: () => true,
  is_serving_previous_build: () => false,
  is_index_capped: () => false,
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  get_alias_hash_by_address: () => null,
}));

vi.mock("@/components/email/inbox/use_category_drop", () => ({
  use_category_drop: () => () => {},
}));

vi.mock("@/components/email/inbox/use_inbox_bulk_actions", () => ({
  use_inbox_bulk_actions: () => ({}),
}));

vi.mock("@/components/email/inbox/use_inbox_selection_menu", () => ({
  use_inbox_selection_menu: () => null,
}));

const { use_email_inbox_state } =
  await import("@/components/email/use_email_inbox_state");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type InboxState = ReturnType<typeof use_email_inbox_state>;

const noop = (): void => {};
const t = (key: string): string => key;

interface EmailState {
  emails: InboxEmail[];
  is_loading: boolean;
  is_loading_more: boolean;
  has_initial_load: boolean;
  has_more: boolean;
  has_load_error: boolean;
  total_messages: number;
}

const harness: {
  initial_emails: InboxEmail[];
  email_state: EmailState | null;
  set_emails: Dispatch<SetStateAction<InboxEmail[]>> | null;
  state: InboxState | null;
  server_total: number | null;
  has_more: boolean;
  view: string;
} = {
  view: "inbox",
  initial_emails: [],
  email_state: null,
  set_emails: null,
  state: null,
  server_total: null,
  has_more: false,
};

const on_navigate_to = vi.fn<(id: string) => void>();
const on_email_list_change = vi.fn<(ids: string[]) => void>();

function update_email(id: string, updates: Partial<InboxEmail>): void {
  harness.set_emails?.((prev) =>
    prev.map((e) => (e.id === id ? { ...e, ...updates } : e)),
  );
}

const view_state = {
  t,
  user: { id: "user-1", email: "me@example.com" },
  preferences: {
    email_view_mode: "split",
    reading_pane_position: "right",
    split_pane_width: 480,
    split_pane_height: 320,
    conversation_grouping: false,
    custom_categories: [],
    show_date_headers: true,
  } as Record<string, unknown>,
  update_preference: noop,
  mail_stats: { inbox: 0, unread: 0 },
  folders_state: { folders: [] },
  tags_state: { tags: [] },
  current_page: 0,
  set_current_page: noop,
  page_size: 50,
  continuous: {
    active: false,
    window_batches: 0,
    status: "idle",
    request_more: noop,
    retry: noop,
  },
  categories: { enabled: false, active_category: "primary", counts: {} },
  is_drafts_view: false,
  is_scheduled_view: false,
  is_snoozed_view: false,
  is_archive_view: false,
  is_folder_view: false,
  folder_view_token: null,
  folders_loading_for_view: false,
  folder_not_found: false,
  is_tag_view: false,
  tag_view_token: null,
  tag_not_found: false,
  locked_folder: null,
  page_category_ref: { current: "primary" },
  fetch_page: () => Promise.resolve(),
  is_page_cached: () => true,
  update_email,
  refresh_active_list: noop,
  refresh_current_view: noop,
  update_draft: noop,
  scheduled_state: { emails: [] },
  update_scheduled: noop,
  manual_refresh_active: false,
  handle_snooze: () => Promise.resolve(),
  handle_unsnooze: () => Promise.resolve(),
  handle_category_change: noop,
  handle_edit_thread_draft: noop,
  folders_lookup: new Map(),
  tags_lookup: new Map(),
  toolbar: {},
  context_menu_actions: {},
};

function email(id: string, is_read = false): InboxEmail {
  return {
    id,
    item_type: "received",
    sender_name: "Sender",
    sender_email: "sender@example.com",
    subject: `subject ${id}`,
    preview: "",
    timestamp: "10:00",
    raw_timestamp: id.startsWith("old")
      ? "2020-01-01T10:00:00.000Z"
      : new Date().toISOString(),
    is_read,
    is_starred: false,
    is_pinned: false,
    is_selected: false,
    has_attachment: false,
  } as unknown as InboxEmail;
}

function from(sender: string, row: InboxEmail): InboxEmail {
  return { ...row, sender_name: sender, sender_sort_text: sender };
}

function Probe({ open_id }: { open_id: string | null }): null {
  const [emails, set_emails] = useState(harness.initial_emails);

  harness.set_emails = set_emails;
  harness.email_state = useMemo(
    () => ({
      emails,
      is_loading: false,
      is_loading_more: false,
      has_initial_load: true,
      has_more: harness.has_more,
      has_load_error: false,
      total_messages: harness.server_total ?? emails.length,
    }),
    [emails],
  );
  harness.state = use_email_inbox_state({
    current_view: harness.view,
    on_settings_click: noop,
    active_email_id: open_id,
    split_email_id: open_id,
    on_navigate_to,
    on_email_list_change,
  });

  return null;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function view(open_id: string | null): React.ReactElement {
  return createElement(MemoryRouter, null, createElement(Probe, { open_id }));
}

function state(): InboxState {
  if (!harness.state) throw new Error("inbox state not rendered");

  return harness.state;
}

async function mount(
  emails: InboxEmail[],
  filter: InboxFilterType,
): Promise<void> {
  harness.initial_emails = emails;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(view(null));
  });
  await act(async () => {
    state().handle_filter_change(filter);
  });
}

async function open_email(
  id: string,
  updates?: Partial<InboxEmail>,
): Promise<void> {
  await act(async () => {
    if (updates) update_email(id, updates);
    root!.render(view(id));
  });
}

function selected_ids(): string[] {
  return (harness.email_state?.emails ?? [])
    .filter((e) => e.is_selected)
    .map((e) => e.id);
}

describe("use_email_inbox_state date groups", () => {
  beforeEach(() => {
    on_navigate_to.mockClear();
    on_email_list_change.mockClear();
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    harness.state = null;
    harness.email_state = null;
    harness.set_emails = null;
    view_state.preferences.show_date_headers = true;
    delete view_state.preferences.inbox_sort_field;
    harness.view = "inbox";
    view_state.is_snoozed_view = false;
    view_state.is_scheduled_view = false;
  });

  it("shows no headers when the setting was never saved", async () => {
    delete view_state.preferences.show_date_headers;
    await mount([email("new1"), email("old1"), email("old2")], "all");

    expect(state().date_groups.groups).toBeNull();
    expect(state().primary_emails.map((e) => e.id)).toEqual([
      "new1",
      "old1",
      "old2",
    ]);
  });

  it("shows no headers when the setting is off", async () => {
    view_state.preferences.show_date_headers = false;
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups).toBeNull();
  });

  it("shows headers when the setting is on", async () => {
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups?.map((g) => g.key)).toEqual([
      "today",
      "older",
    ]);
  });

  it("puts each sender under a header when sorting by sender", async () => {
    view_state.preferences.inbox_sort_field = "sender";
    await mount(
      [
        from("Ana", email("new1")),
        from("ana", email("old1")),
        from("Bruno", email("old2")),
      ],
      "all",
    );

    expect(
      state().date_groups.groups?.map((g) => [
        g.key,
        g.label,
        g.items.map((e) => e.id),
      ]),
    ).toEqual([
      ["sender:ana", "Ana", ["new1", "old1"]],
      ["sender:bruno", "Bruno", ["old2"]],
    ]);
  });

  it("collapses one sender and keeps the others", async () => {
    view_state.preferences.inbox_sort_field = "sender";
    await mount(
      [from("Ana", email("new1")), from("Bruno", email("old1"))],
      "all",
    );
    await act(async () => {
      state().toggle_date_group("sender:ana");
    });

    expect(state().primary_emails.map((e) => e.id)).toEqual(["old1"]);
  });

  it("shows no sender headers in Sent", async () => {
    view_state.preferences.inbox_sort_field = "sender";
    harness.view = "sent";
    await mount([from("Me", email("new1")), from("Me", email("old1"))], "all");

    expect(state().date_groups.groups).toBeNull();
  });

  it("shows no headers when sorting by subject", async () => {
    view_state.preferences.inbox_sort_field = "subject";
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups).toBeNull();
  });

  it("shows no sender headers when the setting is off", async () => {
    view_state.preferences.inbox_sort_field = "sender";
    view_state.preferences.show_date_headers = false;
    await mount([from("Ana", email("new1"))], "all");

    expect(state().date_groups.groups).toBeNull();
  });

  it("keeps date headers when sorting by date", async () => {
    view_state.preferences.inbox_sort_field = "date";
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups?.map((g) => g.key)).toEqual([
      "today",
      "older",
    ]);
  });

  it("keeps date headers where sorting by sender is not offered", async () => {
    view_state.preferences.inbox_sort_field = "sender";
    harness.view = "tag-t1";
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups?.map((g) => g.key)).toEqual([
      "today",
      "older",
    ]);
  });

  it("shows no headers in snoozed mail", async () => {
    view_state.is_snoozed_view = true;
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups).toBeNull();
  });

  it("shows no headers in scheduled mail", async () => {
    view_state.is_scheduled_view = true;
    await mount([email("new1"), email("old1")], "all");

    expect(state().date_groups.groups).toBeNull();
  });

  it("deselects the rows a collapsed group hides", async () => {
    await mount([email("new1"), email("old1"), email("old2")], "all");

    await act(async () => {
      state().selection.handle_toggle_select("old1", { range: false });
      state().selection.handle_toggle_select("new1", { range: false });
    });
    expect(selected_ids().sort()).toEqual(["new1", "old1"]);

    await act(async () => {
      state().toggle_date_group("older");
    });
    expect(selected_ids()).toEqual(["new1"]);
    expect(state().primary_emails.map((e) => e.id)).toEqual(["new1"]);
  });

  it("keeps the open email navigable after its group collapses", async () => {
    await mount([email("new1"), email("old1"), email("old2")], "all");
    await open_email("old1");

    await act(async () => {
      state().toggle_date_group("older");
    });

    expect(state().date_groups.collapsed.has("older")).toBe(true);
    expect(on_email_list_change.mock.calls.at(-1)?.[0]).toEqual([
      "new1",
      "old1",
    ]);
  });

  it("leaves collapsed rows out of keyboard navigation", async () => {
    await mount([email("new1"), email("old1"), email("old2")], "all");

    await act(async () => {
      state().toggle_date_group("older");
    });

    expect(on_email_list_change.mock.calls.at(-1)?.[0]).toEqual(["new1"]);
  });

  it("opens a collapsed group when the reader moves into it", async () => {
    await mount([email("new1"), email("old1"), email("old2")], "all");
    await open_email("new1");
    await act(async () => {
      state().toggle_date_group("older");
    });
    expect(state().date_groups.collapsed.has("older")).toBe(true);

    await open_email("old1");
    expect(state().date_groups.collapsed.has("older")).toBe(false);
  });
});
