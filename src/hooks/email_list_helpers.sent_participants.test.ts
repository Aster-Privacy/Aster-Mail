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

import { describe, it, expect } from "vitest";

import {
  group_emails_by_thread,
  sent_conversation_participants,
} from "./email_list_helpers";

function make_email(overrides: Partial<InboxEmail>): InboxEmail {
  return {
    id: "a",
    item_type: "sent",
    thread_token: "thread",
    thread_message_count: 1,
    timestamp: "2026-01-02T00:00:00Z",
    recipient_names: ["jesper"],
    is_read: true,
    ...overrides,
  } as InboxEmail;
}

function participants_of(emails: InboxEmail[]): string[] | null {
  const [row] = group_emails_by_thread(emails);

  return sent_conversation_participants(row, "Me");
}

describe("sent_conversation_participants", () => {
  it("names both sides when the conversation has replies", () => {
    expect(
      participants_of([
        make_email({ id: "a", thread_message_count: 4 }),
        make_email({ id: "b", thread_message_count: 4 }),
      ]),
    ).toEqual(["Me", "jesper"]);
  });

  it("names both sides for a single sent message with a reply", () => {
    expect(participants_of([make_email({ thread_message_count: 2 })])).toEqual([
      "Me",
      "jesper",
    ]);
  });

  it("keeps the recipient label when every message was sent by you", () => {
    expect(
      participants_of([
        make_email({ id: "a", thread_message_count: 2 }),
        make_email({ id: "b", thread_message_count: 2 }),
      ]),
    ).toBeNull();
  });

  it("counts received messages listed in the same row as replies", () => {
    expect(
      participants_of([
        make_email({
          id: "a",
          thread_message_count: 2,
          timestamp: "2026-01-03T00:00:00Z",
        }),
        make_email({
          id: "b",
          item_type: "received",
          thread_message_count: 2,
          recipient_names: ["me"],
        }),
      ]),
    ).toEqual(["Me", "jesper"]);
  });

  it("leaves ungrouped rows alone", () => {
    expect(
      sent_conversation_participants(
        make_email({ thread_message_count: 3 }),
        "Me",
      ),
    ).toBeNull();
  });

  it("leaves received rows alone", () => {
    expect(
      participants_of([
        make_email({ item_type: "received", thread_message_count: 3 }),
      ]),
    ).toBeNull();
  });

  it("needs a recipient name", () => {
    expect(
      participants_of([
        make_email({ thread_message_count: 2, recipient_names: [] }),
      ]),
    ).toBeNull();
  });
});
