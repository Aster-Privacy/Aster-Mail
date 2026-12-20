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
import type { DecryptedThreadMessage } from "@/types/thread";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { MAIL_EVENTS } from "@/hooks/mail_events";

const mocks = vi.hoisted(() => ({
  on_dismiss: vi.fn(),
  set_is_read: vi.fn(),
  set_thread_messages: vi.fn(),
  update_item_metadata: vi.fn(),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: mocks.update_item_metadata,
  bulk_update_metadata_by_ids: async () => ({ success: true }),
}));

vi.mock("@/services/category_index", () => ({
  reindex_ids: vi.fn(),
  thread_has_unread_entries: () => false,
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_spam: vi.fn(),
  adjust_stats_trash: vi.fn(),
  adjust_stats_archived: vi.fn(),
  adjust_stats_inbox: vi.fn(),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/mark_conversation_read", () => ({
  mark_conversation_read: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

const { use_email_viewer_actions } =
  await import("@/components/email/email_viewer_actions");

type Actions = ReturnType<typeof use_email_viewer_actions>;

const thread_message = (id: string, timestamp: string) =>
  ({
    id,
    item_type: "received",
    is_read: true,
    timestamp,
    encrypted_metadata: `meta-${id}`,
    metadata_nonce: `nonce-${id}`,
  }) as unknown as DecryptedThreadMessage;

const thread = [
  thread_message("m1", "2026-12-01T09:00:00.000Z"),
  thread_message("m2", "2026-12-02T09:00:00.000Z"),
  thread_message("m3", "2026-12-03T09:00:00.000Z"),
];

let latest!: Actions;
let root!: Root;

function Harness({ keep_open_on_unread }: { keep_open_on_unread: boolean }) {
  latest = use_email_viewer_actions({
    email_id: "m3",
    email: null,
    mail_item: {
      id: "m3",
      item_type: "received",
      thread_token: "thread-1",
      thread_message_count: 3,
      encrypted_metadata: "meta-m3",
      metadata_nonce: "nonce-m3",
      metadata_version: 1,
      is_trashed: false,
      metadata: { is_read: true, is_pinned: false },
    } as unknown as EmailViewerActionsDeps["mail_item"],
    is_read: true,
    is_pinned: false,
    is_archive_loading: false,
    is_spam_loading: false,
    is_trash_loading: false,
    is_pin_loading: false,
    is_external: false,
    thread_messages: thread,
    current_user_email: "me@astermail.org",
    thread_ghost_email: undefined,
    set_is_read: mocks.set_is_read,
    set_is_pinned: vi.fn(),
    set_is_archive_loading: () => {},
    set_is_spam_loading: () => {},
    set_is_trash_loading: () => {},
    set_is_pin_loading: () => {},
    set_mail_item: vi.fn(),
    set_thread_messages: mocks.set_thread_messages,
    set_thread_draft: () => {},
    set_view_source_message: () => {},
    on_dismiss: mocks.on_dismiss,
    keep_open_on_unread,
    t: (key) => key,
    format_email_detail: () => "",
    preferences_default_reply_behavior: "reply",
    preferences_conversation_grouping: true,
  });

  return null;
}

function render_reader(keep_open_on_unread: boolean) {
  act(() => {
    root = createRoot(document.createElement("div"));
    root.render(createElement(Harness, { keep_open_on_unread }));
  });
}

async function settle() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

function read_state_after_updates(): Map<string, boolean> {
  let messages = thread;

  for (const [update] of mocks.set_thread_messages.mock.calls) {
    messages =
      typeof update === "function"
        ? (
            update as (
              prev: DecryptedThreadMessage[],
            ) => DecryptedThreadMessage[]
          )(messages)
        : update;
  }

  return new Map(messages.map((m) => [m.id, m.is_read]));
}

describe("marking mail unread in the split reader", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.clearAllMocks();
    mocks.update_item_metadata.mockResolvedValue({ success: true });
  });

  afterEach(() => {
    act(() => root.unmount());
  });

  it("updates the inbox immediately and restores it if the save fails", async () => {
    const states: boolean[] = [];
    const on_update = (event: Event) => {
      const detail = (event as CustomEvent).detail;

      if (detail.id === "m3") states.push(detail.is_read);
    };

    render_reader(true);
    mocks.update_item_metadata.mockResolvedValueOnce({ success: false });
    window.addEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, on_update);
    try {
      act(() => latest.handle_toggle_message_read("m3", false));
      expect(states).toEqual([false]);
      await settle();
      expect(states).toEqual([false, true]);
      expect(read_state_after_updates().get("m3")).toBe(true);
    } finally {
      window.removeEventListener(MAIL_EVENTS.MAIL_ITEM_UPDATED, on_update);
    }
  });

  it("keeps the conversation open when its newest message is marked unread", async () => {
    render_reader(true);

    act(() => latest.handle_toggle_message_read("m3", false));
    await settle();

    expect(mocks.on_dismiss).not.toHaveBeenCalled();
    expect(mocks.set_is_read).toHaveBeenCalledWith(false);
    expect(read_state_after_updates().get("m3")).toBe(false);
    expect(mocks.update_item_metadata).toHaveBeenCalledWith(
      "m3",
      expect.anything(),
      { is_read: false },
    );
  });

  it("keeps the conversation open when its oldest message is marked unread", async () => {
    render_reader(true);

    act(() => latest.handle_toggle_message_read("m1", false));
    await settle();

    expect(mocks.on_dismiss).not.toHaveBeenCalled();
    expect(mocks.set_is_read).not.toHaveBeenCalled();
    expect(read_state_after_updates().get("m1")).toBe(false);
    expect(read_state_after_updates().get("m3")).toBe(true);
  });

  it("keeps the conversation open when the toolbar marks it unread", async () => {
    render_reader(true);

    await act(async () => {
      await latest.handle_read_toggle();
    });

    expect(mocks.set_is_read).toHaveBeenCalledWith(false);
    expect(mocks.on_dismiss).not.toHaveBeenCalled();
  });

  it("keeps the conversation open in the full reader too", async () => {
    render_reader(false);

    act(() => latest.handle_toggle_message_read("m3", false));
    await settle();

    expect(mocks.on_dismiss).not.toHaveBeenCalled();
  });
});
