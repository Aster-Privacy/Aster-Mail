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

import { describe, it, expect, vi, beforeEach } from "vitest";
import { createElement, act, useState } from "react";
import { createRoot } from "react-dom/client";

const h = vi.hoisted(() => ({ fetch_thread: vi.fn() }));

vi.mock("@/services/thread_service", () => ({
  fetch_and_decrypt_thread_messages: h.fetch_thread,
}));

import { use_thread_older_pages } from "./use_thread_older_pages";

function message(id: string, minute: number): DecryptedThreadMessage {
  return {
    id,
    timestamp: new Date(Date.UTC(2026, 0, 1, 0, minute)).toISOString(),
  } as DecryptedThreadMessage;
}

type Pages = ReturnType<typeof use_thread_older_pages>;

function render_pages(initial: DecryptedThreadMessage[]) {
  let pages!: Pages;
  let messages!: DecryptedThreadMessage[];

  function Harness() {
    const [list, set_list] = useState(initial);

    messages = list;
    pages = use_thread_older_pages({
      email_id: "m-60",
      thread_token: "thread-1",
      our_email: "me@example.com",
      is_trashed: false,
      is_spam: false,
      set_thread_messages: set_list,
    });

    return null;
  }

  act(() => {
    createRoot(document.createElement("div")).render(createElement(Harness));
  });

  return { pages: () => pages, messages: () => messages };
}

async function flush(): Promise<void> {
  for (let turn = 0; turn < 4; turn += 1) {
    await act(async () => {
      await Promise.resolve();
      await new Promise((r) => setTimeout(r, 0));
    });
  }
}

describe("use_thread_older_pages", () => {
  beforeEach(() => {
    h.fetch_thread.mockReset();
  });

  it("prepends the older page before the newest messages without duplicates", async () => {
    const view = render_pages([message("m-3", 3), message("m-4", 4)]);

    act(() => view.pages().note_newest_page("c-3", "m-60"));
    expect(view.pages().has_older_messages).toBe(true);

    h.fetch_thread.mockResolvedValueOnce({
      messages: [message("m-1", 1), message("m-2", 2), message("m-3", 3)],
      thread_data: { messages: [] },
      truncated: false,
      older_cursor: null,
    });

    await act(async () => {
      await view.pages().load_older_messages();
    });
    await flush();

    expect(h.fetch_thread).toHaveBeenCalledWith("thread-1", "me@example.com", {
      is_trashed: false,
      is_spam: false,
      before: "c-3",
    });
    expect(view.messages().map((m) => m.id)).toEqual([
      "m-1",
      "m-2",
      "m-3",
      "m-4",
    ]);
    expect(view.pages().has_older_messages).toBe(false);
  });

  it("fetches a cursor once even when asked again", async () => {
    const view = render_pages([message("m-3", 3)]);

    act(() => view.pages().note_newest_page("c-3", "m-60"));

    let resolve_page!: (value: unknown) => void;

    h.fetch_thread.mockReturnValue(
      new Promise((resolve) => {
        resolve_page = resolve;
      }),
    );

    await act(async () => {
      void view.pages().load_older_messages();
      void view.pages().load_older_messages();
    });

    resolve_page({
      messages: [message("m-2", 2)],
      thread_data: { messages: [] },
      truncated: false,
      older_cursor: "c-3",
    });
    await flush();

    await act(async () => {
      await view.pages().load_older_messages();
    });
    await flush();

    expect(h.fetch_thread).toHaveBeenCalledTimes(1);
    expect(view.messages().map((m) => m.id)).toEqual(["m-2", "m-3"]);
  });

  it("does not move the cursor back once older pages are loaded", async () => {
    const view = render_pages([message("m-3", 3)]);

    act(() => view.pages().note_newest_page("c-3", "m-60"));
    h.fetch_thread.mockResolvedValueOnce({
      messages: [message("m-2", 2)],
      thread_data: { messages: [] },
      truncated: false,
      older_cursor: "c-2",
    });
    await act(async () => {
      await view.pages().load_older_messages();
    });
    await flush();

    act(() => view.pages().note_newest_page("c-3", "m-60"));

    h.fetch_thread.mockResolvedValueOnce({
      messages: [message("m-1", 1)],
      thread_data: { messages: [] },
      truncated: false,
      older_cursor: null,
    });
    await act(async () => {
      await view.pages().load_older_messages();
    });
    await flush();

    expect(h.fetch_thread).toHaveBeenLastCalledWith(
      "thread-1",
      "me@example.com",
      { is_trashed: false, is_spam: false, before: "c-2" },
    );
    expect(view.messages().map((m) => m.id)).toEqual(["m-1", "m-2", "m-3"]);
  });

  it("ignores a newest page that belongs to another email", () => {
    const view = render_pages([message("m-3", 3)]);

    act(() => view.pages().note_newest_page("c-3", "other"));
    expect(view.pages().has_older_messages).toBe(false);
  });
});
