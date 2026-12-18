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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  enabled: true,
  total: 4,
  fail: false,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { sidebar_spam_unread_count: h.enabled },
  }),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: vi.fn(async () =>
    h.fail
      ? { error: "offline" }
      : { data: { items: [], total: h.total, has_more: false } },
  ),
}));

import {
  use_spam_unread_count,
  SPAM_UNREAD_REFRESH_MS,
} from "./use_spam_unread_count";

import { list_mail_items } from "@/services/api/mail";
import { MAIL_EVENTS, mail_event_bus } from "@/hooks/mail_events";

let root: Root | null = null;
const seen: (number | null)[] = [];

function Probe({ spam_total }: { spam_total: number }) {
  seen.push(use_spam_unread_count(spam_total));

  return null;
}

async function mount(spam_total = 10) {
  root = createRoot(document.createElement("div"));
  await act(async () => {
    root!.render(<Probe spam_total={spam_total} />);
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  seen.length = 0;
  h.enabled = true;
  h.total = 4;
  h.fail = false;
  vi.mocked(list_mail_items).mockClear();
});

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  vi.useRealTimers();
});

describe("use_spam_unread_count", () => {
  it("asks for one unread Spam item and uses the total", async () => {
    await mount();

    expect(vi.mocked(list_mail_items)).toHaveBeenCalledWith({
      is_spam: true,
      is_trashed: false,
      is_read: false,
      limit: 1,
      include_envelope: false,
    });
    expect(seen.at(-1)).toBe(4);
  });

  it("asks for nothing when the setting is off", async () => {
    h.enabled = false;
    await mount();

    expect(vi.mocked(list_mail_items)).not.toHaveBeenCalled();
    expect(seen.at(-1)).toBeNull();
  });

  it("refreshes when the Spam total changes", async () => {
    await mount(10);
    h.total = 5;
    await act(async () => {
      root!.render(<Probe spam_total={11} />);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
    });

    expect(seen.at(-1)).toBe(5);
  });

  it("refreshes once after a burst of read changes", async () => {
    await mount();
    vi.mocked(list_mail_items).mockClear();
    h.total = 1;

    await act(async () => {
      mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        id: "a",
        is_read: true,
      });
      mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        id: "b",
        is_read: true,
      });
      mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEMS_REMOVED, { ids: ["c"] });
      await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
    });

    expect(vi.mocked(list_mail_items)).toHaveBeenCalledTimes(1);
    expect(seen.at(-1)).toBe(1);
  });

  it("ignores updates that cannot change the count", async () => {
    await mount();
    vi.mocked(list_mail_items).mockClear();

    await act(async () => {
      mail_event_bus.emit(MAIL_EVENTS.MAIL_ITEM_UPDATED, {
        id: "a",
        is_starred: true,
      });
      await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
    });

    expect(vi.mocked(list_mail_items)).not.toHaveBeenCalled();
  });

  it("keeps the last count when a refresh fails", async () => {
    await mount(10);
    h.fail = true;
    await act(async () => {
      root!.render(<Probe spam_total={11} />);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
    });

    expect(seen.at(-1)).toBe(4);
  });

  it("never shows a negative count", async () => {
    h.total = -1;
    await mount();

    expect(seen.at(-1)).toBeNull();
  });

  it("refreshes on a soft refresh, stale stats and new mail", async () => {
    await mount();

    for (const event of [
      MAIL_EVENTS.MAIL_SOFT_REFRESH,
      MAIL_EVENTS.MAIL_STATS_STALE,
      MAIL_EVENTS.EMAIL_RECEIVED,
    ]) {
      vi.mocked(list_mail_items).mockClear();
      await act(async () => {
        window.dispatchEvent(new CustomEvent(event));
        await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
      });

      expect(vi.mocked(list_mail_items)).toHaveBeenCalledTimes(1);
    }
  });

  it("drops the old count and reloads when another account signs in", async () => {
    await mount();
    h.total = 9;
    let during: number | null | undefined;

    await act(async () => {
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.AUTH_READY));
    });
    during = seen.at(-1);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SPAM_UNREAD_REFRESH_MS + 10);
    });

    expect(during).toBeNull();
    expect(seen.at(-1)).toBe(9);
  });
});
