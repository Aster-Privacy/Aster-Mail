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
import type { MailItem } from "@/services/api/mail";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  stale_marks: 0,
  acquires: [] as string[],
  forgets: 0,
}));

vi.mock("@/hooks/use_search/index_cache", () => ({
  mark_search_index_stale: () => {
    h.stale_marks += 1;
  },
  acquire_search_index: async (user: string) => {
    h.acquires.push(user);

    return null;
  },
}));

vi.mock("./sorted_listing", () => ({
  forget_sorted_listing: () => {
    h.forgets += 1;
  },
  track_mail_changes: () => {},
}));

import {
  INDEX_REFRESH_DEBOUNCE_MS,
  start_sorted_index_sync,
} from "./index_sync";
import {
  clear_session_patches,
  MAX_SESSION_PATCHES,
  record_flag_patch,
  with_session_flags,
} from "./session_flags";

import { MAIL_EVENTS } from "@/hooks/mail_events";

function mail(id: string, overrides: Partial<MailItem> = {}): MailItem {
  return { id, item_type: "received", ...overrides } as MailItem;
}

function fire(name: string, detail?: unknown) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

let stop: (() => void) | null = null;

beforeEach(() => {
  vi.useFakeTimers();
  clear_session_patches();
  h.stale_marks = 0;
  h.acquires = [];
  h.forgets = 0;
});

afterEach(() => {
  stop?.();
  stop = null;
  vi.useRealTimers();
});

describe("session flags", () => {
  it("applies the latest patch on top of the indexed flags", () => {
    record_flag_patch("m1", { is_trashed: true });
    record_flag_patch("m1", { is_read: true });

    expect(with_session_flags(mail("m1", { is_read: false }))).toMatchObject({
      is_trashed: true,
      is_read: true,
    });
    expect(with_session_flags(mail("m2", { is_read: false })).is_read).toBe(
      false,
    );
  });

  it("ignores updates without flags", () => {
    const item = mail("m1");

    record_flag_patch("m1", {});

    expect(with_session_flags(item)).toBe(item);
  });

  it("keeps at most MAX_SESSION_PATCHES, dropping the oldest", () => {
    for (let i = 0; i <= MAX_SESSION_PATCHES; i++) {
      record_flag_patch("m" + i, { is_read: true });
    }

    expect(with_session_flags(mail("m0", { is_read: false })).is_read).toBe(
      false,
    );
    expect(with_session_flags(mail("m1", { is_read: false })).is_read).toBe(
      true,
    );
  });
});

describe("start_sorted_index_sync", () => {
  it("refreshes the index once after a burst of new mail", async () => {
    stop = start_sorted_index_sync("me@example.test");

    fire(MAIL_EVENTS.EMAIL_RECEIVED);
    fire(MAIL_EVENTS.EMAIL_RECEIVED);
    fire(MAIL_EVENTS.MAIL_CHANGED);
    await vi.advanceTimersByTimeAsync(INDEX_REFRESH_DEBOUNCE_MS + 10);

    expect(h.stale_marks).toBe(1);
    expect(h.acquires).toEqual(["me@example.test"]);
  });

  it("stops listening once every subscriber left", async () => {
    const first = start_sorted_index_sync("me@example.test");
    const second = start_sorted_index_sync("me@example.test");

    first();
    fire(MAIL_EVENTS.EMAIL_RECEIVED);
    await vi.advanceTimersByTimeAsync(INDEX_REFRESH_DEBOUNCE_MS + 10);
    expect(h.acquires).toEqual(["me@example.test"]);

    second();
    fire(MAIL_EVENTS.EMAIL_RECEIVED);
    await vi.advanceTimersByTimeAsync(INDEX_REFRESH_DEBOUNCE_MS + 10);

    expect(h.acquires).toEqual(["me@example.test"]);
  });

  it("forgets another account's patches", () => {
    stop = start_sorted_index_sync("one@example.test");
    record_flag_patch("m1", { is_trashed: true });
    stop();

    stop = start_sorted_index_sync("two@example.test");

    expect(with_session_flags(mail("m1")).is_trashed).toBeUndefined();
  });
});
