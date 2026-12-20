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

import { describe, it, expect, beforeEach, vi } from "vitest";

const mail_api = vi.hoisted(() => ({
  get_thread_messages: vi.fn(),
}));

const metadata_api = vi.hoisted(() => ({
  decrypt_mail_metadata: vi.fn(),
}));

vi.mock("@/services/api/mail", () => mail_api);
vi.mock("@/services/crypto/mail_metadata", () => metadata_api);

import { resolve_conversation_archive_ids } from "@/hooks/conversation_archive_ids";

function row(overrides: Partial<InboxEmail> = {}): InboxEmail {
  return {
    id: "m3",
    thread_token: "thread-1",
    thread_message_count: 3,
    item_type: "received",
    ...overrides,
  } as unknown as InboxEmail;
}

function in_inbox(id: string, item_type = "received") {
  return { id, item_type, metadata: { is_archived: false } };
}

function thread(messages: Array<Record<string, unknown>>) {
  mail_api.get_thread_messages.mockResolvedValue({
    data: { thread: { message_count: messages.length }, messages },
    error: null,
  });
}

describe("resolve_conversation_archive_ids", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("adds the older inbox messages of a collapsed conversation row", async () => {
    thread([in_inbox("m1"), in_inbox("m2", "sent"), in_inbox("m3")]);

    const ids = await resolve_conversation_archive_ids(row(), ["m3"], []);

    expect(mail_api.get_thread_messages).toHaveBeenCalledWith("thread-1");
    expect(ids).toEqual(["m3", "m1"]);
  });

  it("leaves out messages that are already archived or snoozed", async () => {
    const later = new Date(Date.now() + 3_600_000).toISOString();

    thread([
      { id: "m0", item_type: "received", metadata: { is_archived: true } },
      {
        id: "m1",
        item_type: "received",
        metadata: { is_archived: false, snoozed_until: later },
      },
      in_inbox("m3"),
    ]);

    const ids = await resolve_conversation_archive_ids(row(), ["m3"], []);

    expect(ids).toEqual(["m3"]);
  });

  it("keeps a message whose snooze has already ended", async () => {
    const earlier = new Date(Date.now() - 3_600_000).toISOString();

    thread([
      {
        id: "m1",
        item_type: "received",
        metadata: { is_archived: false, snoozed_until: earlier },
      },
      in_inbox("m3"),
    ]);

    const ids = await resolve_conversation_archive_ids(row(), ["m3"], []);

    expect(ids).toEqual(["m3", "m1"]);
  });

  it("leaves out messages in Trash or Spam", async () => {
    thread([
      { ...in_inbox("m1"), is_trashed: true },
      { ...in_inbox("m2"), is_spam: true },
      in_inbox("m3"),
    ]);

    const ids = await resolve_conversation_archive_ids(row(), ["m3"], []);

    expect(ids).toEqual(["m3"]);
  });

  it("reads encrypted metadata and leaves out messages it cannot read", async () => {
    metadata_api.decrypt_mail_metadata.mockImplementation(
      async (blob: string) =>
        blob === "inbox"
          ? { is_archived: false }
          : blob === "broken"
            ? null
            : { is_archived: true },
    );

    thread([
      {
        id: "m0",
        item_type: "received",
        encrypted_metadata: "inbox",
        metadata_nonce: "n",
      },
      {
        id: "m1",
        item_type: "received",
        encrypted_metadata: "broken",
        metadata_nonce: "n",
      },
      {
        id: "m2",
        item_type: "received",
        encrypted_metadata: "archived",
        metadata_nonce: "n",
      },
      { id: "m4", item_type: "received" },
    ]);

    const ids = await resolve_conversation_archive_ids(
      row({ thread_message_count: 5 }),
      ["m3"],
      [],
    );

    expect(ids).toEqual(["m3", "m0"]);
  });

  it("does not look the thread up when every message is already known", async () => {
    const ids = await resolve_conversation_archive_ids(
      row(),
      ["m3"],
      ["m1", "m2", "m3"],
    );

    expect(mail_api.get_thread_messages).not.toHaveBeenCalled();
    expect(ids).toEqual(["m3", "m1", "m2"]);
  });

  it("does not look the thread up for a single message", async () => {
    const ids = await resolve_conversation_archive_ids(
      row({ thread_message_count: 1 }),
      ["m3"],
      [],
    );

    expect(mail_api.get_thread_messages).not.toHaveBeenCalled();
    expect(ids).toEqual(["m3"]);
  });

  it("falls back to the known messages when the lookup fails", async () => {
    mail_api.get_thread_messages.mockRejectedValue(new Error("offline"));

    expect(await resolve_conversation_archive_ids(row(), ["m3"], [])).toEqual([
      "m3",
    ]);
  });

  it("falls back to the known messages when the lookup returns an error", async () => {
    mail_api.get_thread_messages.mockResolvedValue({
      data: null,
      error: "NOT_FOUND",
    });

    expect(await resolve_conversation_archive_ids(row(), ["m3"], [])).toEqual([
      "m3",
    ]);
  });
});
