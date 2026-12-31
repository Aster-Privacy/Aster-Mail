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
import type { DecryptedThreadMessage } from "@/types/thread";

import { beforeEach, describe, expect, it, vi } from "vitest";

const hoisted = vi.hoisted(() => ({
  emit_mail_item_updated: vi.fn(),
  emit_mail_action: vi.fn(),
  adjust_stats_unread: vi.fn(),
  update_item_metadata: vi.fn(),
  list_mail_items: vi.fn(),
  mark_thread_read: vi.fn(),
  enqueue_action: vi.fn(),
  show_toast: vi.fn(),
  connected: { value: true },
  indexed_unread: new Set<string>(),
}));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_mail_item_updated: hoisted.emit_mail_item_updated,
  emit_mail_action: hoisted.emit_mail_action,
  emit_mail_changed: vi.fn(),
  emit_mail_soft_refresh: vi.fn(),
}));
vi.mock("@/hooks/use_mail_stats", () => ({
  adjust_stats_unread: hoisted.adjust_stats_unread,
  invalidate_mail_stats: vi.fn(),
}));
vi.mock("@/hooks/email_list_cache", () => ({ view_cache: new Map() }));
vi.mock("@/services/category_index", () => ({
  thread_has_unread_entries: (_token: string, acted_id: string) =>
    [...hoisted.indexed_unread].some((id) => id !== acted_id),
  get_thread_entry_ids: () => [...hoisted.indexed_unread],
  mark_thread_read_entries: vi.fn(),
}));
vi.mock("@/services/crypto/mail_metadata", () => ({
  update_item_metadata: hoisted.update_item_metadata,
}));
vi.mock("@/services/crypto/mail_metadata_writer", () => ({
  update_item_metadata: hoisted.update_item_metadata,
}));
vi.mock("@/services/api/mail", () => ({
  list_mail_items: hoisted.list_mail_items,
  mark_thread_read: hoisted.mark_thread_read,
}));
vi.mock("@/native/capacitor_bridge", () => ({
  get_network_status: async () => ({ connected: hoisted.connected.value }),
}));
vi.mock("@/native/offline_queue", () => ({
  enqueue_action: hoisted.enqueue_action,
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: hoisted.show_toast,
}));

import {
  copied_code_message_from_reader,
  copied_code_message_from_row,
  mark_copied_code_read,
} from "./copied_code_read";

import { apply_item_update_to_rows } from "@/hooks/use_email_list_events";
import {
  apply_flag_intents,
  begin_read_change,
  get_read_intent,
  note_read_intent,
} from "@/services/read_intent";
import { reset_opened_mail_scope } from "@/services/user_opened_mail";

const t = (key: string) => key;

function row(extra: Record<string, unknown> = {}) {
  return {
    id: "m2",
    item_type: "received" as const,
    is_read: false,
    thread_token: "t1",
    thread_message_count: 1,
    encrypted_metadata: "enc",
    metadata_nonce: "nonce",
    metadata_version: 1,
    ...extra,
  };
}

