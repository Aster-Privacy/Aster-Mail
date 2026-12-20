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
  trash_thread: vi.fn(async (_token: string, _trashed: boolean) => ({
    data: {},
  })),
}));

const metadata_mock = vi.hoisted(() => ({
  bulk_update_metadata_by_ids: vi.fn(
    async (ids: string[], _flags: Record<string, boolean>) => ({
      success: true,
      updated_count: ids.length,
      failed_ids: [] as string[],
    }),
  ),
  update_item_metadata: vi.fn(),
}));

const archive_mock = vi.hoisted(() => ({
  batch_archive: vi.fn(async (_data: { ids: string[]; tier?: string }) => ({
    data: { success: true },
  })),
  batch_unarchive: vi.fn(async (_data: { ids: string[] }) => ({
    data: { success: true },
  })),
}));

const index_mock = vi.hoisted(() => ({
  remove_ids: vi.fn(),
  remove_thread_entries: vi.fn((_token: string) => [] as string[]),
  reindex_ids: vi.fn(),
  set_ids_read: vi.fn(),
}));

const thread_mock = vi.hoisted(() => ({
  get_thread_messages: vi.fn(async (_token: string) => ({
    data: { messages: [] as Array<Record<string, unknown>> },
    error: null,
  })),
}));

const toast_mock = vi.hoisted(() => ({
  on_undo: null as null | (() => Promise<void>),
}));

vi.mock("@/services/api/mail", () => ({
  trash_thread: api_mock.trash_thread,
  permanent_delete_mail_item: vi.fn(),
  batched_bulk_permanent_delete: vi.fn(),
  batched_bulk_add_folder: vi.fn(async () => ({ failed_ids: [] })),
  batched_bulk_remove_folder: vi.fn(async () => ({ failed_ids: [] })),
  report_spam_sender: vi.fn(),
  remove_spam_sender: vi.fn(),
  get_thread_messages: thread_mock.get_thread_messages,
}));

vi.mock("@/services/crypto/mail_metadata", () => metadata_mock);

vi.mock("@/services/api/archive", () => archive_mock);

vi.mock("@/services/category_index", () => index_mock);

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_starred: vi.fn(),
  adjust_stats_trash: vi.fn(),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/use_stat_helpers", () => ({
  compute_trash_deltas: vi.fn(() => ({})),
  compute_removal_deltas: vi.fn(() => ({})),
  compute_archive_deltas: vi.fn(() => ({})),
  apply_stat_deltas: vi.fn(),
  revert_stat_deltas: vi.fn(),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: (opts: { on_undo?: () => Promise<void> }) => {
    toast_mock.on_undo = opts.on_undo ?? null;
  },
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

import { build_core_context_menu_actions } from "@/components/email/inbox/inbox_context_menu_actions_core";
import {
  clear_flag_intents,
  is_removal_intended,
} from "@/services/read_intent";

const message = {
  id: "m1",
  is_read: true,
  item_type: "received",
  thread_token: "thread-1",
  thread_message_count: 3,
} as unknown as InboxEmail;

function build(conversation_grouping: boolean, current_view = "inbox") {
  return build_core_context_menu_actions({
    t: (key: string) => key,
    current_view,
    get_emails: () => [message],
    update_email: vi.fn(),
    remove_email: vi.fn(),
    remove_emails: vi.fn(),
    restore_emails: vi.fn(),
    preferences: {
      confirm_before_delete: false,
      confirm_before_spam: false,
      confirm_before_archive: false,
      conversation_grouping,
    },
    is_drafts_view: false,
    is_scheduled_view: false,
    schedule_delete_drafts: vi.fn(),
    cancel_scheduled: vi.fn(),
  } as unknown as UseContextMenuActionsParams);
}

describe("context menu delete follows conversation grouping", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    toast_mock.on_undo = null;
  });

  it("trashes and restores only the clicked message when grouping is off", async () => {
    await build(false).perform_delete(message);
    expect(toast_mock.on_undo).not.toBeNull();
    await toast_mock.on_undo!();

    expect(api_mock.trash_thread).not.toHaveBeenCalled();
    expect(index_mock.remove_thread_entries).not.toHaveBeenCalled();
    expect(metadata_mock.bulk_update_metadata_by_ids.mock.calls).toEqual([
      [["m1"], { is_trashed: true }],
      [["m1"], { is_trashed: false }],
    ]);
  });

  it("still trashes and restores the whole thread when grouping is on", async () => {
    await build(true).perform_delete(message);
    expect(toast_mock.on_undo).not.toBeNull();
    await toast_mock.on_undo!();

    expect(api_mock.trash_thread.mock.calls).toEqual([
      ["thread-1", true],
      ["thread-1", false],
    ]);
    expect(metadata_mock.bulk_update_metadata_by_ids.mock.calls).toEqual([
      [["m1"], { is_trashed: true }],
      [["m1"], { is_trashed: false }],
    ]);
  });
});

