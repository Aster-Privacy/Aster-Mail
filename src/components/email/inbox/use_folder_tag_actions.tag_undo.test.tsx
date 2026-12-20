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

const mail_api = vi.hoisted(() => {
  function batched(ids: string[], failed_ids: string[] = []) {
    return {
      success: failed_ids.length === 0,
      affected_total: ids.length - failed_ids.length,
      failed_ids,
      was_cancelled: false,
    };
  }

  return {
    batched_bulk_add_folder: vi.fn(
      async (ids: string[], _folder_token: string) => batched(ids),
    ),
    batched_bulk_remove_folder: vi.fn(
      async (ids: string[], _folder_token: string) => batched(ids),
    ),
  };
});

const toast_mock = vi.hoisted(() => ({
  last: null as { on_undo?: () => Promise<void> } | null,
}));

vi.mock("@/services/api/mail", () => mail_api);

const tag_api = vi.hoisted(() => ({
  batched_bulk_add_tag: vi.fn(async (ids: string[], _token: string) => ({
    failed_ids: [],
    affected_total: ids.length,
    success: true,
    was_cancelled: false,
  })),
  batched_bulk_remove_tag: vi.fn(async (ids: string[], _token: string) => ({
    failed_ids: [],
    affected_total: ids.length,
    success: true,
    was_cancelled: false,
  })),
}));

vi.mock("@/services/api/tags", () => tag_api);

vi.mock("@/hooks/mail_events", () => ({
  MAIL_EVENTS: { MAIL_SOFT_REFRESH: "astermail:mail-soft-refresh" },
  emit_mail_item_updated: vi.fn(),
  emit_mail_items_removed: vi.fn(),
}));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: (opts: { on_undo?: () => Promise<void> }) => {
    toast_mock.last = opts;
  },
}));

vi.mock("@/services/category_index", () => ({
  remove_ids: vi.fn(),
  reindex_ids: vi.fn(),
}));

import { use_folder_tag_actions } from "@/components/email/inbox/use_folder_tag_actions";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type HookResult = ReturnType<typeof use_folder_tag_actions>;

let hook: HookResult;

function Probe({ emails }: { emails: InboxEmail[] }) {
  hook = use_folder_tag_actions({
    t: (key: string) => key,
    current_view: "folder-work",
    email_state: { emails, total_messages: emails.length },
    update_email: vi.fn(),
    folders_lookup: new Map([
      ["work", { name: "Work" }],
      ["home", { name: "Home" }],
      ["archive_2025", { name: "2025" }],
    ]),
    tags_lookup: new Map(),
    is_drafts_view: false,
    is_scheduled_view: false,
  } as unknown as Parameters<typeof use_folder_tag_actions>[0]);

  return null;
}

let container: HTMLDivElement;
let root: Root;

function render(emails: InboxEmail[]): void {
  act(() => {
    root.render(createElement(Probe, { emails }));
  });
}

describe("use_folder_tag_actions tag undo", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    toast_mock.last = null;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });
  async function toggle_and_undo(a_has_tag: boolean, remove: boolean) {
    render([
      {
        id: "a",
        is_selected: true,
        tags: a_has_tag ? [{ id: "tax", name: "Tax" }] : [],
      },
      { id: "b", is_selected: true, tags: [] },
    ] as unknown as InboxEmail[]);
    await act(async () => {
      await hook.handle_toolbar_toggle_tag("tax", remove);
    });
    vi.clearAllMocks();
    await act(async () => {
      await toast_mock.last!.on_undo!();
    });
  }
  it("undoing addition removes the label only from messages that lacked it", async () => {
    await toggle_and_undo(true, false);
    expect(tag_api.batched_bulk_remove_tag).toHaveBeenCalledTimes(1);
    expect(tag_api.batched_bulk_remove_tag).toHaveBeenCalledWith(["b"], "tax");
    expect(tag_api.batched_bulk_add_tag).not.toHaveBeenCalled();
  });
  it("undoing removal adds the label only to messages that had it", async () => {
    await toggle_and_undo(true, true);
    expect(tag_api.batched_bulk_add_tag).toHaveBeenCalledTimes(1);
    expect(tag_api.batched_bulk_add_tag).toHaveBeenCalledWith(["a"], "tax");
    expect(tag_api.batched_bulk_remove_tag).not.toHaveBeenCalled();
  });
  it("undoing addition removes the label from both messages when neither had it", async () => {
    await toggle_and_undo(false, false);
    expect(tag_api.batched_bulk_remove_tag).toHaveBeenCalledTimes(1);
    expect(tag_api.batched_bulk_remove_tag).toHaveBeenCalledWith(
      ["a", "b"],
      "tax",
    );
  });
});
