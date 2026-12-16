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
import type { EmailViewerActionsDeps } from "@/components/email/email_viewer_actions";
import type { PopupActionsDeps } from "@/components/email/hooks/popup_viewer_actions";
import type { DecryptedThreadMessage } from "@/types/thread";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  update_item_metadata: vi.fn(),
  show_action_toast: vi.fn(),
  show_toast: vi.fn(),
  mark_thread_read: vi.fn(),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: mocks.update_item_metadata,
  bulk_update_metadata_by_ids: async () => ({ success: true }),
}));

vi.mock("@/services/crypto/mail_metadata_writer", () => ({
  update_item_metadata: mocks.update_item_metadata,
  bulk_update_metadata_by_ids: async () => ({ success: true }),
}));

vi.mock("@/services/api/mail", async (import_original) => ({
  ...(await import_original<object>()),
  mark_thread_read: mocks.mark_thread_read,
}));

vi.mock("@/services/category_index", async (import_original) => ({
  ...(await import_original<object>()),
  reindex_ids: vi.fn(),
  set_ids_read: vi.fn(),
  get_thread_entry_ids: () => [],
  mark_thread_read_entries: vi.fn(),
  thread_has_unread_entries: () => false,
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_starred: vi.fn(),
  adjust_stats_spam: vi.fn(),
  adjust_stats_trash: vi.fn(),
  adjust_stats_archived: vi.fn(),
  adjust_stats_inbox: vi.fn(),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: vi.fn(),
  note_conversation_read_intent: () => [],
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.show_toast,
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: mocks.show_action_toast,
  hide_action_toast: vi.fn(),
}));

const { use_email_viewer_actions } =
  await import("@/components/email/email_viewer_actions");
const { use_popup_viewer_actions } =
  await import("@/components/email/hooks/popup_viewer_actions");

type ViewerActions = ReturnType<typeof use_email_viewer_actions>;
type PopupActions = ReturnType<typeof use_popup_viewer_actions>;

interface ToastCall {
  message: string;
  action_type: string;
  email_ids: string[];
  on_undo?: () => Promise<unknown>;
}

const thread_message = (id: string, is_read: boolean) =>
  ({
    id,
    item_type: "received",
    is_read,
    timestamp: "2026-12-01T09:00:00.000Z",
    encrypted_metadata: `meta-${id}`,
    metadata_nonce: `nonce-${id}`,
  }) as unknown as DecryptedThreadMessage;

const mail_item = (is_read: boolean) =>
  ({
    id: "m2",
    item_type: "received",
    thread_token: "thread-1",
    thread_message_count: 2,
    encrypted_metadata: "meta-m2",
    metadata_nonce: "nonce-m2",
    metadata_version: 1,
    is_trashed: false,
    metadata: { is_read, is_pinned: false },
  }) as unknown as EmailViewerActionsDeps["mail_item"];

let viewer!: ViewerActions;
let popup!: PopupActions;
let root!: Root;
const set_is_read = vi.fn();

function ViewerHarness({ is_read }: { is_read: boolean }) {
  viewer = use_email_viewer_actions({
    email_id: "m2",
    email: null,
    mail_item: mail_item(is_read),
    is_read,
    is_pinned: false,
    is_archive_loading: false,
    is_spam_loading: false,
    is_trash_loading: false,
    is_pin_loading: false,
    is_external: false,
    thread_messages: [thread_message("m1", true), thread_message("m2", is_read)],
    current_user_email: "me@astermail.org",
    thread_ghost_email: undefined,
    set_is_read,
    set_is_pinned: vi.fn(),
    set_is_archive_loading: () => {},
    set_is_spam_loading: () => {},
    set_is_trash_loading: () => {},
    set_is_pin_loading: () => {},
    set_mail_item: vi.fn(),
    set_thread_messages: vi.fn(),
    set_thread_draft: () => {},
    set_view_source_message: () => {},
    on_dismiss: vi.fn(),
    keep_open_on_unread: true,
    t: (key) => key,
    format_email_detail: () => "",
    preferences_default_reply_behavior: "reply",
    preferences_conversation_grouping: false,
  });

  return null;
}

