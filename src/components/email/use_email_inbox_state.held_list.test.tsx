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

import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act, createElement, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/components/email/use_inbox_view_state", () => ({
  use_inbox_view_state: ({ current_view }: { current_view: string }) => {
    const [list_view, set_list_view] = useState(current_view);
    const last_list = useRef(harness.email_state);

    if (list_view !== current_view) {
      set_list_view(current_view);

      return { ...view_state, email_state: last_list.current };
    }

    last_list.current = harness.email_state;

    return {
      ...view_state,
      ...harness.view_overrides,
      email_state: harness.email_state,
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

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  has_passphrase_in_memory: () => harness.has_passphrase,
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

const { note_removed_ids } = await import("@/services/removed_items");
const { use_email_inbox_state } =
  await import("@/components/email/use_email_inbox_state");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type InboxState = ReturnType<typeof use_email_inbox_state>;

interface EmailState {
  emails: InboxEmail[];
  is_loading: boolean;
  is_loading_more: boolean;
  has_initial_load: boolean;
  has_more: boolean;
  has_load_error: boolean;
  total_messages: number;
}

const noop = (): void => {};

const spies = { refresh: vi.fn(), view_change: vi.fn() };

const harness: {
  email_state: EmailState;
  state: InboxState | null;
  view_overrides: Record<string, unknown>;
  has_passphrase: boolean;
  split_email_id: string | null;
} = {
  email_state: loading_state(),
  state: null,
  view_overrides: {},
  has_passphrase: true,
  split_email_id: null,
};

const view_state = {
  active_filter: "all",
  set_active_filter: noop,
  read_filter: "all",
  t: (key: string): string => key,
  user: { id: "user-1", email: "me@example.com" },
  preferences: { conversation_grouping: true, custom_categories: [] },
  update_preference: noop,
  mail_stats: { inbox: 26, sent: 38, archived: 18926, unread: 0 },
  continuous: { active: false },
  folders_state: { folders: [] },
  tags_state: { tags: [] },
  current_page: 0,
  set_current_page: noop,
  page_size: 50,
  categories: { enabled: false, active_category: "primary", counts: {} },
  is_drafts_view: false,
  is_scheduled_view: false,
  is_snoozed_view: false,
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
  update_email: noop,
  refresh_active_list: noop,
  refresh_current_view: () => spies.refresh(),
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

function loading_state(): EmailState {
  return {
    emails: [],
    is_loading: true,
    is_loading_more: false,
    has_initial_load: false,
    has_more: false,
    has_load_error: false,
    total_messages: 0,
  };
}

function sent_email(id: string): InboxEmail {
  return {
    id,
    item_type: "sent",
    sender_name: "Me",
    sender_email: "me@example.com",
    subject: `subject ${id}`,
    preview: "",
    timestamp: "2026-09-30T10:00:00.000Z",
    is_read: true,
    is_starred: false,
    is_pinned: false,
    is_selected: false,
    has_attachment: false,
  } as unknown as InboxEmail;
}

function Probe({ current_view }: { current_view: string }): null {
  harness.state = use_email_inbox_state({
    current_view,
    split_email_id: harness.split_email_id,
    on_settings_click: noop,
    on_view_change: spies.view_change,
  });

  return null;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render(current_view: string, email_state: EmailState) {
  harness.email_state = email_state;
  if (!root) {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  }
  await act(async () => {
    root!.render(
      createElement(MemoryRouter, null, createElement(Probe, { current_view })),
    );
  });
}

function state(): InboxState {
  if (!harness.state) throw new Error("inbox state not rendered");

  return harness.state;
}

function set_online(value: boolean): void {
  Object.defineProperty(window.navigator, "onLine", {
    configurable: true,
    get: () => value,
  });
  act(() => {
    window.dispatchEvent(new Event(value ? "online" : "offline"));
  });
}

function loaded(prefix: string, count: number): EmailState {
  return {
    ...loading_state(),
    emails: Array.from({ length: count }, (_, i) =>
      sent_email(`${prefix}${i}`),
    ),
    is_loading: false,
    has_initial_load: true,
    total_messages: count,
  };
}

function failed_state(): EmailState {
  return {
    ...loading_state(),
    is_loading: false,
    has_initial_load: true,
    has_load_error: true,
  };
}

function held_ids(): string[] | null {
  const held = state().held_rows;

  return held ? held.primary_emails.map((row) => row.id) : null;
}

describe("use_email_inbox_state keeps the previous list while a view loads", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    spies.refresh.mockClear();
    spies.view_change.mockClear();
    harness.view_overrides = {};
    harness.has_passphrase = true;
    harness.split_email_id = null;
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    harness.state = null;
    set_online(true);
    vi.useRealTimers();
  });

  it("holds the previous rows until the new view resolves", async () => {
    await render("inbox", loaded("in", 3));
    expect(state().held_rows).toBeNull();
    expect(state().list_pending).toBe(false);

    await render("sent", loading_state());
    expect(state().list_pending).toBe(true);
    expect(state().held_rows?.view).toBe("inbox");
    expect(held_ids()).toEqual(["in0", "in1", "in2"]);
    expect(state().nav.visible_ids).toEqual([]);

    await act(async () => {
      vi.advanceTimersByTime(4000);
    });
    expect(held_ids()).toEqual(["in0", "in1", "in2"]);

    await render("sent", loaded("se", 2));
    expect(state().list_pending).toBe(false);
    expect(state().held_rows).toBeNull();
    expect(state().filtered_emails.map((row) => row.id)).toEqual([
      "se0",
      "se1",
    ]);
  });

  it("does not bring back a list that was behind the open message", async () => {
    harness.view_overrides = {
      preferences: {
        conversation_grouping: true,
        custom_categories: [],
        email_view_mode: "fullpage",
      },
    };
    harness.split_email_id = "in0";
    await render("inbox", loaded("in", 3));

    harness.split_email_id = null;
    await render("sent", loading_state());
    expect(state().held_rows).toBeNull();

    await render("sent", loaded("se", 2));
    expect(state().filtered_emails.map((row) => row.id)).toEqual([
      "se0",
      "se1",
    ]);

    await render("archive", loading_state());
    expect(held_ids()).toEqual(["se0", "se1"]);
  });

  it("ends rapid switching on the last view only", async () => {
    await render("inbox", loaded("in", 2));
    await render("sent", loading_state());
    await render("drafts", loading_state());
    await render("archive", loading_state());

    expect(state().held_rows?.view).toBe("inbox");
    expect(state().list_scope_key.startsWith("archive|")).toBe(true);

    await render("archive", loaded("ar", 1));
    expect(state().held_rows).toBeNull();
    expect(state().filtered_emails.map((row) => row.id)).toEqual(["ar0"]);

    await render("sent", loading_state());
    expect(state().held_rows?.view).toBe("archive");
    expect(held_ids()).toEqual(["ar0"]);
  });

  it("keeps the previous rows and flags the failure when a load fails", async () => {
    await render("inbox", loaded("in", 2));
    await render("sent", loading_state());
    await render("sent", failed_state());

    expect(state().list_pending).toBe(false);
    expect(state().list_load_blocked).toBe(true);
    expect(held_ids()).toEqual(["in0", "in1"]);

    await render("sent", loaded("se", 1));
    expect(state().list_load_blocked).toBe(false);
    expect(state().held_rows).toBeNull();
  });

  it("leaves a cold failure to the in-pane error state", async () => {
    await render("sent", failed_state());

    expect(state().held_rows).toBeNull();
    expect(state().list_load_blocked).toBe(false);
    expect(state().return_to_held_list).toBeNull();
  });

  it("goes back to the view whose rows are on screen", async () => {
    harness.view_overrides = {
      folders_state: {
        folders: [{ folder_token: "abc", is_password_protected: false }],
      },
    };
    await render("folder-abc", loaded("fo", 2));
    await render("sent", loading_state());

    act(() => {
      state().return_to_held_list?.();
    });
    expect(spies.view_change).toHaveBeenCalledTimes(1);
    expect(spies.view_change).toHaveBeenCalledWith("/folder/abc");
  });

  it("drops the previous folder if it disappears or becomes protected", async () => {
    await render("folder-abc", loaded("fo", 2));
    await render("sent", loading_state());
    expect(state().held_rows).toBeNull();
    expect(state().return_to_held_list).toBeNull();
    harness.view_overrides = {
      folders_state: {
        folders: [{ folder_token: "abc", is_password_protected: true }],
      },
    };
    await render("sent", loading_state());
    expect(state().held_rows).toBeNull();
    expect(state().return_to_held_list).toBeNull();
  });

  it("retries on reconnect for lists that do not retry by themselves", async () => {
    harness.view_overrides = { is_drafts_view: true };
    await render("inbox", loaded("in", 2));
    set_online(false);
    await render("drafts", failed_state());
    expect(spies.refresh).not.toHaveBeenCalled();

    set_online(true);
    expect(spies.refresh).toHaveBeenCalledTimes(1);
  });

  it("does not add a second retry where the list hook already retries", async () => {
    await render("inbox", loaded("in", 2));
    set_online(false);
    await render("sent", failed_state());
    set_online(true);

    expect(spies.refresh).not.toHaveBeenCalled();
  });

  it("holds the rows while categories turn off and back on", async () => {
    const categories_on = {
      categories: { enabled: true, active_category: "primary", counts: {} },
    };

    harness.view_overrides = categories_on;
    await render("inbox", loaded("ca", 3));

    harness.view_overrides = {};
    await render("inbox", loading_state());
    expect(state().list_load_blocked).toBe(false);
    expect(held_ids()).toEqual(["ca0", "ca1", "ca2"]);

    await render("inbox", loaded("al", 2));
    expect(state().held_rows).toBeNull();

    harness.view_overrides = categories_on;
    await render("inbox", loading_state());
    expect(state().list_load_blocked).toBe(false);
    expect(held_ids()).toEqual(["al0", "al1"]);

    await render("inbox", loaded("ca", 3));
    expect(state().held_rows).toBeNull();
  });

  it("holds the rows while the same list reloads from nothing", async () => {
    await render("inbox", loaded("in", 3));
    await render("inbox", loading_state());

    expect(state().list_pending).toBe(true);
    expect(held_ids()).toEqual(["in0", "in1", "in2"]);

    await render("inbox", loaded("ne", 2));
    expect(state().held_rows).toBeNull();
  });

  it("drops the rows of the same list once the keys are gone", async () => {
    await render("inbox", loaded("in", 3));
    harness.has_passphrase = false;
    await render("inbox", loading_state());

    expect(state().held_rows).toBeNull();
  });

  it("does not bring back rows that were removed", async () => {
    await render("inbox", loaded("in", 1));
    note_removed_ids(["in0"]);
    await render("inbox", loading_state());
    expect(state().held_rows).toBeNull();

    await act(async () => {
      vi.advanceTimersByTime(20_000);
    });
    expect(state().held_rows).toBeNull();
  });
});

describe("use_email_inbox_state while another page of a list loads", () => {
  const set_page = vi.fn();

  function page_of_ten(page: number): Record<string, unknown> {
    return {
      current_page: page,
      page_size: 10,
      set_current_page: set_page,
      is_page_cached: () => false,
      fetch_page: () => new Promise<void>(() => {}),
      mail_stats: { inbox: 25, sent: 0, archived: 0, unread: 0 },
    };
  }

  function first_page(): EmailState {
    return { ...loaded("p0", 10), total_messages: 25, has_more: true };
  }

  beforeEach(() => {
    set_page.mockClear();
    harness.has_passphrase = true;
    harness.split_email_id = null;
    harness.view_overrides = page_of_ten(0);
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    harness.state = null;
  });

  it("does not present the previous page's rows as the requested page", async () => {
    await render("archive", first_page());
    expect(state().page_rows_pending).toBe(false);

    harness.view_overrides = page_of_ten(2);
    await render("archive", first_page());

    expect(state().page_rows_pending).toBe(true);
    expect(state().held_rows).toBeNull();
  });

  it("keeps the page count, retry and go back when the page fails", async () => {
    await render("archive", first_page());
    harness.view_overrides = page_of_ten(2);
    await render("archive", first_page());
    await render("archive", { ...failed_state(), total_messages: 25 });

    expect(state().held_rows).toBeNull();
    expect(state().list_load_blocked).toBe(true);
    expect(state().pager_total).toBe(25);
    expect(state().total_pages).toBe(3);

    act(() => {
      state().return_to_held_list?.();
    });
    expect(set_page).toHaveBeenLastCalledWith(0);
  });
});
