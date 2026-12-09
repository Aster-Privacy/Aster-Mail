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

interface UpcomingListProps {
  after: Date;
  buckets: Map<string, DecryptedCalendarEvent[]>;
  color_of: (event: DecryptedCalendarEvent) => string;
  today: Date;
  time_label: (event: DecryptedCalendarEvent) => string;
  on_open: (event: DecryptedCalendarEvent) => void;
}

export function upcoming_days(after: Date): Date[] {
  const first = start_of_day(add_days(after, 1));

  return Array.from({ length: AGENDA_DAY_COUNT }, (_, index) =>
    add_days(first, index),
  );
}

export function UpcomingList({
  after,
  buckets,
  color_of,
  today,
  time_label,
  on_open,
}: UpcomingListProps) {
  const { t, language } = use_i18n();
  const days = upcoming_days(after).filter(
    (day) => (buckets.get(day_key(day)) ?? []).length > 0,
  );

  if (days.length === 0) return null;

  return (
    <section
      aria-label={t("calendar.panel_upcoming")}
      className="calendar_panel_scroll max-h-40 flex-shrink-0 overflow-y-auto border-t border-edge-secondary px-2 pb-2 pt-2.5"
      data-testid="desktop_calendar_upcoming"
    >
      <h3 className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-txt-secondary">
        {t("calendar.panel_upcoming")}
      </h3>
      <div className="flex flex-col gap-2">
        {days.map((day) => (
          <div key={day_key(day)}>
            <p className="px-2 pb-0.5 text-[11px] font-medium text-txt-tertiary">
              {relative_day_label(day, today, language)}
            </p>
            <ul className="flex flex-col gap-0.5">
              {(buckets.get(day_key(day)) ?? []).map((event) => (
                <li key={`${event.id}-${event.starts_at}`}>
                  <button
                    className="flex w-full items-center gap-2.5 rounded-[8px] px-2 py-1 text-start transition-colors duration-150 hover:bg-[var(--aster-hover)] focus:outline-none focus-visible:shadow-[0_0_0_2px_var(--accent-color)]"
                    type="button"
                    onClick={() => on_open(event)}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 flex-shrink-0 rounded-full"
                      style={{ backgroundColor: color_of(event) }}
                    />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-[13px] font-medium text-txt-primary">
                        {event.title.trim() || t("calendar.untitled_event")}
                      </span>
                      <span className="truncate text-[12px] tabular-nums text-txt-secondary">
                        {time_label(event)}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
