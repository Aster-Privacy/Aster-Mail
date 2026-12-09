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
import { describe, expect, it } from "vitest";

import { thread_messages_query } from "./api/mail_threads";
import {
  THREAD_PAGE_SIZE,
  create_older_page_gate,
  has_new_server_message,
  merge_older_page,
  older_cursor_from_response,
  retain_older_messages,
} from "./thread_older_pages";

function msg(id: string, minute: number, extra: { is_sending?: boolean } = {}) {
  return {
    id,
    timestamp: new Date(Date.UTC(2026, 0, 1, 0, minute)).toISOString(),
    ...extra,
  };
}

describe("thread_messages_query", () => {
  it("asks for the newest page of 50 when a thread opens", () => {
    expect(
      thread_messages_query({
        newest_first: true,
        page_size: THREAD_PAGE_SIZE,
      }),
    ).toBe("?newest_first=true&limit=50");
  });

  it("passes the older cursor as before", () => {
    const query = new URLSearchParams(
      thread_messages_query({
        is_trashed: true,
        newest_first: true,
        page_size: THREAD_PAGE_SIZE,
        before: "2026-01-01T00:00:00+00:00|m-1",
      }).slice(1),
    );

    expect(query.get("is_trashed")).toBe("true");
    expect(query.get("newest_first")).toBe("true");
    expect(query.get("limit")).toBe("50");
    expect(query.get("before")).toBe("2026-01-01T00:00:00+00:00|m-1");
  });

  it("keeps the old request when paging is not asked for", () => {
    expect(thread_messages_query()).toBe("");
    expect(thread_messages_query({ is_spam: true, before: "x|y" })).toBe(
      "?is_spam=true",
    );
  });
});

describe("older_cursor_from_response", () => {
  it("returns the cursor when it points at the oldest message on the page", () => {
    expect(
      older_cursor_from_response({
        messages: [{ id: "m-51" }, { id: "m-52" }],
        has_more: true,
        next_cursor: "2026-01-01T00:51:00+00:00|m-51",
      }),
    ).toBe("2026-01-01T00:51:00+00:00|m-51");
  });

  it("ignores a forward cursor from a server that does not page backward", () => {
    expect(
      older_cursor_from_response({
        messages: [{ id: "m-1" }, { id: "m-50" }],
        has_more: true,
        next_cursor: "2026-01-01T00:50:00+00:00|m-50",
      }),
    ).toBeNull();
  });

  it("returns nothing when no older messages remain", () => {
    expect(
      older_cursor_from_response({
        messages: [{ id: "m-1" }],
        has_more: false,
        next_cursor: null,
      }),
    ).toBeNull();
    expect(older_cursor_from_response({ messages: [] })).toBeNull();
  });
});

describe("merge_older_page", () => {
  it("prepends an older page in order without duplicating messages", () => {
    const current = [msg("m-3", 3), msg("m-4", 4), msg("m-5", 5)];
    const older = [msg("m-1", 1), msg("m-2", 2), msg("m-3", 3)];

    expect(merge_older_page(current, older).map((m) => m.id)).toEqual([
      "m-1",
      "m-2",
      "m-3",
      "m-4",
      "m-5",
    ]);
  });

  it("returns the same list when the page adds nothing new", () => {
    const current = [msg("m-1", 1), msg("m-2", 2)];

    expect(merge_older_page(current, [msg("m-1", 1)])).toBe(current);
  });
});

describe("create_older_page_gate", () => {
  it("never lets the same cursor be fetched twice", () => {
    const gate = create_older_page_gate();

    expect(gate.claim("c-1")).toBe(true);
    expect(gate.claim("c-1")).toBe(false);
    expect(gate.claim("c-2")).toBe(true);
    expect(gate.claim(null)).toBe(false);
    expect(gate.claim("")).toBe(false);
  });

  it("lets a failed cursor be tried again by a new click", () => {
    const gate = create_older_page_gate();

    gate.claim("c-1");
    gate.release("c-1");
    expect(gate.claim("c-1")).toBe(true);
  });
});

describe("retain_older_messages", () => {
  it("keeps loaded older messages when the newest page refreshes", () => {
    const previous = [
      msg("m-1", 1),
      msg("m-2", 2),
      msg("m-3", 3),
      msg("m-4", 4),
      msg("m-5", 5, { is_sending: true }),
    ];
    const newest_page = [msg("m-4", 4), msg("m-5", 5), msg("m-6", 6)];

    expect(
      retain_older_messages(previous, newest_page).map((m) => m.id),
    ).toEqual(["m-1", "m-2", "m-3", "m-4", "m-5", "m-6"]);
  });
});

describe("has_new_server_message", () => {
  it("notices a new reply even when the page size stays the same", () => {
    const previous = [
      msg("m-2", 2),
      msg("m-3", 3),
      msg("local", 4, { is_sending: true }),
    ];

    expect(
      has_new_server_message(previous, [msg("m-3", 3), msg("m-4", 4)]),
    ).toBe(true);
    expect(
      has_new_server_message(previous, [msg("m-2", 2), msg("m-3", 3)]),
    ).toBe(false);
  });
});
