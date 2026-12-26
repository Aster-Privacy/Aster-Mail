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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const CURRENT = "aster_icon_cache_v12";
const RETIRED = "aster_icon_cache_v11";

async function load_icon_cache() {
  vi.resetModules();

  return import("./icon_cache");
}

describe("icon cache", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts a new cache version for the sharper sender pictures", async () => {
    const cache = await load_icon_cache();

    expect(cache.ICON_CACHE_STORAGE_KEY).toBe(CURRENT);
    expect(cache.RETIRED_ICON_CACHE_STORAGE_KEYS).toContain(RETIRED);
  });

  it("drops results saved by the previous version as soon as it loads", async () => {
    localStorage.setItem(
      RETIRED,
      JSON.stringify({
        "shop.example": { status: "fail", ts: Date.now() },
        "bank.example": { status: "ok", ts: Date.now() },
      }),
    );

    const cache = await load_icon_cache();

    expect(localStorage.getItem(RETIRED)).toBeNull();
    expect(cache.is_icon_failed("shop.example")).toBe(false);
  });

  it("retries a logo that failed without a server time after a few minutes", async () => {
    const cache = await load_icon_cache();

    cache.mark_icon_failed("shop.example");
    expect(cache.is_icon_failed("shop.example")).toBe(true);
    vi.advanceTimersByTime(6 * 60 * 1000);

    expect(cache.is_icon_failed("shop.example")).toBe(false);
  });

  it("forgets every sender domain when it is cleared", async () => {
    localStorage.setItem(
      RETIRED,
      JSON.stringify({ "old.example": { status: "ok", ts: Date.now() } }),
    );

    const cache = await load_icon_cache();

    cache.mark_icon_failed("bank.example");
    cache.mark_icon_ok("clinic.example");
    vi.advanceTimersByTime(1500);

    expect(localStorage.getItem(CURRENT)).toContain("bank.example");

    cache.clear_icon_cache();

    expect(localStorage.getItem(CURRENT)).toBeNull();
    expect(localStorage.getItem(RETIRED)).toBeNull();
    expect(cache.is_icon_failed("bank.example")).toBe(false);
  });

  it("does not write the domains back from a pending flush", async () => {
    const cache = await load_icon_cache();

    cache.mark_icon_failed("bank.example");
    cache.clear_icon_cache();
    vi.advanceTimersByTime(5000);

    expect(localStorage.getItem(CURRENT)).toBeNull();
  });

  it("starts empty in the next session after a clear", async () => {
    const first = await load_icon_cache();

    first.mark_icon_failed("bank.example");
    vi.advanceTimersByTime(1500);
    first.clear_icon_cache();

    const second = await load_icon_cache();

    expect(second.is_icon_failed("bank.example")).toBe(false);
  });

  it("retries a failed domain after its retry time in the same session", async () => {
    const cache = await load_icon_cache();

    cache.mark_icon_failed("slow.example", 15 * 60 * 1000);
    expect(cache.is_icon_failed("slow.example")).toBe(true);

    vi.advanceTimersByTime(15 * 60 * 1000 + 1);

    expect(cache.is_icon_failed("slow.example")).toBe(false);
  });

  it("expires a failed domain after six hours without a retry time", async () => {
    const cache = await load_icon_cache();

    cache.mark_icon_failed("gone.example");
    vi.advanceTimersByTime(6 * 60 * 60 * 1000 + 1);

    expect(cache.is_icon_failed("gone.example")).toBe(false);
  });
});
