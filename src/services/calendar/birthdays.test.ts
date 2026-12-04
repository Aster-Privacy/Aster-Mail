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
import type { DecryptedContact } from "@/types/contacts";

import { describe, expect, it } from "vitest";

import {
  BIRTHDAY_COLOR,
  build_birthday_events,
  is_birthday_event,
  is_event_shown,
} from "@/services/calendar/birthdays";

function contact(fields: Partial<DecryptedContact>): DecryptedContact {
  return {
    id: "contact_1",
    first_name: "Robin",
    last_name: "Vale",
    ...fields,
  } as DecryptedContact;
}

function build(
  contacts: DecryptedContact[],
  from: Date,
  to: Date,
  color?: string,
) {
  return build_birthday_events(contacts, from, to, (name) => name, color);
}

function days(events: { starts_at: string }[]) {
  return events.map((event) => {
    const day = new Date(event.starts_at);

    return [day.getFullYear(), day.getMonth() + 1, day.getDate()];
  });
}

describe("build_birthday_events", () => {
  it("makes a local all-day event for the birthday", () => {
    const [event] = build(
      [contact({ birthday: "1990-03-14" })],
      new Date(2026, 2, 14),
      new Date(2026, 2, 14, 23, 59, 59, 999),
    );

    expect(event.title).toBe("Robin Vale");
    expect(event.is_all_day).toBe(true);
    expect(event.color).toBe(BIRTHDAY_COLOR);
    expect(new Date(event.starts_at)).toEqual(new Date(2026, 2, 14));
    expect(new Date(event.ends_at)).toEqual(
      new Date(2026, 2, 14, 23, 59, 59, 999),
    );
    expect(is_birthday_event(event)).toBe(true);
  });

  it("repeats a birthday without a year across a new year", () => {
    const events = build(
      [contact({ birthday: "--01-02" })],
      new Date(2026, 11, 28),
      new Date(2028, 0, 3),
    );

    expect(days(events)).toEqual([
      [2027, 1, 2],
      [2028, 1, 2],
    ]);
  });

  it("moves 29 February to 28 February outside leap years", () => {
    const events = build(
      [contact({ birthday: "2000-02-29" })],
      new Date(2027, 0, 1),
      new Date(2028, 11, 31),
    );

    expect(days(events)).toEqual([
      [2027, 2, 28],
      [2028, 2, 29],
    ]);
  });

  it("skips trashed, unnamed, and undated contacts", () => {
    const events = build(
      [
        contact({ birthday: "--03-14", deleted_at: "2026-01-01T00:00:00Z" }),
        contact({ birthday: "--03-14", first_name: "", last_name: "" }),
        contact({ birthday: "soon" }),
        contact({}),
      ],
      new Date(2026, 0, 1),
      new Date(2026, 11, 31),
    );

    expect(events).toEqual([]);
  });

  it("uses the chosen color and ignores an unsafe one", () => {
    const range = [new Date(2026, 2, 1), new Date(2026, 2, 31)] as const;
    const contacts = [contact({ birthday: "--03-14" })];

    expect(build(contacts, ...range, "#00aa00")[0].color).toBe("#00aa00");
    expect(build(contacts, ...range, "url(x)")[0].color).toBe(BIRTHDAY_COLOR);
  });
});

describe("is_event_shown", () => {
  const saved = { event_kind: "birthday" as const, calendar_id: "cal" };

  it("follows the birthdays toggle for saved birthday events", () => {
    expect(is_event_shown(saved, new Set(["cal"]), false)).toBe(false);
    expect(is_event_shown(saved, new Set(), true)).toBe(true);
  });

  it("follows the calendar when the birthdays calendar is removed", () => {
    expect(is_event_shown(saved, new Set(["cal"]), null)).toBe(true);
    expect(is_event_shown(saved, new Set(), null)).toBe(false);
  });
});
