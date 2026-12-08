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
import type { EmailDetailActionsDeps } from "@/components/email/hooks/email_detail_actions";
import type { MailItem } from "@/services/api/mail";

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  clock: { now: 0 },
  update_item_metadata: vi.fn(),
  bulk_update_metadata_by_ids: vi.fn(),
  batch_archive: vi.fn(),
  emit_mail_items_removed: vi.fn(),
  restore_detail_rows: vi.fn(),
  show_toast: vi.fn(),
  show_action_toast: vi.fn(),
}));

vi.mock("@/lib/detail_action_gate", async (load_actual) => {
  const actual = await load_actual<typeof import("@/lib/detail_action_gate")>();
  const gate = actual.create_detail_action_gate(700, () => mocks.clock.now);

  return { ...actual, begin_detail_action: () => gate.try_begin() };
});

vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: mocks.update_item_metadata,
  bulk_update_metadata_by_ids: mocks.bulk_update_metadata_by_ids,
}));

vi.mock("@/services/api/archive", () => ({
  batch_archive: mocks.batch_archive,
  batch_unarchive: vi.fn(),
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

import { use_email_detail_actions } from "@/components/email/hooks/email_detail_actions";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });

  return { promise, resolve };
}

function make_deps(navigate: (d: string | number) => void) {
  const noop = () => {};

  return {
    email_id: "msg_1",
    mail_item: {
      id: "msg_1",
      item_type: "received",
      encrypted_metadata: "enc",
      metadata_nonce: "nonce",
      metadata_version: 1,
      metadata: { is_read: true, is_trashed: false },
    } as unknown as MailItem,
    email: null,
    thread_messages: [],
    thread_ghost_email: undefined,
    is_archive_loading: false,
    is_trash_loading: false,
    set_is_archive_loading: noop,
    set_is_archive_confirm_open: noop,
    set_is_trash_loading: noop,
    set_is_trash_confirm_open: noop,
    set_thread_messages: noop,
    set_reply_modal_data: noop,
    set_is_reply_modal_open: noop,
    set_is_forward_modal_open: noop,
    set_forward_target: noop,
    set_view_source_message: noop,
    get_next_email_destination: () => "/inbox/msg_2",
    navigate,
    t: (key: string) => key,
    preferences_default_reply_behavior: "reply",
  } as unknown as EmailDetailActionsDeps;
}

function render_actions(deps: EmailDetailActionsDeps) {
  const result = {
    current: undefined as unknown as ReturnType<
      typeof use_email_detail_actions
    >,
  };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    result.current = use_email_detail_actions(deps);

    return null;
  }

  act(() => {
    root.render(createElement(Probe));
  });

  return result;
}

describe("use_email_detail_actions trash and archive", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.clock.now += 10_000;
    mocks.bulk_update_metadata_by_ids.mockResolvedValue({ success: true });
  });

  it("removes the message and moves on before the server answers", async () => {
    const server = deferred<{ success: boolean }>();
    const navigate = vi.fn();

    mocks.update_item_metadata.mockReturnValue(server.promise);
    const actions = render_actions(make_deps(navigate));

    const pending = actions.current.handle_trash();

    expect(mocks.emit_mail_items_removed).toHaveBeenCalledWith({
      ids: ["msg_1"],
    });
    expect(navigate).toHaveBeenCalledWith("/inbox/msg_2");
    expect(mocks.show_action_toast).not.toHaveBeenCalled();

    server.resolve({ success: true });
    await pending;

    expect(mocks.show_action_toast).toHaveBeenCalledTimes(1);
    expect(mocks.restore_detail_rows).not.toHaveBeenCalled();
  });

  it("ignores a second press while the first one is settling", async () => {
    const navigate = vi.fn();

    mocks.update_item_metadata.mockResolvedValue({ success: true });
    const actions = render_actions(make_deps(navigate));

    const first = actions.current.handle_trash();

    mocks.clock.now += 150;
    const second = actions.current.handle_trash();

    await Promise.all([first, second]);

    expect(mocks.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledTimes(1);
  });

  it("brings the message back and reports an error when the server refuses", async () => {
    const navigate = vi.fn();

    mocks.update_item_metadata.mockResolvedValue({ success: false });
    const actions = render_actions(make_deps(navigate));

    await actions.current.handle_trash();

    expect(mocks.restore_detail_rows).toHaveBeenCalledWith(["msg_1"], {
      is_trashed: false,
    });
    expect(mocks.show_toast).toHaveBeenCalledWith(
      "common.failed_to_delete_emails",
      "error",
    );
    expect(mocks.show_action_toast).not.toHaveBeenCalled();
  });

  it("archives at once and restores the message when archiving fails", async () => {
    const server = deferred<{ data?: { success: boolean } }>();
    const navigate = vi.fn();

    mocks.batch_archive.mockReturnValue(server.promise);
    const actions = render_actions(make_deps(navigate));

    const pending = actions.current.handle_archive();

    expect(mocks.emit_mail_items_removed).toHaveBeenCalledWith({
      ids: ["msg_1"],
      action: "archive",
    });
    expect(navigate).toHaveBeenCalledTimes(1);

    server.resolve({ data: { success: false } });
    await pending;

    expect(mocks.restore_detail_rows).toHaveBeenCalledWith(["msg_1"], {
      is_archived: false,
    });
    expect(mocks.show_toast).toHaveBeenCalledWith(
      "common.failed_to_archive_emails",
      "error",
    );
  });
});
