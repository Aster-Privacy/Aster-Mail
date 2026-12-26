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

import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, beforeEach, vi } from "vitest";

import { use_single_actions_flags } from "./use_single_actions_flags";
import { use_single_actions_folders } from "./use_single_actions_folders";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({
  reindex_ids: vi.fn(),
  note_flag_intents: vi.fn(),
  clear_flag_intents: vi.fn(),
  toasts: [] as { message?: string; on_undo?: () => Promise<unknown> }[],
  archive_ok: true,
  metadata_error: undefined as string | undefined,
}));

vi.mock("@/services/category_index", () => ({
  reindex_ids: (...a: unknown[]) => mocks.reindex_ids(...a),
}));

vi.mock("@/services/read_intent", () => ({
  begin_read_change: () => 0,
  clear_flag_intents: (...a: unknown[]) => mocks.clear_flag_intents(...a),
  clear_read_intent: () => {},
  is_read_ticket_current: () => true,
  note_flag_intents: (...a: unknown[]) => mocks.note_flag_intents(...a),
}));

vi.mock("../mail_events", () => ({
  emit_mail_item_updated: () => {},
}));

vi.mock("../email_action_types", () => ({
  emit_mail_soft_refresh: () => {},
  emit_mail_changed: () => {},
  emit_mail_action: () => {},
  try_enqueue_offline_action: async () => ({ queued: false }),
}));

vi.mock("@/services/trash_state", () => ({
  set_thread_trashed: async () => ({ data: {} }),
  restore_item_from_trash: async () => ({ data: {} }),
  sync_thread_spam: async () => {},
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  bulk_update_metadata_by_ids: async () => ({ success: true }),
}));

vi.mock("@/services/api/archive", () => ({
  batch_archive: async () => ({ data: { success: mocks.archive_ok } }),
  batch_unarchive: async () => ({ data: { success: true } }),
}));

vi.mock("@/services/api/mail", () => ({
  add_mail_item_folder: async () => ({ data: {} }),
  remove_mail_item_folder: async () => ({ data: {} }),
  move_mail_item: async () => ({ data: {} }),
  permanent_delete_mail_item: async () => ({ data: {} }),
  report_spam_sender: async () => ({ data: {} }),
  remove_spam_sender: async () => ({ data: {} }),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: (toast: { on_undo?: () => Promise<unknown> }) =>
    mocks.toasts.push(toast),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_starred: () => {},
  adjust_stats_unread: () => {},
  adjust_stats_spam: () => {},
  adjust_stats_trash: () => {},
  invalidate_mail_stats: () => {},
}));

vi.mock("@/hooks/use_stat_helpers", () => ({
  compute_trash_deltas: () => ({}),
  compute_archive_deltas: () => ({}),
  compute_unarchive_deltas: () => ({}),
  compute_untrash_deltas: () => ({}),
  apply_stat_deltas: () => {},
  revert_stat_deltas: () => {},
}));

vi.mock("@/hooks/unread_read_delta", () => ({
  conversation_has_unread_sibling: () => false,
  read_clears_conversation: () => false,
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: () => {},
  note_conversation_read_intent: () => [],
}));

vi.mock("@/hooks/email_list_cache", () => ({
  remove_email_from_view_cache: () => {},
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  expand_email_ids: (ids: string[]) => ids,
  trashes_whole_thread: () => false,
}));

vi.mock("@/hooks/use_folders/cache", () => ({
  get_cached_folders: () => [],
}));

const email = {
  id: "m1",
  is_archived: false,
  is_trashed: false,
  is_spam: false,
  folders: [{ folder_token: "inbox-token", name: "Inbox", color: "" }],
} as unknown as InboxEmail;

function make_params() {
  return {
    t: ((key: string) => key) as never,
    preferences: { conversation_grouping: false } as never,
    config: {} as never,
    set_action_loading: () => {},
    set_action_error: () => {},
    clear_action_state: () => {},
    update_with_metadata: (async () =>
      mocks.metadata_error
        ? { error: mocks.metadata_error }
        : { data: {} }) as never,
    execute_single_action: (async (
      _email: InboxEmail,
      _type: string,
      _update: unknown,
      api_call: () => Promise<{ error?: string }>,
      _remove: boolean,
      toast?: { on_undo?: () => Promise<unknown> },
    ) => {
      if (toast) mocks.toasts.push(toast);
      const result = await api_call();

      return !result.error;
    }) as never,
  };
}

function render_actions() {
  let actions = {} as ReturnType<typeof use_single_actions_flags> &
    ReturnType<typeof use_single_actions_folders>;

  function Harness() {
    const params = make_params();

    actions = {
      ...use_single_actions_flags(params),
      ...use_single_actions_folders(params),
    };

    return null;
  }

  act(() => {
    createRoot(document.createElement("div")).render(<Harness />);
  });

  return () => actions;
}

async function undo_last() {
  const toast = mocks.toasts[mocks.toasts.length - 1];

  await toast.on_undo!();
}

describe("single message undo keeps the list in step", () => {
  beforeEach(() => {
    mocks.reindex_ids.mockReset();
    mocks.note_flag_intents.mockReset();
    mocks.clear_flag_intents.mockReset();
    mocks.toasts.length = 0;
    mocks.archive_ok = true;
    mocks.metadata_error = undefined;
  });

  it("puts a message back in the list when a move to a folder is undone", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().move_to_folder(email, "work-token");
    });
    expect(mocks.reindex_ids).not.toHaveBeenCalled();
    await undo_last();

    expect(mocks.reindex_ids).toHaveBeenCalledWith(["m1"]);
  });

  it("puts a message back in the list when moving it to Trash is undone", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().delete_email(email);
    });
    await undo_last();

    expect(mocks.reindex_ids).toHaveBeenCalledWith(["m1"]);
  });

  it("puts a message back in the list when archiving it is undone", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().archive_email(email);
    });
    await undo_last();

    expect(mocks.reindex_ids).toHaveBeenCalledWith(["m1"]);
  });

  it("holds an unarchived message in place until the server catches up", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().unarchive_email({ ...email, is_archived: true });
    });

    expect(mocks.note_flag_intents).toHaveBeenCalledWith(["m1"], {
      is_archived: false,
    });
    expect(mocks.reindex_ids).toHaveBeenCalledWith(["m1"]);

    await undo_last();
    expect(mocks.note_flag_intents).toHaveBeenLastCalledWith(["m1"], {
      is_archived: true,
    });
  });

  it("drops the archive hold when undoing an unarchive fails", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().unarchive_email({ ...email, is_archived: true });
    });
    mocks.archive_ok = false;

    await expect(undo_last()).rejects.toThrow();
    expect(mocks.clear_flag_intents).toHaveBeenCalledWith(["m1"], {
      is_archived: true,
    });
  });

  it("drops the restore hold when undoing a move to Trash fails", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().delete_email(email);
    });
    mocks.metadata_error = "failed";

    await expect(undo_last()).rejects.toThrow();
    expect(mocks.clear_flag_intents).toHaveBeenCalledWith(["m1"], {
      is_trashed: false,
    });
  });
});

describe("marking a single message as not spam", () => {
  beforeEach(() => {
    mocks.toasts.length = 0;
    mocks.metadata_error = undefined;
  });

  it("says what is reported when a message is marked as not spam", async () => {
    const actions = render_actions();

    await act(async () => {
      await actions().unmark_spam({ ...email, is_spam: true });
    });

    expect(mocks.toasts[0].message).toBe(
      "common.marked_as_not_spam - mail.not_spam_reports_domains",
    );
  });
});
