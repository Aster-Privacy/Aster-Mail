//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";

import { describe, expect, it } from "vitest";

import {
  create_thread_partial_relay,
  pending_besides_opened,
  show_partial_thread,
} from "./thread_partial_relay";

function msg(id: string, minute: number): DecryptedThreadMessage {
  return {
    id,
    item_type: "received",
    sender_name: id,
    sender_email: `${id}@example.com`,
    subject: "Re: Having Issues",
    body: `body ${id}`,
    timestamp: new Date(Date.UTC(2026, 11, 1, 9, minute)).toISOString(),
    is_read: true,
    is_starred: false,
    is_deleted: false,
    is_trashed: false,
  } as DecryptedThreadMessage;
}

describe("thread partial relay", () => {
  it("replays the newest progress to a late listener and stops after detach", () => {
    const relay = create_thread_partial_relay();
    const seen: number[] = [];

    relay.report({ messages: [msg("a", 1)], pending: 3 });
    relay.report({ messages: [msg("a", 1), msg("b", 2)], pending: 2 });
    relay.attach((progress) => seen.push(progress.pending));
    relay.report({ messages: [msg("a", 1), msg("b", 2), msg("c", 3)], pending: 1 });
    relay.detach();
    relay.report({ messages: [], pending: 0 });

    expect(seen).toEqual([2, 1]);
  });

  it("does not count the opened message as a pending row", () => {
    const opened = msg("z", 9);

    expect(
      pending_besides_opened({ messages: [msg("a", 1)], pending: 3 }, opened.id),
    ).toBe(2);
    expect(
      pending_besides_opened({ messages: [msg("a", 1), opened], pending: 3 }, opened.id),
    ).toBe(3);
    expect(pending_besides_opened({ messages: [], pending: 0 }, opened.id)).toBe(0);
  });

  it("keeps the opened message on screen while earlier ones arrive", () => {
    const opened = msg("z", 9);
    const shown = show_partial_thread(
      [opened],
      { messages: [msg("b", 2), msg("a", 1)], pending: 1 },
      opened,
    );

    expect(shown.map((m) => m.id)).toEqual(["a", "b", "z"]);
  });
});
