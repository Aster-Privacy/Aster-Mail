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
import type { DecryptedCalendarEvent } from "@/types/calendar";
import type { IcsSubscription } from "@/services/calendar/subscriptions";

import { describe, expect, it, vi } from "vitest";

import {
  SUBSCRIPTION_REFRESH_MS,
  SUBSCRIPTION_RETRY_MAX_MS,
  cached_subscription_events,
  load_subscription_events,
  next_subscription_check,
  retry_delay_ms,
  subscription_cache_key,
  type SubscriptionEventCache,
} from "@/services/calendar/subscription_event_loader";

const A: IcsSubscription = {
  id: "a",
  url: "https://example.org/a.ics",
  name: "A",
  color: "#039be5",
};
const B: IcsSubscription = {
  id: "b",
  url: "https://example.org/b.ics",
  name: "B",
  color: "#f4511e",
};

function event(id: string): DecryptedCalendarEvent {
  return { id } as DecryptedCalendarEvent;
}

describe("load_subscription_events", () => {
  it("fetches each feed once and serves the cache while it is fresh", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi.fn(async (subscription: IcsSubscription) => [
      event(`${subscription.id}_1`),
    ]);

    const first = await load_subscription_events([A, B], cache, fetcher, {
      account_id: "acct",
      now: 1_000,
    });
    const second = await load_subscription_events([A, B], cache, fetcher, {
      account_id: "acct",
      now: 1_000 + SUBSCRIPTION_REFRESH_MS - 1,
    });

    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(first?.events.map((entry) => entry.id)).toEqual(["a_1", "b_1"]);
    expect(second?.fetched).toBe(0);
    expect(second?.events.map((entry) => entry.id)).toEqual(["a_1", "b_1"]);
  });

  it("refetches a feed once the refresh interval has passed", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi.fn(async () => [event("x")]);

    await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: 0,
    });
    await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: SUBSCRIPTION_REFRESH_MS,
    });

    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("keeps the last good events when a refresh fails", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi
      .fn<
        (
          subscription: IcsSubscription,
        ) => Promise<DecryptedCalendarEvent[] | null>
      >()
      .mockResolvedValueOnce([event("kept")])
      .mockResolvedValueOnce(null);

    await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: 0,
    });
    const result = await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: SUBSCRIPTION_REFRESH_MS,
    });

    expect(result?.failed_ids).toEqual(["a"]);
    expect(result?.events.map((entry) => entry.id)).toEqual(["kept"]);
  });

  it("isolates one failing feed from the others", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi.fn(async (subscription: IcsSubscription) => {
      if (subscription.id === "a") throw new Error("offline");

      return [event("b_1")];
    });
    const result = await load_subscription_events([A, B], cache, fetcher, {
      account_id: "acct",
      now: 0,
    });

    expect(result?.failed_ids).toEqual(["a"]);
    expect(result?.events.map((entry) => entry.id)).toEqual(["b_1"]);
  });

  it("waits for the interval after a failure unless a retry is asked for", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi.fn(async () => null);

    await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: 0,
    });
    const idle = await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: 10,
    });
    const retried = await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: 20,
      retry_failed: true,
    });

    expect(idle?.fetched).toBe(0);
    expect(idle?.failed_ids).toEqual(["a"]);
    expect(retried?.fetched).toBe(1);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("drops removed subscriptions and other accounts from the cache", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi.fn(async () => [event("x")]);

    await load_subscription_events([A, B], cache, fetcher, {
      account_id: "acct",
      now: 0,
    });
    await load_subscription_events([A], cache, fetcher, {
      account_id: "other",
      now: 0,
    });

    expect([...cache.keys()]).toEqual([subscription_cache_key("other", A)]);
  });

  it("refetches when a subscription URL changes", async () => {
    const cache: SubscriptionEventCache = new Map();
    const fetcher = vi.fn(async () => [event("x")]);

    await load_subscription_events([A], cache, fetcher, {
      account_id: "acct",
      now: 0,
    });
    await load_subscription_events(
      [{ ...A, url: "https://example.org/moved.ics" }],
      cache,
      fetcher,
      { account_id: "acct", now: 1 },
    );

    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("keeps a finished fetch in the cache when the caller cancels", async () => {
    const cache: SubscriptionEventCache = new Map();
    const result = await load_subscription_events(
      [A],
      cache,
      async () => [event("x")],
      { account_id: "acct", now: 0, is_cancelled: () => true },
    );

    expect(result).toBeNull();
    expect(cached_subscription_events("acct", [A], cache)).toHaveLength(1);
  });
});

describe("scheduling", () => {
  it("is due at once for an uncached feed and later for a cached one", async () => {
    const cache: SubscriptionEventCache = new Map();

    expect(next_subscription_check("acct", [A], cache)).toBe(0);
    await load_subscription_events([A], cache, async () => [], {
      account_id: "acct",
      now: 500,
    });
    expect(next_subscription_check("acct", [A], cache)).toBe(
      500 + SUBSCRIPTION_REFRESH_MS,
    );
  });

  it("backs off retries up to a cap", () => {
    expect(retry_delay_ms(0)).toBe(15_000);
    expect(retry_delay_ms(1)).toBe(30_000);
    expect(retry_delay_ms(10)).toBe(SUBSCRIPTION_RETRY_MAX_MS);
  });
});
