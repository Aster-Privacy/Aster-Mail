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
import type { PopupActionsDeps } from "@/components/email/hooks/popup_viewer_actions";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const api_mock = vi.hoisted(() => ({
  mark_thread_read: vi.fn(),
}));

const show_toast = vi.hoisted(() => vi.fn());

const writer_mock = vi.hoisted(() => ({
  update_item_metadata: vi.fn(),
  bulk_update_metadata_by_ids: vi.fn(),
}));

vi.mock("@/services/api/mail", async (import_original) => ({
  ...(await import_original<object>()),
  mark_thread_read: api_mock.mark_thread_read,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast }));

vi.mock("@/services/trash_state", async (import_original) => ({
  ...(await import_original<object>()),
  sync_thread_spam: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/mail_metadata", () => writer_mock);

vi.mock("@/services/crypto/mail_metadata_writer", () => writer_mock);

vi.mock("@/services/category_index", async (import_original) => ({
  ...(await import_original<object>()),
  get_thread_entry_ids: () => [],
  mark_thread_read_entries: vi.fn(),
  thread_has_unread_entries: () => false,
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: vi.fn(),
  adjust_stats_starred: vi.fn(),
  adjust_stats_trash: vi.fn(),
  invalidate_mail_stats: vi.fn(),
}));

import { use_popup_viewer_actions } from "@/components/email/hooks/popup_viewer_actions";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let toggle: () => Promise<void> = async () => {};
let not_spam: () => Promise<void> = async () => {};

function Probe({ deps }: { deps: PopupActionsDeps }) {
  const actions = use_popup_viewer_actions(deps);

  toggle = actions.handle_read_toggle;
  not_spam = actions.handle_not_spam;

  return null;
}

function render(conversation_grouping: boolean) {
  const deps = {
    email_id: "latest",
    is_read: false,
    mail_item: {
      id: "latest",
      item_type: "received",
      thread_token: "thread-9",
      thread_message_count: 3,
    },
    thread_messages: [],
    set_is_read: vi.fn(),
    set_is_spam_loading: vi.fn(),
    set_mail_item: vi.fn(),
    on_close: vi.fn(),
    t: (key: string) => key,
    preferences_conversation_grouping: conversation_grouping,
  } as unknown as PopupActionsDeps;

  act(() => root!.render(<Probe deps={deps} />));
}

describe("popup viewer actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    writer_mock.update_item_metadata.mockResolvedValue({ success: true });
    api_mock.mark_thread_read.mockResolvedValue({ data: {} });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("marks every message of the conversation read", async () => {
    render(true);
    await act(async () => {
      await toggle();
    });

    expect(api_mock.mark_thread_read).toHaveBeenCalledWith("thread-9");
  });

  it("says what is reported to Aster when mail is marked not spam", async () => {
    render(true);
    await act(async () => {
      await not_spam();
    });

    expect(show_toast).toHaveBeenCalledWith(
      "common.marked_as_not_spam - mail.not_spam_reports_domains",
      "success",
    );
  });

  it("changes only the open message when grouping is off", async () => {
    render(false);
    await act(async () => {
      await toggle();
    });

    expect(api_mock.mark_thread_read).not.toHaveBeenCalled();
  });
});
