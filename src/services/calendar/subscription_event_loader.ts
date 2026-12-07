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

export const SUBSCRIPTION_REFRESH_MS = 15 * 60 * 1000;
export const SUBSCRIPTION_RETRY_BASE_MS = 15_000;
export const SUBSCRIPTION_RETRY_MAX_MS = 5 * 60 * 1000;
export const SUBSCRIPTION_MAX_RETRIES = 8;

export interface SubscriptionCacheEntry {
  events: DecryptedCalendarEvent[];
  checked_at: number;
  ok: boolean;
}

export type SubscriptionEventCache = Map<string, SubscriptionCacheEntry>;

export type SubscriptionEventFetcher = (
  subscription: IcsSubscription,
) => Promise<DecryptedCalendarEvent[] | null>;

export interface SubscriptionLoadOptions {
  account_id: string;
  now: number;
  max_age_ms?: number;
  retry_failed?: boolean;
  is_cancelled?: () => boolean;
}

export interface SubscriptionLoadResult {
  events: DecryptedCalendarEvent[];
  failed_ids: string[];
  fetched: number;
}

export function subscription_cache_key(
  account_id: string,
  subscription: Pick<IcsSubscription, "id" | "url">,
): string {
  return `${account_id}\n${subscription.id}\n${subscription.url}`;
}

export function cached_subscription_events(
  account_id: string,
  subscriptions: IcsSubscription[],
  cache: SubscriptionEventCache,
): DecryptedCalendarEvent[] {
  return subscriptions.flatMap(
    (subscription) =>
      cache.get(subscription_cache_key(account_id, subscription))?.events ?? [],
  );
}

export function is_subscription_due(
  entry: SubscriptionCacheEntry | undefined,
  now: number,
  max_age_ms: number,
  retry_failed: boolean,
): boolean {
  if (!entry) return true;
  if (retry_failed && !entry.ok) return true;

  return now - entry.checked_at >= max_age_ms;
}

export function next_subscription_check(
  account_id: string,
  subscriptions: IcsSubscription[],
  cache: SubscriptionEventCache,
  max_age_ms: number = SUBSCRIPTION_REFRESH_MS,
): number {
  let next = Number.POSITIVE_INFINITY;

  for (const subscription of subscriptions) {
    const entry = cache.get(subscription_cache_key(account_id, subscription));

    if (!entry) return 0;
    next = Math.min(next, entry.checked_at + max_age_ms);
  }

  return next;
}

export function retry_delay_ms(attempt: number): number {
  return Math.min(
    SUBSCRIPTION_RETRY_BASE_MS * 2 ** attempt,
    SUBSCRIPTION_RETRY_MAX_MS,
  );
}

export async function load_subscription_events(
  subscriptions: IcsSubscription[],
  cache: SubscriptionEventCache,
  fetcher: SubscriptionEventFetcher,
  options: SubscriptionLoadOptions,
): Promise<SubscriptionLoadResult | null> {
  const {
    account_id,
    now,
    max_age_ms = SUBSCRIPTION_REFRESH_MS,
    retry_failed = false,
    is_cancelled = () => false,
  } = options;
  const wanted = new Set(
    subscriptions.map((subscription) =>
      subscription_cache_key(account_id, subscription),
    ),
  );

  for (const key of [...cache.keys()]) {
    if (!wanted.has(key)) cache.delete(key);
  }

  const failed_ids: string[] = [];
  let fetched = 0;

  for (const subscription of subscriptions) {
    const key = subscription_cache_key(account_id, subscription);
    const entry = cache.get(key);

    if (!is_subscription_due(entry, now, max_age_ms, retry_failed)) {
      if (entry && !entry.ok) failed_ids.push(subscription.id);
      continue;
    }

    let events: DecryptedCalendarEvent[] | null = null;

    fetched += 1;
    try {
      events = await fetcher(subscription);
    } catch {
      events = null;
    }

    if (events === null) {
      failed_ids.push(subscription.id);
      cache.set(key, {
        events: entry?.events ?? [],
        checked_at: now,
        ok: false,
      });
    } else {
      cache.set(key, { events, checked_at: now, ok: true });
    }

    if (is_cancelled()) return null;
  }

  return {
    events: cached_subscription_events(account_id, subscriptions, cache),
    failed_ids,
    fetched,
  };
}
