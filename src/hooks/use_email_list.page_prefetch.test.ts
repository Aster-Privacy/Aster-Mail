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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";

import type { InboxEmail } from "@/types/email";

import { prefetch_list_page, page_cache_fresh } from "@/hooks/use_email_list";

function row(id: string): InboxEmail {
  return { id } as InboxEmail;
}

describe("page_cache_fresh", () => {
  it("expires a normal entry after twenty seconds", () => {
    expect(page_cache_fresh({ time: 0 }, 19_999)).toBe(true);
    expect(page_cache_fresh({ time: 0 }, 20_000)).toBe(false);
  });

  it("keeps a prefetched entry longer", () => {
    expect(page_cache_fresh({ time: 0, prefetched: true }, 60_000)).toBe(true);
    expect(page_cache_fresh({ time: 0, prefetched: true }, 90_000)).toBe(false);
  });
});

describe("prefetch_list_page", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("builds a settled page state from the next page", async () => {
    const load = vi.fn().mockResolvedValue({
      emails: [row("a"), row("b")],
      total: 120,
      has_more: true,
      raw_consumed: 2,
    });
    const pending = prefetch_list_page({
      signal: new AbortController().signal,
      offset: 50,
      carried_total: 100,
      load,
    });

    await vi.advanceTimersByTimeAsync(500);
    const result = await pending;

    expect(load).toHaveBeenCalledTimes(1);
    expect(result?.raw_consumed).toBe(2);
    expect(result?.state.emails.map((e) => e.id)).toEqual(["a", "b"]);
    expect(result?.state.total_messages).toBe(120);
    expect(result?.state.has_more).toBe(true);
    expect(result?.state.is_loading).toBe(false);
  });

  it("carries the known total when the server omits it", async () => {
    const load = vi.fn().mockResolvedValue({
      emails: [row("a")],
      total: -1,
      has_more: false,
      raw_consumed: 1,
    });
    const pending = prefetch_list_page({
      signal: new AbortController().signal,
      offset: 50,
      carried_total: 77,
      load,
    });

    await vi.advanceTimersByTimeAsync(500);

    expect((await pending)?.state.total_messages).toBe(77);
  });

  it("does not fetch when aborted before the delay ends", async () => {
    const controller = new AbortController();
    const load = vi.fn();
    const pending = prefetch_list_page({
      signal: controller.signal,
      offset: 50,
      carried_total: 0,
      load,
    });

    controller.abort();
    await vi.advanceTimersByTimeAsync(500);

    expect(await pending).toBeNull();
    expect(load).not.toHaveBeenCalled();
  });

  it("drops a result that lands after an abort", async () => {
    const controller = new AbortController();
    const load = vi.fn().mockImplementation(async () => {
      controller.abort();

      return { emails: [row("a")], total: 5, has_more: false, raw_consumed: 1 };
    });
    const pending = prefetch_list_page({
      signal: controller.signal,
      offset: 50,
      carried_total: 0,
      load,
    });

    await vi.advanceTimersByTimeAsync(500);

    expect(await pending).toBeNull();
  });

  it("returns null when the load fails", async () => {
    const pending = prefetch_list_page({
      signal: new AbortController().signal,
      offset: 50,
      carried_total: 0,
      load: () => Promise.reject(new Error("offline")),
    });

    await vi.advanceTimersByTimeAsync(500);

    expect(await pending).toBeNull();
  });
});
