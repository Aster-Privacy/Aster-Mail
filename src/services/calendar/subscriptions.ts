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

import { parse_ics_events } from "@/services/calendar/ics_file";
import { expand_events } from "@/services/calendar/recurrence";
import { fetch_subscription_feed } from "@/services/calendar/subscription_feed";

export const SUBSCRIPTION_EVENT_PREFIX = "subscription-";
export const SUBSCRIPTION_CALENDAR_PREFIX = "__subscription_";
export const SUBSCRIPTION_EXPANSION_BUDGET = 400_000;
export const MAX_SUBSCRIPTION_RECURRING_EVENTS = 500;
export const MAX_PANEL_SUBSCRIPTIONS = 50;

const SUBSCRIPTION_COLOR_PATTERN = /^#[0-9a-f]{3,8}$/i;
const SUBSCRIPTION_FALLBACK_COLOR = "#6366f1";
const MAX_SUBSCRIPTION_FIELD_LENGTH = 2048;

export interface IcsSubscription {
  id: string;
  url: string;
  name: string;
  color: string;
  hidden?: boolean;
}

function bounded_string(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= MAX_SUBSCRIPTION_FIELD_LENGTH
  );
}

export function read_subscriptions(raw: unknown): IcsSubscription[] {
  if (!Array.isArray(raw)) return [];

  const seen = new Set<string>();
  const result: IcsSubscription[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;

    const record = entry as Record<string, unknown>;

    if (!bounded_string(record.id) || !bounded_string(record.url)) continue;
    if (seen.has(record.id)) continue;
    seen.add(record.id);
    result.push({
      id: record.id,
      url: record.url,
      name: typeof record.name === "string" ? record.name : "",
      color: typeof record.color === "string" ? record.color : "",
      hidden: record.hidden === true,
    });
    if (result.length >= MAX_PANEL_SUBSCRIPTIONS) break;
  }

  return result;
}

export function visible_subscriptions(raw: unknown): IcsSubscription[] {
  return read_subscriptions(raw).filter(
    (subscription) => subscription.hidden !== true,
  );
}

export function subscription_color(subscription: { color: string }): string {
  return SUBSCRIPTION_COLOR_PATTERN.test(subscription.color)
    ? subscription.color
    : SUBSCRIPTION_FALLBACK_COLOR;
}

export function subscription_calendar_id(subscription_id: string): string {
  return `${SUBSCRIPTION_CALENDAR_PREFIX}${subscription_id}__`;
}

export function is_subscription_event(event: {
  id: string;
  calendar_id?: string;
}): boolean {
  return (
    event.id.startsWith(SUBSCRIPTION_EVENT_PREFIX) ||
    (event.calendar_id?.startsWith(SUBSCRIPTION_CALENDAR_PREFIX) ?? false)
  );
}

export function find_subscription_for_event(
  event: { calendar_id: string },
  subscriptions: IcsSubscription[],
): IcsSubscription | undefined {
  return subscriptions.find(
    (subscription) =>
      subscription_calendar_id(subscription.id) === event.calendar_id,
  );
}

export function with_subscription_colors(
  events: DecryptedCalendarEvent[],
  subscriptions: IcsSubscription[],
): DecryptedCalendarEvent[] {
  const colors = new Map(
    subscriptions
      .filter((subscription) => subscription.hidden !== true)
      .map((subscription) => [
        subscription_calendar_id(subscription.id),
        subscription_color(subscription),
      ]),
  );
  const result: DecryptedCalendarEvent[] = [];

  for (const event of events) {
    const color = colors.get(event.calendar_id);

    if (!color) continue;
    result.push(color === event.color ? event : { ...event, color });
  }

  return result;
}

function feed_entry_key(
  entry: { uid: string | null; recurrence_id: string | null },
  index: number,
): string {
  if (!entry.uid) return `n${index}`;

  const uid_key = `u${encodeURIComponent(entry.uid)}`;

  return entry.recurrence_id
    ? `${uid_key}.${encodeURIComponent(entry.recurrence_id)}`
    : uid_key;
}

function unique_event_id(base: string, used: Set<string>): string {
  let candidate = base;
  let suffix = 1;

  while (used.has(candidate)) {
    suffix += 1;
    candidate = `${base}~${suffix}`;
  }

  used.add(candidate);

  return candidate;
}

export function subscription_events_from_ics(
  subscription: IcsSubscription,
  ics: string,
): DecryptedCalendarEvent[] {
  const used_ids = new Set<string>();
  let recurring_kept = 0;
  const entries = parse_ics_events(ics)
    .map((entry, index) => ({ entry, index }))
    .filter(({ entry }) => {
      if (!entry.recurrence) return true;
      recurring_kept += 1;

      return recurring_kept <= MAX_SUBSCRIPTION_RECURRING_EVENTS;
    });

  return entries.map(({ entry, index }) => ({
    attendees: [],
    availability: "free",
    calendar_id: subscription_calendar_id(subscription.id),
    color: subscription_color(subscription),
    conference_url: "",
    created_at: entry.starts_at,
    description: entry.description,
    ends_at: entry.ends_at,
    event_kind: "default",
    guests_can_invite: false,
    guests_can_modify: false,
    guests_can_see_guests: false,
    id: unique_event_id(
      `${SUBSCRIPTION_EVENT_PREFIX}${subscription.id}-${feed_entry_key(entry, index)}`,
      used_ids,
    ),
    is_all_day: entry.is_all_day,
    is_completed: false,
    location: entry.location,
    occurrence_start: null,
    recurrence: entry.recurrence,
    recurrence_exceptions: entry.recurrence_exceptions,
    recurrence_master_id: null,
    reminder_minutes: null,
    starts_at: entry.starts_at,
    status: entry.status,
    tags: [],
    title: entry.title,
    updated_at: entry.starts_at,
    visibility: "default",
    working_location: null,
  }));
}

export async function try_fetch_subscription_events(
  subscription: IcsSubscription,
): Promise<DecryptedCalendarEvent[] | null> {
  const ics = await fetch_subscription_feed(subscription.url);

  if (ics === null) return null;

  try {
    return subscription_events_from_ics(subscription, ics);
  } catch {
    return null;
  }
}

export function expand_subscription_events(
  events: DecryptedCalendarEvent[],
  range_start: Date,
  range_end: Date,
): DecryptedCalendarEvent[] {
  if (events.length === 0) return [];

  const from = range_start.getTime();
  const to = range_end.getTime();

  return expand_events(events, range_start, range_end, {
    candidate_budget: SUBSCRIPTION_EXPANSION_BUDGET,
  }).filter((event) => {
    const start = new Date(event.starts_at).getTime();
    const end = new Date(event.ends_at).getTime();

    return !Number.isNaN(start) && end >= from && start <= to;
  });
}
