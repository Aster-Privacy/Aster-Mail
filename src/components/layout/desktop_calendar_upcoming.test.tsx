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

import { describe, it, expect, vi } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

import {
  UPCOMING_LIMIT,
  UpcomingList,
  upcoming_days,
} from "@/components/layout/desktop_calendar_upcoming";
import {
  AGENDA_DAY_COUNT,
  bucket_events_by_day,
} from "@/components/layout/desktop_calendar_days";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => key,
    language: "en",
  }),
}));

function meeting(index: number, starts_at: Date): DecryptedCalendarEvent {
  return {
    id: `meeting_${index}`,
    calendar_id: "cal_1",
    title: `Meeting ${index}`,
    starts_at: starts_at.toISOString(),
    ends_at: new Date(starts_at.getTime() + 3_600_000).toISOString(),
    is_all_day: false,
  } as unknown as DecryptedCalendarEvent;
}

function birthday(starts_at: string): DecryptedCalendarEvent {
  return {
    id: "birthday_1",
    calendar_id: "cal_1",
    title: "Sam birthday",
    starts_at,
    ends_at: starts_at,
    is_all_day: true,
  } as unknown as DecryptedCalendarEvent;
}

describe("UpcomingList", () => {
  const after = new Date(2026, 11, 3);

  it("covers the days after the selected day", () => {
    const days = upcoming_days(after);

    expect(days).toHaveLength(AGENDA_DAY_COUNT);
    expect(days[0].getDate()).toBe(4);
  });

  it("lists upcoming all-day events such as birthdays", () => {
    const event = birthday(new Date(2026, 11, 6).toISOString());
    const buckets = bucket_events_by_day([event], upcoming_days(after));
    const on_open = vi.fn();
    const host = document.createElement("div");

    document.body.appendChild(host);

    const root = createRoot(host);

    act(() => {
      root.render(
        <UpcomingList
          after={after}
          buckets={buckets}
          color_of={() => "#000"}
          time_label={() => "all day"}
          today={after}
          on_open={on_open}
        />,
      );
    });

    expect(host.textContent).toContain("Sam birthday");

    act(() => root.unmount());
    host.remove();
  });

  it("renders nothing when no upcoming events exist", () => {
    const buckets = bucket_events_by_day([], upcoming_days(after));
    const host = document.createElement("div");

    document.body.appendChild(host);

    const root = createRoot(host);

    act(() => {
      root.render(
        <UpcomingList
          after={after}
          buckets={buckets}
          color_of={() => "#000"}
          time_label={() => ""}
          today={after}
          on_open={vi.fn()}
        />,
      );
    });

    expect(host.textContent).toBe("");

    act(() => root.unmount());
    host.remove();
  });

  it("caps the list instead of scrolling it and links to Calendar", () => {
    const events = Array.from({ length: 7 }, (_, index) =>
      meeting(index, new Date(2026, 11, 4 + (index % 3), 9 + index)),
    );
    const buckets = bucket_events_by_day(events, upcoming_days(after));
    const on_open_calendar = vi.fn();
    const host = document.createElement("div");

    document.body.appendChild(host);

    const root = createRoot(host);

    act(() => {
      root.render(
        <UpcomingList
          after={after}
          buckets={buckets}
          color_of={() => "#000"}
          time_label={() => "9:00 AM"}
          today={after}
          on_open={vi.fn()}
          on_open_calendar={on_open_calendar}
        />,
      );
    });

    const section = host.querySelector(
      '[data-testid="desktop_calendar_upcoming"]',
    ) as HTMLElement;

    expect(section.className).not.toContain("overflow-y-auto");
    expect(section.className).not.toContain("max-h-");
    expect(section.querySelectorAll("li")).toHaveLength(UPCOMING_LIMIT);

    const link = Array.from(section.querySelectorAll("button")).find(
      (button) => button.textContent === "calendar.panel_open_calendar",
    );

    act(() => link?.click());
    expect(on_open_calendar).toHaveBeenCalledTimes(1);

    act(() => root.unmount());
    host.remove();
  });
});
