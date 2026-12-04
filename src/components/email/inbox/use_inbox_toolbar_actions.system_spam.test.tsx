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

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const metadata_mock = vi.hoisted(() => ({
  bulk_update_metadata_by_ids: vi.fn(),
  bulk_update_items_metadata: vi.fn(),
}));

const api_mock = vi.hoisted(() => ({
  empty_spam: vi.fn(),
  report_spam_sender: vi.fn(async (_sender: string) => ({})),
  remove_spam_sender: vi.fn(async (_sender: string) => ({})),
  trash_thread: vi.fn(async () => ({ data: {} })),
}));

const toast_mock = vi.hoisted(() => ({
  action: null as { message?: string; email_ids?: string[] } | null,
}));

const removed = vi.hoisted(() => ({ ids: [] as string[] }));

vi.mock("@/services/crypto/mail_metadata", () => metadata_mock);

vi.mock("@/services/api/mail", () => api_mock);

vi.mock("@/services/trash_state", () => ({
  set_thread_trashed: vi.fn(),
  sync_thread_spam: vi.fn(async () => {}),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: (opts: { message?: string; email_ids?: string[] }) => {
    toast_mock.action = opts;
  },
  hide_action_toast: vi.fn(),
  update_progress_toast: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/category_index", () => ({
  remove_ids: vi.fn(),
  remove_thread_entries: vi.fn(() => []),
  reindex_ids: vi.fn(),
  set_ids_read: vi.fn(),
}));

import { use_inbox_toolbar_actions } from "@/components/email/inbox/use_inbox_toolbar_actions";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type HookResult = ReturnType<typeof use_inbox_toolbar_actions>;

let hook: HookResult;
let container: HTMLDivElement;
let root: Root;

function Probe({ emails }: { emails: InboxEmail[] }) {
  hook = use_inbox_toolbar_actions({
    t: (key: string, params?: { count?: number }) =>
      params?.count === undefined ? key : `${key}:${params.count}`,
    current_view: "inbox",
    email_state: { emails, total_messages: emails.length },
    get_selected_ids: (list: InboxEmail[]) =>
      list.filter((e) => e.is_selected).map((e) => e.id),
    update_email: vi.fn(),
    remove_email: (id: string) => {
      removed.ids.push(id);
    },
    remove_emails: vi.fn(),
    restore_emails: vi.fn(),
    folders_lookup: new Map(),
    tags_lookup: new Map(),
    preferences: {
      confirm_before_delete: false,
      confirm_before_spam: false,
      confirm_before_archive: false,
      conversation_grouping: true,
    },
    update_preference: vi.fn(),
    save_now: vi.fn(),
    is_drafts_view: false,
    is_scheduled_view: false,
  } as unknown as Parameters<typeof use_inbox_toolbar_actions>[0]);

  return null;
}

const service_mail = {
  id: "s1",
  is_selected: true,
  item_type: "received",
  sender_email: "no-reply@astermail.org",
  system_origin: true,
  is_external: false,
} as unknown as InboxEmail;

const spoofed_mail = {
  id: "x1",
  is_selected: true,
  item_type: "received",
  sender_email: "no-reply@astermail.org",
  system_origin: false,
  is_external: true,
} as unknown as InboxEmail;

const ordinary_mail = {
  id: "o1",
  is_selected: true,
  item_type: "received",
  sender_email: "friend@example.com",
} as unknown as InboxEmail;

function render(list: InboxEmail[]) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root.render(createElement(Probe, { emails: list }));
  });
}

describe("bulk spam with service mail in the selection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    metadata_mock.bulk_update_metadata_by_ids.mockImplementation(
      async (ids: string[]) => ({
        success: true,
        updated_count: ids.length,
        failed_ids: [],
      }),
    );
    toast_mock.action = null;
    removed.ids = [];
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("reports the other messages and counts only those", async () => {
    render([service_mail, spoofed_mail, ordinary_mail]);

    await act(async () => {
      await hook.handle_toolbar_spam();
    });

    await vi.waitFor(() => expect(toast_mock.action).not.toBeNull());
    expect(metadata_mock.bulk_update_metadata_by_ids).toHaveBeenCalledWith(
      ["x1", "o1"],
      { is_spam: true, is_trashed: false },
    );
    expect(removed.ids).toEqual(["x1", "o1"]);
    expect(toast_mock.action?.message).toBe(
      "common.conversations_marked_as_spam_bulk:2",
    );
    expect(api_mock.report_spam_sender.mock.calls.map((c) => c[0])).toEqual([
      "no-reply@astermail.org",
      "friend@example.com",
    ]);
  });

  it("does nothing when only service mail is selected", async () => {
    render([service_mail]);

    await act(async () => {
      await hook.handle_toolbar_spam();
    });

    expect(metadata_mock.bulk_update_metadata_by_ids).not.toHaveBeenCalled();
    expect(api_mock.report_spam_sender).not.toHaveBeenCalled();
    expect(removed.ids).toEqual([]);
    expect(toast_mock.action).toBeNull();
  });
});
