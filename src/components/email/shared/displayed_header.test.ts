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
import type { DecryptedThreadMessage } from "@/types/thread";

import { describe, expect, it } from "vitest";

import { displayed_header } from "./displayed_header";

import { RATCHET_UNDECRYPTABLE_SENTINEL } from "@/utils/email_crypto";

type Opened = Parameters<typeof displayed_header>[0];

const opened: Opened = {
  id: "m1",
  sender: "Item Sender",
  sender_email: "item@example.test",
  subject: "Item subject",
  e2e_verified: true,
  e2e_sender_bound: true,
  e2e_details_sealed: true,
  sender_verification: "verified",
};

function entry(
  overrides: Partial<DecryptedThreadMessage> = {},
): DecryptedThreadMessage {
  return {
    id: "m1",
    item_type: "received",
    sender_name: "Thread Sender",
    sender_email: "thread@example.test",
    subject: "Thread subject",
    body: "shown words",
    timestamp: "2026-11-17T12:00:00.000Z",
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_external: false,
    ...overrides,
  };
}

describe("displayed_header", () => {
  it("describes the copy whose body is on screen", () => {
    expect(displayed_header(opened, [entry()])).toMatchObject({
      id: "m1",
      sender: "Thread Sender",
      sender_email: "thread@example.test",
      subject: "Thread subject",
      e2e_verified: false,
      e2e_sender_bound: false,
      e2e_details_sealed: false,
      sender_verification: undefined,
    });
  });

  it("shows a stronger verdict that arrives with the thread", () => {
    const plain: Opened = {
      ...opened,
      e2e_verified: false,
      e2e_sender_bound: false,
      e2e_details_sealed: false,
      sender_verification: undefined,
    };

    expect(
      displayed_header(plain, [
        entry({
          e2e_verified: true,
          e2e_sender_bound: true,
          e2e_details_sealed: true,
          sender_verification: "verified",
        }),
      ]),
    ).toMatchObject({
      e2e_verified: true,
      e2e_sender_bound: true,
      e2e_details_sealed: true,
      sender_verification: "verified",
    });
  });

  it.each<[string, DecryptedThreadMessage[]]>([
    ["the thread is still loading", []],
    ["only other messages are loaded", [entry({ id: "m2" })]],
    ["the payload is unavailable", [entry({ payload_unavailable: true })]],
    ["the body is empty", [entry({ body: "" })]],
    [
      "the body could not be opened",
      [entry({ body: RATCHET_UNDECRYPTABLE_SENTINEL })],
    ],
    ["the message is being sent", [entry({ is_sending: true })]],
    ["the entry is a draft", [entry({ item_type: "draft" })]],
  ])("leaves the opened message alone when %s", (_name, thread) => {
    expect(displayed_header(opened, thread)).toBe(opened);
  });

  it("keeps a failed signature the opened message recorded", () => {
    expect(
      displayed_header({ ...opened, sender_verification: "invalid" }, [
        entry({ sender_verification: "verified" }),
      ]).sender_verification,
    ).toBe("invalid");
  });

  it("keeps a sender notice the opened message recorded", () => {
    expect(
      displayed_header({ ...opened, sender_identity: "mismatch" }, [entry()])
        .sender_identity,
    ).toBe("mismatch");
  });

  it("keeps the known name when the entry has none for the same address", () => {
    expect(
      displayed_header(opened, [
        entry({ sender_name: "", sender_email: "item@example.test" }),
      ]).sender,
    ).toBe("Item Sender");
    expect(displayed_header(opened, [entry({ sender_name: "" })]).sender).toBe(
      "thread@example.test",
    );
  });

  it("keeps the opened sender when the entry has no address", () => {
    expect(
      displayed_header(opened, [entry({ sender_name: "", sender_email: "" })]),
    ).toMatchObject({
      sender: "Item Sender",
      sender_email: "item@example.test",
    });
  });
});
