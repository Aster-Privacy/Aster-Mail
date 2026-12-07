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
import type { UseContextMenuActionsParams } from "@/components/email/inbox/inbox_context_menu_types";

import { describe, it, expect, beforeEach, vi } from "vitest";

const api_mock = vi.hoisted(() => ({
  mark_thread_read: vi.fn(),
}));

const writer_mock = vi.hoisted(() => ({
  update_item_metadata: vi.fn(),
}));

vi.mock("@/services/api/mail", () => ({
  mark_thread_read: api_mock.mark_thread_read,
}));

vi.mock("@/services/crypto/mail_metadata", () => writer_mock);

vi.mock("@/services/crypto/mail_metadata_writer", () => writer_mock);

vi.mock("@/services/category_index", () => ({
  get_thread_entry_ids: () => [],
  mark_thread_read_entries: vi.fn(),
  thread_has_unread_entries: () => false,
  set_ids_read: vi.fn(),
  remove_ids: vi.fn(),
  remove_thread_entries: () => [],
  reindex_ids: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_starred: vi.fn(),
  adjust_stats_trash: vi.fn(),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

import { build_core_context_menu_actions } from "@/components/email/inbox/inbox_context_menu_actions_core";

const conversation_row = {
  id: "latest",
  is_read: false,
  item_type: "received",
  thread_token: "thread-9",
  thread_message_count: 3,
} as unknown as InboxEmail;

function build(conversation_grouping: boolean) {
  return build_core_context_menu_actions({
    t: (key: string) => key,
    current_view: "inbox",
    get_emails: () => [conversation_row],
    update_email: vi.fn(),
    remove_email: vi.fn(),
    remove_emails: vi.fn(),
    restore_emails: vi.fn(),
    preferences: { conversation_grouping },
    is_drafts_view: false,
    is_scheduled_view: false,
    schedule_delete_drafts: vi.fn(),
    cancel_scheduled: vi.fn(),
  } as unknown as UseContextMenuActionsParams);
}

describe("context menu mark as read on a conversation row", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    writer_mock.update_item_metadata.mockResolvedValue({ success: true });
    api_mock.mark_thread_read.mockResolvedValue({ data: {} });
  });

  it("marks every message of the conversation read", async () => {
    await build(true).handle_toggle_read(conversation_row);

    expect(api_mock.mark_thread_read).toHaveBeenCalledWith("thread-9");
  });

  it("changes only the clicked message when grouping is off", async () => {
    await build(false).handle_toggle_read(conversation_row);

    expect(api_mock.mark_thread_read).not.toHaveBeenCalled();
  });
});
