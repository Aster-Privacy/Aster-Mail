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

import { use_i18n } from "@/lib/i18n/context";
import {
  AGENDA_DAY_COUNT,
  add_days,
  day_key,
  start_of_day,
} from "@/components/layout/desktop_calendar_days";
import { relative_day_label } from "@/components/layout/desktop_calendar_agenda_parts";

export const UPCOMING_LIMIT = 4;

interface UpcomingListProps {
  after: Date;
  buckets: Map<string, DecryptedCalendarEvent[]>;
  color_of: (event: DecryptedCalendarEvent) => string;
  today: Date;
  time_label: (event: DecryptedCalendarEvent) => string;
  on_open: (event: DecryptedCalendarEvent) => void;
  on_open_calendar?: () => void;
}

interface UpcomingGroup {
  day: Date;
  events: DecryptedCalendarEvent[];
}

export function upcoming_days(after: Date): Date[] {
  const first = start_of_day(add_days(after, 1));

  return Array.from({ length: AGENDA_DAY_COUNT }, (_, index) =>
    add_days(first, index),
  );
}

export function limit_upcoming(
  days: Date[],
  buckets: Map<string, DecryptedCalendarEvent[]>,
  limit: number,
): { groups: UpcomingGroup[]; hidden: number } {
  const groups: UpcomingGroup[] = [];
  let remaining = limit;
  let hidden = 0;

  for (const day of days) {
    const events = buckets.get(day_key(day)) ?? [];

    if (events.length === 0) continue;

    const shown = events.slice(0, Math.max(remaining, 0));

    hidden += events.length - shown.length;
    remaining -= shown.length;

    if (shown.length > 0) groups.push({ day, events: shown });
  }

  return { groups, hidden };
}

export function UpcomingList({
  after,
  buckets,
  color_of,
  today,
  time_label,
  on_open,
  on_open_calendar,
}: UpcomingListProps) {
  const { t, language } = use_i18n();
  const { groups, hidden } = limit_upcoming(
    upcoming_days(after),
    buckets,
    UPCOMING_LIMIT,
  );

  if (groups.length === 0) return null;

  return (
    <section
      aria-label={t("calendar.panel_upcoming")}
      className="flex-shrink-0 border-t border-edge-secondary px-2 pb-3 pt-3"
      data-testid="desktop_calendar_upcoming"
    >
      <h3 className="px-2 pb-1 text-[13px] font-semibold text-txt-primary">
        {t("calendar.panel_upcoming")}
      </h3>
      <div className="flex flex-col gap-1.5">
        {groups.map(({ day, events }) => (
          <div key={day_key(day)}>
            <p className="px-2 pb-0.5 pt-1 text-[12px] font-medium text-txt-tertiary">
              {relative_day_label(day, today, language)}
            </p>
            <ul className="flex flex-col">
              {events.map((event) => (
                <li key={`${event.id}-${event.starts_at}`}>
                  <button
                    className="flex h-8 w-full items-center gap-2.5 rounded-[8px] px-2 text-start transition-colors duration-150 hover:bg-[var(--aster-hover)] focus:outline-none focus-visible:shadow-[0_0_0_2px_var(--accent-color)]"
                    type="button"
                    onClick={() => on_open(event)}
                  >
                    <span className="w-[60px] flex-shrink-0 truncate text-[12px] tabular-nums text-txt-secondary">
                      {time_label(event)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-4 w-[3px] flex-shrink-0 rounded-full"
                      style={{ backgroundColor: color_of(event) }}
                    />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-txt-primary">
                      {event.title.trim() || t("calendar.untitled_event")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {hidden > 0 && on_open_calendar && (
        <button
          className="mt-1 flex h-8 w-full items-center rounded-[8px] px-2 text-start text-[12px] font-medium text-[var(--accent-color)] transition-colors duration-150 hover:bg-[var(--aster-hover)] focus:outline-none focus-visible:shadow-[0_0_0_2px_var(--accent-color)]"
          type="button"
          onClick={on_open_calendar}
        >
          {t("calendar.panel_open_calendar")}
        </button>
      )}
    </section>
  );
}
