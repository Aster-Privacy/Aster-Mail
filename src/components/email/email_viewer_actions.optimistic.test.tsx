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

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  clock: { now: 0 },
  server: null as null | ((value: { success: boolean }) => void),
  on_dismiss: vi.fn(),
  emit_mail_items_removed: vi.fn(),
  restore_detail_rows: vi.fn(),
  show_toast: vi.fn(),
  show_action_toast: vi.fn(),
  update_item_metadata: vi.fn(),
}));

vi.mock("@/lib/detail_action_gate", async (load_actual) => {
  const actual = await load_actual<typeof import("@/lib/detail_action_gate")>();
  const gate = actual.create_detail_action_gate(700, () => mocks.clock.now);

  return { ...actual, begin_detail_action: () => gate.try_begin() };
});

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: mocks.update_item_metadata,
  bulk_update_metadata_by_ids: async () => ({ success: true }),
}));

vi.mock("@/services/category_index", () => ({ reindex_ids: vi.fn() }));

vi.mock("@/hooks/use_stat_helpers", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/use_stat_helpers")>()),
  apply_stat_deltas: vi.fn(),
  revert_stat_deltas: vi.fn(),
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

vi.mock("@/hooks/mail_events", async (load_actual) => ({
  ...(await load_actual<typeof import("@/hooks/mail_events")>()),
  emit_mail_items_removed: mocks.emit_mail_items_removed,
}));

vi.mock("@/hooks/restore_detail_rows", () => ({
  restore_detail_rows: mocks.restore_detail_rows,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: mocks.show_toast,
}));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: mocks.show_action_toast,
}));

const { use_email_viewer_actions } =
  await import("@/components/email/email_viewer_actions");

type Actions = ReturnType<typeof use_email_viewer_actions>;

let latest!: Actions;
let root!: Root;

function Harness() {
  latest = use_email_viewer_actions({
    email_id: "m1",
    email: null,
    mail_item: {
      id: "m1",
      item_type: "received",
      encrypted_metadata: "meta",
      metadata_nonce: "nonce",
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
    thread_messages: [],
    current_user_email: "me@astermail.org",
    thread_ghost_email: undefined,
    set_is_read: vi.fn(),
    set_is_pinned: vi.fn(),
    set_is_archive_loading: () => {},
    set_is_spam_loading: () => {},
    set_is_trash_loading: () => {},
    set_is_pin_loading: () => {},
    set_mail_item: vi.fn(),
    set_thread_messages: () => {},
    set_thread_draft: () => {},
    set_view_source_message: () => {},
    on_dismiss: mocks.on_dismiss,
    t: (key) => key,
    format_email_detail: () => "",
    preferences_default_reply_behavior: "reply",
  });

  return null;
}

describe("trash from the split reader", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.clearAllMocks();
    mocks.clock.now += 10_000;
    mocks.update_item_metadata.mockImplementation(
      () =>
        new Promise((resolve) => {
          mocks.server = resolve;
        }),
    );
    act(() => {
      root = createRoot(document.createElement("div"));
      root.render(createElement(Harness));
    });
  });

  afterEach(() => {
    act(() => root.unmount());
  });

  it("closes the message and drops the row before the server answers", async () => {
    const pending = latest.handle_trash();

    expect(mocks.emit_mail_items_removed).toHaveBeenCalledWith({
      ids: ["m1"],
    });
    expect(mocks.on_dismiss).toHaveBeenCalledTimes(1);
    expect(mocks.show_action_toast).not.toHaveBeenCalled();

    await act(async () => {
      mocks.server!({ success: true });
      await pending;
    });

    expect(mocks.show_action_toast).toHaveBeenCalledTimes(1);
    expect(mocks.restore_detail_rows).not.toHaveBeenCalled();
  });

  it("ignores a second press while the first one is settling", async () => {
    const first = latest.handle_trash();

    mocks.clock.now += 120;
    const second = latest.handle_trash();

    await act(async () => {
      mocks.server!({ success: true });
      await Promise.all([first, second]);
    });

    expect(mocks.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(mocks.on_dismiss).toHaveBeenCalledTimes(1);
  });

  it("brings the row back and shows an error when the server refuses", async () => {
    const pending = latest.handle_trash();

    await act(async () => {
      mocks.server!({ success: false });
      await pending;
    });

    expect(mocks.restore_detail_rows).toHaveBeenCalledWith(["m1"], {
      is_trashed: false,
    });
    expect(mocks.show_toast).toHaveBeenCalledWith(
      "common.failed_to_delete_emails",
      "error",
    );
  });
});
