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
import { describe, expect, it } from "vitest";

import {
  expand_subscription_events,
  find_subscription_for_event,
  is_subscription_event,
  read_subscriptions,
  subscription_calendar_id,
  subscription_color,
  subscription_events_from_ics,
  visible_subscriptions,
  with_subscription_colors,
  type IcsSubscription,
} from "@/services/calendar/subscriptions";

const TEAM: IcsSubscription = {
  id: "team",
  url: "https://example.org/team.ics",
  name: "Team",
  color: "#0b8043",
};

function ics(...events: string[]): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Test//EN",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n");
}

function vevent(lines: string[]): string {
  return ["BEGIN:VEVENT", ...lines, "END:VEVENT"].join("\r\n");
}

describe("read_subscriptions", () => {
  it("keeps valid entries and drops malformed or duplicate ones", () => {
    const result = read_subscriptions([
      TEAM,
      { ...TEAM, name: "Copy" },
      { id: "", url: "https://example.org/a.ics" },
      { id: "no_url" },
      null,
      "text",
      { id: "x", url: "https://example.org/x.ics", hidden: "yes" },
    ]);

    expect(result.map((entry) => entry.id)).toEqual(["team", "x"]);
    expect(result[1]).toEqual({
      id: "x",
      url: "https://example.org/x.ics",
      name: "",
      color: "",
      hidden: false,
    });
  });

  it("returns nothing for a missing preference", () => {
    expect(read_subscriptions(undefined)).toEqual([]);
    expect(read_subscriptions({ id: "a" })).toEqual([]);
  });

  it("leaves out hidden subscriptions", () => {
    expect(
      visible_subscriptions([TEAM, { ...TEAM, id: "off", hidden: true }]).map(
        (entry) => entry.id,
      ),
    ).toEqual(["team"]);
  });
});

describe("subscription colors", () => {
  it("falls back when the stored color is not a hex value", () => {
    expect(subscription_color(TEAM)).toBe("#0b8043");
    expect(subscription_color({ color: "red; background:url(x)" })).toBe(
      "#6366f1",
    );
  });

  it("recolors events and drops events of hidden or removed subscriptions", () => {
    const events = subscription_events_from_ics(
      TEAM,
      ics(
        vevent([
          "UID:a",
          "DTSTART:20261207T100000Z",
          "DTEND:20261207T110000Z",
          "SUMMARY:Standup",
        ]),
      ),
    );

    expect(
      with_subscription_colors(events, [{ ...TEAM, color: "#d81b60" }])[0]
        .color,
    ).toBe("#d81b60");
    expect(
      with_subscription_colors(events, [{ ...TEAM, hidden: true }]),
    ).toEqual([]);
    expect(with_subscription_colors(events, [])).toEqual([]);
  });
});

describe("subscription_events_from_ics", () => {
  it("maps feed entries to read-only events in the subscription calendar", () => {
    const [event] = subscription_events_from_ics(
      TEAM,
      ics(
        vevent([
          "UID:standup@example.org",
          "DTSTART:20261207T100000Z",
          "DTEND:20261207T110000Z",
          "SUMMARY:Standup",
          "LOCATION:Room 2",
        ]),
      ),
    );

    expect(event.id).toBe("subscription-team-ustandup%40example.org");
    expect(event.calendar_id).toBe(subscription_calendar_id("team"));
    expect(event.color).toBe("#0b8043");
    expect(event.availability).toBe("free");
    expect(event.title).toBe("Standup");
    expect(event.location).toBe("Room 2");
    expect(is_subscription_event(event)).toBe(true);
    expect(find_subscription_for_event(event, [TEAM])?.name).toBe("Team");
  });

  it("gives entries without a UID distinct ids", () => {
    const entry = vevent([
      "DTSTART:20261207T100000Z",
      "DTEND:20261207T110000Z",
      "SUMMARY:Twice",
    ]);
    const events = subscription_events_from_ics(TEAM, ics(entry, entry));

    expect(new Set(events.map((event) => event.id)).size).toBe(2);
  });

  it("does not treat own events as subscription events", () => {
    expect(is_subscription_event({ id: "evt_1", calendar_id: "cal_1" })).toBe(
      false,
    );
  });
});

describe("expand_subscription_events", () => {
  const range_start = new Date("2026-12-07T00:00:00.000Z");
  const range_end = new Date("2026-12-13T23:59:59.999Z");

  it("expands a weekly series into the visible range only", () => {
    const events = subscription_events_from_ics(
      TEAM,
      ics(
        vevent([
          "UID:weekly",
          "DTSTART:20261102T090000Z",
          "DTEND:20261102T093000Z",
          "RRULE:FREQ=WEEKLY;BYDAY=MO,WE",
          "SUMMARY:Sync",
        ]),
      ),
    );
    const expanded = expand_subscription_events(events, range_start, range_end);

    expect(expanded.map((event) => event.starts_at)).toEqual([
      "2026-12-07T09:00:00.000Z",
      "2026-12-09T09:00:00.000Z",
    ]);
    expect(
      expanded.every((event) => event.calendar_id === events[0].calendar_id),
    ).toBe(true);
  });

  it("honors EXDATE in a series", () => {
    const events = subscription_events_from_ics(
      TEAM,
      ics(
        vevent([
          "UID:daily",
          "DTSTART:20261201T090000Z",
          "DTEND:20261201T100000Z",
          "RRULE:FREQ=DAILY;COUNT=10",
          "EXDATE:20261208T090000Z",
          "SUMMARY:Daily",
        ]),
      ),
    );
    const starts = expand_subscription_events(
      events,
      range_start,
      range_end,
    ).map((event) => event.starts_at.slice(0, 10));

    expect(starts).toEqual(["2026-12-07", "2026-12-09", "2026-12-10"]);
  });

  it("keeps all-day and multi-day events that overlap the range", () => {
    const events = subscription_events_from_ics(
      TEAM,
      ics(
        vevent([
          "UID:holiday",
          "DTSTART;VALUE=DATE:20261208",
          "DTEND;VALUE=DATE:20261209",
          "SUMMARY:Holiday",
        ]),
        vevent([
          "UID:trip",
          "DTSTART:20261205T120000Z",
          "DTEND:20261208T120000Z",
          "SUMMARY:Trip",
        ]),
        vevent([
          "UID:old",
          "DTSTART:20261101T120000Z",
          "DTEND:20261101T130000Z",
          "SUMMARY:Old",
        ]),
      ),
    );
    const expanded = expand_subscription_events(events, range_start, range_end);
    const titles = expanded.map((event) => event.title).sort();

    expect(titles).toEqual(["Holiday", "Trip"]);
    expect(
      expanded.find((event) => event.title === "Holiday")?.is_all_day,
    ).toBe(true);
  });

  it("converts a TZID start to the right instant", () => {
    const events = subscription_events_from_ics(
      TEAM,
      ics(
        vevent([
          "UID:tz",
          "DTSTART;TZID=America/New_York:20261208T090000",
          "DTEND;TZID=America/New_York:20261208T100000",
          "SUMMARY:Call",
        ]),
      ),
    );
    const [event] = expand_subscription_events(events, range_start, range_end);

    expect(event.starts_at).toBe("2026-12-08T14:00:00.000Z");
  });

  it("returns nothing for no events", () => {
    expect(expand_subscription_events([], range_start, range_end)).toEqual([]);
  });
});
