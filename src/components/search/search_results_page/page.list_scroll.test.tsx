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

import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const hook = vi.hoisted(() => ({
  value: null as Record<string, unknown> | null,
}));

function Pass({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

vi.mock("react-router-dom", () => ({
  useLocation: () => ({ pathname: "/search" }),
}));

vi.mock("@aster/ui", () => ({
  IslandIconButton: Pass,
  Tooltip: Pass,
}));

vi.mock("./use_search_results_page", () => ({
  use_search_results_page: () => hook.value,
}));

vi.mock("@/components/inbox/inbox_header", () => ({
  InboxHeader: () => null,
}));

vi.mock("@/components/email/inbox_email_list_item", () => ({
  InboxEmailListItem: (props: { className?: string }) => (
    <div className={props.className} data-testid="result-row" />
  ),
}));

vi.mock("@/components/common/page_loading_notice", () => ({
  PageLoadingNotice: () => <div data-testid="loading-rows" />,
}));

vi.mock("@/components/email/email_context_menu", () => ({
  EmailContextMenuContent: () => null,
}));

vi.mock("@/components/ui/context_menu", () => ({
  ContextMenu: Pass,
  ContextMenuTrigger: Pass,
}));

vi.mock("@/components/ui/dropdown_menu", () => ({
  DropdownMenu: Pass,
  DropdownMenuContent: Pass,
  DropdownMenuItem: Pass,
  DropdownMenuSeparator: Pass,
  DropdownMenuTrigger: Pass,
}));

vi.mock("@/components/ui/select", () => ({
  Select: Pass,
  SelectContent: Pass,
  SelectItem: Pass,
  SelectTrigger: Pass,
  SelectValue: Pass,
}));

vi.mock("@/components/search/search_indexing_notice", () => ({
  SearchEmptyState: () => null,
  SearchIndexingRow: () => null,
  SearchIndexingState: () => null,
  use_search_index_status: () => ({ is_active: false }),
}));

vi.mock("@/components/email/split_email_viewer", () => ({
  SplitEmailViewer: () => null,
}));
vi.mock("@/components/email/full_email_viewer", () => ({
  FullEmailViewer: () => null,
}));
vi.mock("@/components/ui/spinner", () => ({ Spinner: () => null }));
vi.mock("@/components/search/search_result_item", () => ({
  HighlightedText: () => null,
}));
vi.mock("@/components/search/search_chip_row", () => ({
  SearchChipRow: () => null,
}));
vi.mock("@/components/search/correction_notice", () => ({
  CorrectionNotice: () => null,
}));
vi.mock("@/components/search/advanced_filter_modal", () => ({
  AdvancedFilterModal: () => null,
}));
vi.mock("@/hooks/use_search", () => ({
  compute_highlight_ranges: () => [],
  apply_highlights: () => [],
}));
vi.mock("@/components/email/inbox/use_open_reply_compose", () => ({
  use_open_reply_compose: () => () => {},
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "reader@example.org" } }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    state: {
      tags: [
        { tag_token: "tag-1", name: "Receipts", color: "#f00" },
        { tag_token: "tag-2", name: "Travel", color: "#0f0" },
      ],
    },
  }),
}));
vi.mock("@/hooks/use_folders", () => ({
  use_folders: () => ({
    state: {
      folders: [{ folder_token: "folder-1", name: "Bills", color: "#00f" }],
    },
  }),
}));
vi.mock("@/hooks/use_folders/tree", () => ({
  order_folders_as_tree: (folders: unknown[]) =>
    folders.map((folder) => ({ folder, depth: 0 })),
}));
vi.mock("@/hooks/tag_tree", () => ({
  order_tags_as_tree: (tags: unknown[]) =>
    tags.map((tag) => ({ tag, depth: 0 })),
}));
vi.mock("@/services/api/snooze", () => ({ snooze_email: vi.fn() }));
vi.mock("@/services/api/mail", () => ({
  bulk_add_folder: vi.fn(),
  bulk_remove_folder: vi.fn(),
}));
vi.mock("@/services/api/tags", () => ({
  bulk_add_tag: vi.fn(),
  bulk_remove_tag: vi.fn(),
}));
vi.mock("@/hooks/email_actions/move_out_of_bin", () => ({
  bin_source_of: () => null,
  move_out_of_bin: vi.fn(),
}));
vi.mock("@/hooks/email_action_types", () => ({ emit_mail_changed: vi.fn() }));
vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));
vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_mail_items_removed: vi.fn(),
}));
vi.mock("@/components/email/inbox/category_move", () => ({
  can_move_to_category: () => false,
  move_items_to_category: vi.fn(),
}));
vi.mock("@/utils/open_email_window", () => ({
  open_email_in_new_window: () => true,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/utils/search_query", () => ({
  search_view_for_path: () => "all",
  set_search_scope: (query: string) => query,
}));
vi.mock("@/utils/contact_mail_search", () => ({
  build_sender_mail_query: () => "",
}));
vi.mock("@/utils/search_operators", () => ({
  clear_filter_operators: (query: string) => query,
}));

