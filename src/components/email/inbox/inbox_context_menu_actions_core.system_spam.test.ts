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

const metadata_mock = vi.hoisted(() => ({
  bulk_update_metadata_by_ids: vi.fn(),
  update_item_metadata: vi.fn(),
}));

vi.mock("@/services/api/mail", () => ({
  trash_thread: vi.fn(),
  permanent_delete_mail_item: vi.fn(),
  batched_bulk_permanent_delete: vi.fn(),
  report_spam_sender: vi.fn(async () => ({})),
  remove_spam_sender: vi.fn(async () => ({})),
  mark_thread_read: vi.fn(),
}));

vi.mock("@/services/crypto/mail_metadata", () => metadata_mock);

vi.mock("@/services/api/archive", () => ({
  batch_archive: vi.fn(),
  batch_unarchive: vi.fn(),
}));

vi.mock("@/services/trash_state", () => ({
  set_thread_trashed: vi.fn(),
  sync_thread_spam: vi.fn(async () => {}),
}));

vi.mock("@/services/category_index", () => ({
  remove_ids: vi.fn(),
  remove_thread_entries: vi.fn(() => []),
  reindex_ids: vi.fn(),
  set_ids_read: vi.fn(),
  thread_has_unread_entries: vi.fn(() => false),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_inbox: vi.fn(),
  adjust_stats_sent: vi.fn(),
  adjust_stats_archived: vi.fn(),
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

const service_mail = {
  id: "s1",
  item_type: "received",
  sender_email: "no-reply@astermail.org",
  system_origin: true,
  is_external: false,
} as unknown as InboxEmail;

const spoofed_mail = {
  id: "x1",
  item_type: "received",
  sender_email: "no-reply@astermail.org",
  system_origin: false,
  is_external: true,
} as unknown as InboxEmail;

function build() {
  const remove_email = vi.fn();
  const actions = build_core_context_menu_actions({
    t: (key: string) => key,
    current_view: "inbox",
    get_emails: () => [service_mail, spoofed_mail],
    update_email: vi.fn(),
    remove_email,
    remove_emails: vi.fn(),
    restore_emails: vi.fn(),
    preferences: {
      confirm_before_delete: false,
      confirm_before_spam: false,
      confirm_before_archive: false,
      conversation_grouping: true,
    },
    is_drafts_view: false,
    is_scheduled_view: false,
    schedule_delete_drafts: vi.fn(),
    cancel_scheduled: vi.fn(),
  } as unknown as UseContextMenuActionsParams);

  return { actions, remove_email };
}

describe("context menu spam action and service mail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    metadata_mock.bulk_update_metadata_by_ids.mockResolvedValue({
      success: true,
      failed_ids: [],
    });
  });

  it("ignores a spam request for service mail", async () => {
    const { actions, remove_email } = build();

    await actions.handle_spam(service_mail);

    expect(metadata_mock.bulk_update_metadata_by_ids).not.toHaveBeenCalled();
    expect(remove_email).not.toHaveBeenCalled();
  });

  it("leaves service mail alone when a look-alike from the same address is reported", async () => {
    const { actions, remove_email } = build();

    await actions.handle_spam(spoofed_mail);

    expect(metadata_mock.bulk_update_metadata_by_ids).toHaveBeenCalledWith(
      ["x1"],
      { is_spam: true, is_trashed: false },
    );
    expect(remove_email.mock.calls.map((c) => c[0])).toEqual(["x1"]);
  });
});