function server_item(extra: Record<string, unknown> = {}) {
  hoisted.list_mail_items.mockResolvedValue({
    data: {
      items: [
        {
          ...row({ thread_message_count: 2 }),
          thread_unread_count: 1,
          ...extra,
        },
      ],
    },
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  reset_opened_mail_scope();
  hoisted.connected.value = true;
  hoisted.indexed_unread.clear();
  hoisted.enqueue_action.mockResolvedValue("queued-1");
  hoisted.update_item_metadata.mockResolvedValue({
    success: true,
    encrypted: { encrypted_metadata: "enc2", metadata_nonce: "nonce2" },
  });
});

describe("marking a message read after its code is copied", () => {
  it("marks an unread message read once and lowers the unread count", async () => {
    await mark_copied_code_read(copied_code_message_from_row(row()), t);

    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(hoisted.update_item_metadata).toHaveBeenCalledWith(
      "m2",
      {
        encrypted_metadata: "enc",
        metadata_nonce: "nonce",
        metadata_version: 1,
      },
      { is_read: true },
    );
    expect(hoisted.adjust_stats_unread.mock.calls).toEqual([[-1]]);
    expect(hoisted.emit_mail_item_updated).toHaveBeenCalledWith({
      id: "m2",
      is_read: true,
    });
    expect(hoisted.emit_mail_action).toHaveBeenCalledWith({
      action: "read",
      ids: ["m2"],
      success: true,
    });
    expect(hoisted.list_mail_items).not.toHaveBeenCalled();
  });

  it("does nothing for a message that is already read", async () => {
    await mark_copied_code_read(
      copied_code_message_from_row(row({ is_read: true })),
      t,
    );

    expect(hoisted.update_item_metadata).not.toHaveBeenCalled();
    expect(hoisted.list_mail_items).not.toHaveBeenCalled();
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
    expect(hoisted.emit_mail_item_updated).not.toHaveBeenCalled();
  });

  it("changes nothing on repeated copies", async () => {
    const target = copied_code_message_from_row(row());

    await Promise.all([
      mark_copied_code_read(target, t),
      mark_copied_code_read(target, t),
    ]);
    await mark_copied_code_read(target, t);

    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(hoisted.adjust_stats_unread).toHaveBeenCalledTimes(1);
  });

  it("leaves the other unread messages of a conversation unread", async () => {
    server_item({ thread_unread_count: 2 });
    const conversation = row({
      thread_message_count: 2,
      grouped_email_ids: ["m2", "m1"],
    });

    await mark_copied_code_read(copied_code_message_from_row(conversation), t);

    expect(
      hoisted.update_item_metadata.mock.calls.map((call) => call[0]),
    ).toEqual(["m2"]);
    expect(hoisted.mark_thread_read).not.toHaveBeenCalled();
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
    expect(get_read_intent("m1")).toBeUndefined();

    const updated = apply_item_update_to_rows([conversation as never], {
      id: "m2",
      is_read: true,
    });

    expect(updated.emails[0].is_read).toBe(false);
    expect(apply_flag_intents([conversation])[0].is_read).toBe(false);

    begin_read_change(["m2"]);
    expect(apply_flag_intents([conversation])[0].is_read).toBe(true);
  });

  it("clears the count when the code email was the last unread one", async () => {
    server_item();

    await mark_copied_code_read(
      copied_code_message_from_row(row({ thread_message_count: 2 })),
      t,
    );

    expect(hoisted.adjust_stats_unread.mock.calls).toEqual([[-1]]);
    expect(hoisted.mark_thread_read).not.toHaveBeenCalled();
  });

  it("writes nothing when only another message of the row is unread", async () => {
    server_item({ is_read: true, thread_unread_count: 1 });

    await mark_copied_code_read(
      copied_code_message_from_row(row({ thread_message_count: 2 })),
      t,
    );

    expect(hoisted.update_item_metadata).not.toHaveBeenCalled();
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
    expect(hoisted.emit_mail_item_updated).not.toHaveBeenCalled();
  });

  it("restores the unread state and count when the save fails", async () => {
    hoisted.update_item_metadata.mockResolvedValue({ success: false });

    await mark_copied_code_read(copied_code_message_from_row(row()), t);

    expect(hoisted.adjust_stats_unread.mock.calls).toEqual([[-1], [1]]);
    expect(hoisted.emit_mail_item_updated).toHaveBeenLastCalledWith({
      id: "m2",
      is_read: false,
    });
    expect(get_read_intent("m2")).toBeUndefined();
    expect(hoisted.show_toast).toHaveBeenCalledWith(
      "common.failed_to_mark_as_read",
      "error",
    );
  });

  it("does not undo a later choice when a slow save fails", async () => {
    let finish: (value: unknown) => void = () => undefined;

    hoisted.update_item_metadata.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    const marking = mark_copied_code_read(
      copied_code_message_from_row(row()),
      t,
    );

    await vi.waitFor(() =>
      expect(hoisted.update_item_metadata).toHaveBeenCalled(),
    );
    begin_read_change(["m2"]);
    note_read_intent(["m2"], false);
    finish({ success: false });
    await marking;

    expect(hoisted.adjust_stats_unread.mock.calls).toEqual([[-1]]);
    expect(get_read_intent("m2")).toBe(false);
  });

  it("keeps a conversation row unread when its state is unknown offline", async () => {
    hoisted.connected.value = false;
    const conversation = row({
      thread_message_count: 2,
      grouped_email_ids: ["m2", "m1"],
    });

    await mark_copied_code_read(copied_code_message_from_row(conversation), t);

    expect(hoisted.enqueue_action).toHaveBeenCalledWith("mark_read", {
      email_ids: ["m2"],
      read: true,
    });
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
    const updated = apply_item_update_to_rows([conversation as never], {
      id: "m2",
      is_read: true,
    });

    expect(updated.emails[0].is_read).toBe(false);
  });

  it.each([
    ["rejects", () => Promise.reject(new Error("offline"))],
    ["finds nothing", () => Promise.resolve({ data: { items: [] } })],
  ])(
    "keeps a conversation row unread when the lookup %s",
    async (_name, lookup) => {
      hoisted.list_mail_items.mockImplementation(lookup);
      const conversation = row({ thread_message_count: 2 });

      await mark_copied_code_read(
        copied_code_message_from_row(conversation),
        t,
      );

      expect(
        hoisted.update_item_metadata.mock.calls.map((call) => call[0]),
      ).toEqual(["m2"]);
      expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
      const updated = apply_item_update_to_rows([conversation as never], {
        id: "m2",
        is_read: true,
      });

      expect(updated.emails[0].is_read).toBe(false);
    },
  );

  it("marks a single message row read and counts it while offline", async () => {
    hoisted.connected.value = false;

    await mark_copied_code_read(copied_code_message_from_row(row()), t);

    const updated = apply_item_update_to_rows([row() as never], {
      id: "m2",
      is_read: true,
    });

    expect(updated.emails[0].is_read).toBe(true);

    expect(hoisted.enqueue_action).toHaveBeenCalledWith("mark_read", {
      email_ids: ["m2"],
      read: true,
    });
    expect(hoisted.list_mail_items).not.toHaveBeenCalled();
    expect(hoisted.update_item_metadata).not.toHaveBeenCalled();
    expect(hoisted.adjust_stats_unread.mock.calls).toEqual([[-1]]);
  });

  it("writes nothing after switching to another account", async () => {
    let answer: (value: unknown) => void = () => undefined;

    hoisted.list_mail_items.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    const marking = mark_copied_code_read(
      copied_code_message_from_row(row({ thread_message_count: 2 })),
      t,
    );

    await vi.waitFor(() => expect(hoisted.list_mail_items).toHaveBeenCalled());
    reset_opened_mail_scope();
    answer({ data: { items: [{ ...row(), thread_unread_count: 1 }] } });
    await marking;

    expect(hoisted.update_item_metadata).not.toHaveBeenCalled();
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
    expect(hoisted.emit_mail_item_updated).not.toHaveBeenCalled();
  });

  it("marks a message read again after it was marked unread by hand", async () => {
    begin_read_change(["m2"]);
    note_read_intent(["m2"], false);

    await mark_copied_code_read(
      copied_code_message_from_row(row({ is_read: true })),
      t,
    );

    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
  });

  it("never changes a sent message", async () => {
    await mark_copied_code_read(
      copied_code_message_from_row(row({ item_type: "sent" })),
      t,
    );

    expect(hoisted.update_item_metadata).not.toHaveBeenCalled();
  });

  it("checks the conversation while its other messages are loading", async () => {
    server_item({ thread_unread_count: 2 });
    const target = copied_code_message_from_reader({
      id: "m2",
      thread_token: "t1",
      pending_count: 1,
      thread_messages: [
        { id: "m2", item_type: "received", is_read: false },
      ] as DecryptedThreadMessage[],
    });

    await mark_copied_code_read(target, t);

    expect(hoisted.list_mail_items).toHaveBeenCalledTimes(1);
    expect(hoisted.update_item_metadata).toHaveBeenCalledTimes(1);
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
  });

  it("reads the state of the shown message in the reader", async () => {
    const thread_messages = [
      { id: "m1", item_type: "received", is_read: false },
      {
        id: "m2",
        item_type: "received",
        is_read: false,
        encrypted_metadata: "own",
        metadata_nonce: "own-nonce",
        metadata_version: 4,
      },
    ] as DecryptedThreadMessage[];
    const target = copied_code_message_from_reader({
      id: "m2",
      is_read: true,
      thread_token: "t1",
      thread_messages,
    });

    expect(target).toMatchObject({
      is_read: false,
      sibling_unread: true,
      encrypted_metadata: "own",
      metadata_version: 4,
    });

    await mark_copied_code_read(target, t);

    expect(
      hoisted.update_item_metadata.mock.calls.map((call) => call[0]),
    ).toEqual(["m2"]);
    expect(hoisted.list_mail_items).not.toHaveBeenCalled();
    expect(hoisted.adjust_stats_unread).not.toHaveBeenCalled();
  });
});