describe("context menu archive follows conversation grouping", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    toast_mock.on_undo = null;
    index_mock.remove_thread_entries.mockImplementation((_token: string) => [
      "m1",
      "m2",
      "m3",
    ]);
  });

  it("drops and restores only the clicked message's index entry when grouping is off", async () => {
    await build(false).handle_archive(message);
    expect(toast_mock.on_undo).not.toBeNull();
    await toast_mock.on_undo!();

    expect(archive_mock.batch_archive).toHaveBeenCalledWith({
      ids: ["m1"],
      tier: "hot",
    });
    expect(index_mock.remove_thread_entries).not.toHaveBeenCalled();
    expect(index_mock.remove_ids).toHaveBeenCalledWith(["m1"]);
    expect(index_mock.reindex_ids).toHaveBeenCalledWith(["m1"]);
  });

  it("still drops and restores the thread's index entries when grouping is on", async () => {
    await build(true).handle_archive(message);
    expect(toast_mock.on_undo).not.toBeNull();
    await toast_mock.on_undo!();

    expect(index_mock.remove_thread_entries).toHaveBeenCalledWith("thread-1");
    expect(index_mock.reindex_ids).toHaveBeenCalledWith(["m1", "m2", "m3"]);
  });
});

describe("context menu archive covers the whole conversation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    toast_mock.on_undo = null;
    index_mock.remove_thread_entries.mockImplementation(
      (_token: string) => [] as string[],
    );
  });

  it("archives and restores the older inbox messages a collapsed row does not list", async () => {
    thread_mock.get_thread_messages.mockResolvedValueOnce({
      data: {
        messages: [
          { id: "m0", item_type: "received", metadata: { is_archived: false } },
          { id: "m1", item_type: "received", metadata: { is_archived: false } },
          { id: "m2", item_type: "sent", metadata: { is_archived: false } },
        ],
      },
      error: null,
    });

    await build(true).handle_archive(message);
    expect(toast_mock.on_undo).not.toBeNull();
    await toast_mock.on_undo!();

    expect(thread_mock.get_thread_messages).toHaveBeenCalledWith("thread-1");
    expect(archive_mock.batch_archive).toHaveBeenCalledWith({
      ids: ["m1", "m0"],
      tier: "hot",
    });
    expect(archive_mock.batch_unarchive).toHaveBeenCalledWith({
      ids: ["m1", "m0"],
    });
  });

  it("keeps the row hidden while the conversation is looked up", async () => {
    clear_flag_intents(["m1"], { is_archived: true });
    let hidden_during_lookup: boolean | null = null;

    thread_mock.get_thread_messages.mockImplementationOnce(async () => {
      hidden_during_lookup = is_removal_intended("m1");

      return { data: { messages: [] }, error: null };
    });

    await build(true).handle_archive(message);

    expect(hidden_during_lookup).toBe(true);
  });

  it("archives and restores the conversation's indexed inbox messages", async () => {
    index_mock.remove_thread_entries.mockImplementation((_token: string) => [
      "m1",
      "m2",
      "m3",
    ]);

    await build(true).handle_archive(message);
    await toast_mock.on_undo!();

    expect(thread_mock.get_thread_messages).not.toHaveBeenCalled();
    expect(archive_mock.batch_archive).toHaveBeenCalledWith({
      ids: ["m1", "m2", "m3"],
      tier: "hot",
    });
    expect(archive_mock.batch_unarchive).toHaveBeenCalledWith({
      ids: ["m1", "m2", "m3"],
    });
  });

  it("does not pull inbox messages into a folder view's archive", async () => {
    await build(true, "folder-work").handle_archive(message);

    expect(thread_mock.get_thread_messages).not.toHaveBeenCalled();
    expect(archive_mock.batch_archive).toHaveBeenCalledWith({
      ids: ["m1"],
      tier: "hot",
    });
  });

  it("does not look the thread up when grouping is off", async () => {
    await build(false).handle_archive(message);

    expect(thread_mock.get_thread_messages).not.toHaveBeenCalled();
    expect(archive_mock.batch_archive).toHaveBeenCalledWith({
      ids: ["m1"],
      tier: "hot",
    });
  });
});
