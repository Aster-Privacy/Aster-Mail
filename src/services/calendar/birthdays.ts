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
import type { DecryptedCalendarEvent } from "@/types/calendar";
import type { DecryptedContact } from "@/types/contacts";

import {
  day_key,
  end_of_day,
  safe_color,
  start_of_day,
} from "@/components/layout/desktop_calendar_days";
import { is_contact_trashed } from "@/lib/contact_trash";
import { parse_contact_date } from "@/utils/date_utils";

export const BIRTHDAY_EVENT_PREFIX = "birthday-";
export const BIRTHDAY_CALENDAR_ID = "__birthdays__";
export const BIRTHDAY_COLOR = "#d81b60";

function occurrence_in(year: number, month: number, day: number): Date {
  const date = new Date(year, month - 1, day);

  return date.getMonth() === month - 1 ? date : new Date(year, month, 0);
}

function birthday_event(
  contact_id: string,
  title: string,
  color: string,
  date: Date,
): DecryptedCalendarEvent {
  const starts_at = start_of_day(date).toISOString();

  return {
    attendees: [],
    availability: "free",
    calendar_id: BIRTHDAY_CALENDAR_ID,
    color,
    conference_url: "",
    created_at: starts_at,
    description: "",
    ends_at: end_of_day(date).toISOString(),
    event_kind: "birthday",
    guests_can_invite: false,
    guests_can_modify: false,
    guests_can_see_guests: false,
    id: `${BIRTHDAY_EVENT_PREFIX}${contact_id}-${day_key(date)}`,
    is_all_day: true,
    is_completed: false,
    location: "",
    occurrence_start: null,
    recurrence: null,
    recurrence_exceptions: [],
    recurrence_master_id: null,
    reminder_minutes: null,
    starts_at,
    status: "confirmed",
    tags: [],
    title,
    updated_at: starts_at,
    visibility: "default",
    working_location: null,
  };
}

export function build_birthday_events(
  contacts: DecryptedContact[],
  range_start: Date,
  range_end: Date,
  title_for: (name: string) => string,
  color?: string,
): DecryptedCalendarEvent[] {
  const event_color = safe_color(color) ?? BIRTHDAY_COLOR;
  const events: DecryptedCalendarEvent[] = [];

  for (const contact of contacts) {
    if (is_contact_trashed(contact) || !contact.birthday) continue;

    const name =
      `${contact.first_name ?? ""} ${contact.last_name ?? ""}`.trim();
    const parts = parse_contact_date(contact.birthday);

    if (!name || !parts) continue;

    for (
      let year = range_start.getFullYear();
      year <= range_end.getFullYear();
      year += 1
    ) {
      const date = occurrence_in(year, parts.month, parts.day);

      if (date < range_start || date > range_end) continue;

      events.push(
        birthday_event(contact.id, title_for(name), event_color, date),
      );
    }
  }

  return events;
}

export function is_birthday_event(event: { id: string }): boolean {
  return event.id.startsWith(BIRTHDAY_EVENT_PREFIX);
}

export function is_event_shown(
  event: Pick<DecryptedCalendarEvent, "event_kind" | "calendar_id">,
  visible_calendar_ids: ReadonlySet<string>,
  show_birthdays: boolean | null,
): boolean {
  return event.event_kind === "birthday" && show_birthdays !== null
    ? show_birthdays
    : visible_calendar_ids.has(event.calendar_id);
}
