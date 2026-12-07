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
import type {
  SubscriptionEventCache,
  SubscriptionEventFetcher,
} from "@/services/calendar/subscription_event_loader";

import { useEffect, useMemo, useState } from "react";

import {
  expand_subscription_events,
  read_subscriptions,
  try_fetch_subscription_events,
  with_subscription_colors,
} from "@/services/calendar/subscriptions";
import {
  SUBSCRIPTION_MAX_RETRIES,
  cached_subscription_events,
  load_subscription_events,
  next_subscription_check,
  retry_delay_ms,
  subscription_cache_key,
} from "@/services/calendar/subscription_event_loader";

export const SUBSCRIPTION_CHECK_INTERVAL_MS = 60 * 1000;

const shared_cache: SubscriptionEventCache = new Map();
const in_flight = new Map<string, Promise<DecryptedCalendarEvent[] | null>>();

export function clear_desktop_subscription_cache(): void {
  shared_cache.clear();
  in_flight.clear();
}

function shared_fetcher(account_id: string): SubscriptionEventFetcher {
  return (subscription) => {
    const key = subscription_cache_key(account_id, subscription);
    const pending = in_flight.get(key);

    if (pending) return pending;

    const request = try_fetch_subscription_events(subscription).finally(() =>
      in_flight.delete(key),
    );

    in_flight.set(key, request);

    return request;
  };
}

interface SubscriptionOptions {
  enabled: boolean;
  account_id: string | null;
  subscriptions: unknown;
  range_start: Date;
  range_end: Date;
}

interface DesktopSubscriptions {
  events: DecryptedCalendarEvent[];
  subscriptions: IcsSubscription[];
  has_any: boolean;
}

export function use_desktop_subscriptions({
  enabled,
  account_id,
  subscriptions: raw_subscriptions,
  range_start,
  range_end,
}: SubscriptionOptions): DesktopSubscriptions {
  const raw_key = JSON.stringify(raw_subscriptions ?? null);
  const subscriptions = useMemo(
    () => read_subscriptions(raw_subscriptions),
    [raw_key],
  );
  const shown = useMemo(
    () => subscriptions.filter((subscription) => subscription.hidden !== true),
    [subscriptions],
  );
  const fetch_key = JSON.stringify(
    shown.map((subscription) => [subscription.id, subscription.url]),
  );
  const color_key = JSON.stringify(
    subscriptions.map((subscription) => [
      subscription.id,
      subscription.color,
      subscription.hidden === true,
    ]),
  );
  const is_active = enabled && !!account_id && shown.length > 0;
  const [raw_events, set_raw_events] = useState<DecryptedCalendarEvent[]>(() =>
    is_active && account_id
      ? cached_subscription_events(account_id, shown, shared_cache)
      : [],
  );

  useEffect(() => {
    if (!is_active || !account_id) {
      set_raw_events([]);

      return;
    }

    const targets = shown;
    const fetcher = shared_fetcher(account_id);
    let cancelled = false;
    let running = false;
    let attempt = 0;
    let retry_timer: number | null = null;

    set_raw_events(
      cached_subscription_events(account_id, targets, shared_cache),
    );

    const run = async (retry_failed: boolean) => {
      if (running || cancelled) return;
      running = true;

      try {
        const result = await load_subscription_events(
          targets,
          shared_cache,
          fetcher,
          {
            account_id,
            now: Date.now(),
            retry_failed,
            is_cancelled: () => cancelled,
          },
        );

        if (!result || cancelled) return;
        set_raw_events(result.events);
        if (result.fetched === 0) return;
        if (retry_timer !== null) {
          window.clearTimeout(retry_timer);
          retry_timer = null;
        }
        if (result.failed_ids.length === 0) {
          attempt = 0;

          return;
        }
        if (attempt >= SUBSCRIPTION_MAX_RETRIES) return;

        const delay = retry_delay_ms(attempt);

        attempt += 1;
        retry_timer = window.setTimeout(() => {
          retry_timer = null;
          void run(true);
        }, delay);
      } finally {
        running = false;
      }
    };

    const check_due = () => {
      if (document.visibilityState !== "visible") return;
      if (
        Date.now() >= next_subscription_check(account_id, targets, shared_cache)
      ) {
        void run(false);
      }
    };

    void run(false);

    const interval = window.setInterval(
      check_due,
      SUBSCRIPTION_CHECK_INTERVAL_MS,
    );

    document.addEventListener("visibilitychange", check_due);
    window.addEventListener("focus", check_due);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      if (retry_timer !== null) window.clearTimeout(retry_timer);
      document.removeEventListener("visibilitychange", check_due);
      window.removeEventListener("focus", check_due);
    };
  }, [is_active, account_id, fetch_key]);

  const colored = useMemo(
    () => with_subscription_colors(raw_events, subscriptions),
    [raw_events, color_key],
  );
  const events = useMemo(
    () => expand_subscription_events(colored, range_start, range_end),
    [colored, range_start, range_end],
  );

  return { events, subscriptions, has_any: is_active };
}
