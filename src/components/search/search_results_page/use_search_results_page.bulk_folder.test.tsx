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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  source: "spam" as "spam" | "trash",
  move_out_of_bin: vi.fn(),
  show_toast: vi.fn(),
}));

const stable = vi.hoisted(() => {
  const nothing = () => {};

  return {
    t: (key: string) => key,
    preferences: {
      inbox_page_size: 25,
      low_network_mode: false,
      conversation_grouping: false,
      search_encrypted_content: false,
    },
    format_email_list: () => "Jan 1",
    nothing,
    search: {
      state: {
        results: [
          {
            id: "s1",
            subject: "Order shipped",
            sender_name: "Shop",
            sender_email: "shop@example.com",
            preview: "",
            timestamp: "2026-01-01T00:00:00.000Z",
            is_read: true,
            is_starred: false,
            item_type: "received",
            folders: [],
          },
        ],
        is_searching: false,
        index_building: false,
        has_more: false,
        is_loading_more: false,
      },
      search: nothing,
      dismiss_correction: nothing,
      load_more: nothing,
      set_query: nothing,
      clear_results: nothing,
      apply_flag_patch: nothing,
      remove_results: nothing,
      apply_membership_patch: nothing,
    },
    tags: { state: { tags: [] } },
    folders: { state: { folders: [{ folder_token: "f1", name: "Bills" }] } },
    membership_actions: {
      handle_toolbar_toggle_folder: async () => {},
      handle_toolbar_toggle_tag: async () => {},
    },
    email_actions: {},
  };
});

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: stable.t }) }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: stable.preferences,
    update_preference: stable.nothing,
  }),
}));
vi.mock("@/hooks/use_date_format", () => ({
  use_date_format: () => ({ format_email_list: stable.format_email_list }),
}));
vi.mock("@/hooks/use_search", () => ({
  use_search: () => stable.search,
  extract_query_terms: () => [],
}));
vi.mock("@/hooks/use_tags", () => ({ use_tags: () => stable.tags }));
vi.mock("@/hooks/use_folders", () => ({ use_folders: () => stable.folders }));
vi.mock("@/hooks/use_email_actions", () => ({
  use_email_actions: () => stable.email_actions,
}));
vi.mock("@/hooks/mail_events", () => ({ emit_mail_items_removed: vi.fn() }));
vi.mock("@/hooks/email_action_types", () => ({ emit_mail_changed: vi.fn() }));
vi.mock("@/hooks/use_mail_stats", () => ({ invalidate_mail_stats: vi.fn() }));
vi.mock("@/hooks/email_actions/move_out_of_bin", () => ({
  bin_source_of: () => mocks.source,
  move_out_of_bin: mocks.move_out_of_bin,
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.show_toast,
}));
vi.mock("@/components/email/hooks/use_auto_advance", () => ({
  use_auto_advance: () => stable.nothing,
}));
vi.mock("@/components/email/inbox/use_split_pane", () => ({
  use_split_pane: () => ({}),
}));
vi.mock("@/components/email/inbox/use_folder_tag_actions", () => ({
  use_folder_tag_actions: () => stable.membership_actions,
}));
vi.mock("./use_search_delete", () => ({
  use_search_delete: () => ({
    delete_emails: stable.nothing,
    search_delete_dialog: null,
  }),
}));
vi.mock("./thread_grouping", () => ({
  group_search_results: (rows: unknown[]) => rows,
  expand_thread_ids: (_rows: unknown[], ids: string[]) => ids,
}));
vi.mock("@/services/fetch_minimal_emails", () => ({
  fetch_minimal_emails: vi.fn(),
}));
vi.mock("@/services/locked_folders", () => ({
  filter_locked_folder_emails: (rows: unknown[]) => rows,
}));
vi.mock("@/services/user_opened_mail", () => ({
  on_user_opened_mail: vi.fn(),
}));

const { use_search_results_page } = await import("./use_search_results_page");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let current: ReturnType<typeof use_search_results_page>;
let root: Root | null = null;

function Harness() {
  current = use_search_results_page({
    query: "order",
    on_close: stable.nothing,
    on_result_click: stable.nothing,
  });

  return null;
}

async function file_selection(
  source: "spam" | "trash",
  filing_failed = false,
): Promise<void> {
  mocks.source = source;
  mocks.move_out_of_bin.mockImplementation(
    async ({ emails }: { emails: unknown[] }) => ({
      moved: emails,
      failed: [],
      filing_failed,
      destination_folder_token: "f1",
      undo: stable.nothing,
    }),
  );

  await act(async () => {
    current.handle_toggle_select("s1");
  });
  await act(async () => {
    await current.handle_bulk_folder_toggle("f1");
  });
}

beforeEach(async () => {
  vi.clearAllMocks();
  root = createRoot(document.createElement("div"));
  await act(async () => {
    root!.render(<Harness />);
  });
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  root = null;
});

describe("filing selected search results into a folder", () => {
  it("says what is reported to Aster for spam results", async () => {
    await file_selection("spam");

    expect(mocks.move_out_of_bin).toHaveBeenCalledTimes(1);
    expect(mocks.show_toast).toHaveBeenCalledWith(
      "mail.not_spam_reports_domains",
      "info",
    );
  });

  it("says what is reported to Aster when filing spam results fails", async () => {
    await file_selection("spam", true);

    expect(mocks.show_toast).toHaveBeenCalledWith(
      "common.failed_to_update - mail.not_spam_reports_domains",
      "error",
    );
  });

  it("shows no notice for trashed results", async () => {
    await file_selection("trash");

    expect(mocks.move_out_of_bin).toHaveBeenCalledTimes(1);
    expect(mocks.show_toast).not.toHaveBeenCalled();
  });
});