const { SearchResultsPage } = await import("./page");

const list_panel_ref: { current: HTMLDivElement | null } = { current: null };

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function row(id: string) {
  return {
    id,
    subject: `Newsletter ${id}`,
    sender_name: "News",
    sender_email: "news@example.com",
    preview: "",
    timestamp: "Jan 1",
    is_read: true,
    is_starred: false,
    is_selected: true,
    item_type: "received",
    tags: [],
    folders: [],
  };
}

function hook_value(show_full_email_viewer: boolean) {
  const results = [row("a"), row("b")];

  return {
    t: (key: string) => key,
    preferences: {},
    search_page_size: 25,
    state: {
      results,
      is_loading_more: false,
      is_searching: false,
      query: "invoice",
      results_query: "invoice",
    },
    dismiss_correction: vi.fn(),
    email_actions: {},
    is_slow: false,
    content_search_enabled: false,
    filters: { sort_by: "relevant" },
    set_filters: vi.fn(),
    advanced_open: false,
    set_advanced_open: vi.fn(),
    selected_ids: new Set(["a", "b"]),
    set_selected_ids: vi.fn(),
    search_page: 0,
    set_search_page: vi.fn(),
    perform_search: vi.fn(),
    apply_flag_patch: vi.fn(),
    search_terms: [],
    filtered_results: results,
    paged_results: results,
    total_search_pages: 1,
    handle_toggle_select: vi.fn(),
    handle_email_click: vi.fn(),
    fetch_as_minimal_emails: vi.fn(),
    handle_select_all_visible: vi.fn(),
    handle_bulk_archive: vi.fn(),
    handle_bulk_delete: vi.fn(),
    handle_bulk_mark_read: vi.fn(),
    handle_bulk_mark_unread: vi.fn(),
    handle_bulk_toggle_star: vi.fn(),
    handle_bulk_spam: vi.fn(),
    handle_bulk_tag_toggle: vi.fn(),
    handle_bulk_folder_toggle: vi.fn(),
    get_tag_status_for_selection: () => "none",
    get_folder_status_for_selection: () => "none",
    handle_select_by_filter: vi.fn(),
    active_filter_count: 0,
    is_loading: false,
    is_dragging: false,
    pane_width: 400,
    list_panel_ref,
    detail_panel_ref: { current: null },
    handle_drag_start: vi.fn(),
    is_fullpage_mode: show_full_email_viewer,
    selection_all_selected: true,
    selection_some_selected: false,
    search_nav_index: -1,
    search_can_go_prev: false,
    search_can_go_next: false,
    handle_search_navigate_prev: vi.fn(),
    handle_search_navigate_next: vi.fn(),
    handle_search_auto_advance: vi.fn(),
    show_full_email_viewer,
  };
}

let root: Root;
let container: HTMLDivElement;

function render_page({
  query = "invoice",
  open_id,
  is_full = false,
}: {
  query?: string;
  open_id?: string;
  is_full?: boolean;
} = {}) {
  hook.value = hook_value(is_full && !!open_id);
  act(() => {
    root.render(
      <SearchResultsPage
        on_close={() => {}}
        on_result_click={() => {}}
        query={query}
        split_email_id={open_id}
      />,
    );
  });
}

function list(): HTMLElement {
  return container
    .querySelector("[data-testid='result-row']")!
    .closest<HTMLElement>(".overflow-y-auto")!;
}

function scroll_to(top: number) {
  const element = list();

  act(() => {
    element.scrollTop = top;
    element.dispatchEvent(new Event("scroll"));
  });
}

beforeEach(() => {
  list_panel_ref.current = null;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("search list position", () => {
  it("stays put when a result opens beside the list and closes", () => {
    render_page();
    scroll_to(400);

    render_page({ open_id: "a" });
    expect(list()).toBe(list_panel_ref.current);
    expect(list().scrollTop).toBe(400);

    scroll_to(520);
    render_page();
    expect(list().scrollTop).toBe(520);
  });

  it("comes back to the same place after a full page message", () => {
    render_page();
    scroll_to(400);

    render_page({ open_id: "a", is_full: true });
    expect(container.querySelector("[data-testid='result-row']")).toBeNull();

    render_page();
    expect(list().scrollTop).toBe(400);
  });

  it("starts at the top for a new search", () => {
    render_page();
    scroll_to(400);

    render_page({ query: "receipt" });
    expect(list().scrollTop).toBe(0);

    render_page({ query: "receipt", open_id: "a" });
    expect(list().scrollTop).toBe(0);
  });
});