function PopupHarness({ is_read }: { is_read: boolean }) {
  popup = use_popup_viewer_actions({
    email_id: "m2",
    is_read,
    mail_item: mail_item(is_read),
    thread_messages: [thread_message("m1", true), thread_message("m2", is_read)],
    set_is_read,
    set_mail_item: vi.fn(),
    set_thread_messages: vi.fn(),
    on_close: vi.fn(),
    t: (key: string) => key,
    preferences_conversation_grouping: false,
  } as unknown as PopupActionsDeps);

  return null;
}

function render_viewer(is_read: boolean) {
  act(() => {
    root = createRoot(document.createElement("div"));
    root.render(createElement(ViewerHarness, { is_read }));
  });
}

function render_popup(is_read: boolean) {
  act(() => {
    root = createRoot(document.createElement("div"));
    root.render(createElement(PopupHarness, { is_read }));
  });
}

async function settle() {
  await act(async () => {
    for (let i = 0; i < 5; i += 1) await Promise.resolve();
  });
}

function last_toast(): ToastCall {
  const calls = mocks.show_action_toast.mock.calls;

  return calls[calls.length - 1][0] as ToastCall;
}

describe("read state confirmation in the open message", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.clearAllMocks();
    mocks.update_item_metadata.mockResolvedValue({
      success: true,
      encrypted: { encrypted_metadata: "meta-new", metadata_nonce: "nonce-new" },
    });
    mocks.mark_thread_read.mockResolvedValue({ data: {} });
  });

  afterEach(() => {
    act(() => root.unmount());
  });

  it("confirms marking the open message unread from the reader toolbar", async () => {
    render_viewer(true);

    await act(async () => {
      await viewer.handle_read_toggle();
    });

    expect(mocks.show_action_toast).toHaveBeenCalledTimes(1);
    const toast = last_toast();

    expect(toast.message).toBe("common.marked_as_unread_toast");
    expect(toast.email_ids).toEqual(["m2"]);
    expect(typeof toast.on_undo).toBe("function");
  });

  it("restores the read state when the reader toast is undone", async () => {
    render_viewer(true);

    await act(async () => {
      await viewer.handle_read_toggle();
    });
    mocks.update_item_metadata.mockClear();

    await act(async () => {
      await last_toast().on_undo!();
    });

    expect(mocks.update_item_metadata).toHaveBeenCalledWith(
      "m2",
      expect.objectContaining({ encrypted_metadata: "meta-new" }),
      { is_read: true },
    );
  });

  it("confirms marking the open message read from the reader toolbar", async () => {
    render_viewer(false);

    await act(async () => {
      await viewer.handle_read_toggle();
    });

    expect(last_toast().message).toBe("common.marked_as_read_toast");
  });

  it("confirms marking one message of a thread unread", async () => {
    render_viewer(true);

    act(() => viewer.handle_toggle_message_read("m1", false));
    await settle();

    expect(mocks.show_action_toast).toHaveBeenCalledTimes(1);
    expect(last_toast().message).toBe("common.marked_as_unread_toast");
    expect(last_toast().email_ids).toEqual(["m1"]);
  });

  it("does not confirm when the change fails", async () => {
    mocks.update_item_metadata.mockResolvedValue({ success: false });
    render_viewer(true);

    await act(async () => {
      await viewer.handle_read_toggle();
    });

    expect(mocks.show_action_toast).not.toHaveBeenCalled();
    expect(mocks.show_toast).toHaveBeenCalledWith(
      "common.failed_to_update_emails",
      "error",
    );
  });

  it("confirms marking the message unread in the pop-out viewer", async () => {
    render_popup(true);

    await act(async () => {
      await popup.handle_read_toggle();
    });

    expect(mocks.show_action_toast).toHaveBeenCalledTimes(1);
    expect(last_toast().message).toBe("common.marked_as_unread_toast");
    expect(typeof last_toast().on_undo).toBe("function");
  });

  it("confirms marking one thread message unread in the pop-out viewer", async () => {
    render_popup(true);

    act(() => popup.handle_toggle_message_read("m1"));
    await settle();

    expect(last_toast().message).toBe("common.marked_as_unread_toast");
  });
});
