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

import { describe, expect, it } from "vitest";

import { find_ics_blocks } from "@/services/calendar/ics_blocks";
import {
  export_uid,
  parse_ics_events,
  unfold,
} from "@/services/calendar/ics_file";
import {
  is_itip_content_type,
  parse_itip_message,
} from "@/services/calendar/itip";
import { sanitize_calendar_email } from "@/services/calendar/sanitize";

function invite(event_lines: string[], method = "REQUEST"): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `METHOD:${method}`,
    "BEGIN:VEVENT",
    "UID:uid-1",
    "DTSTAMP:20261010T140000Z",
    "DTSTART:20261012T130000Z",
    "DTEND:20261012T140000Z",
    "SUMMARY:Planning",
    ...event_lines,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

function stored_event(uid: string): DecryptedCalendarEvent {
  return {
    id: "evt-1",
    uid,
    recurrence_master_id: null,
  } as unknown as DecryptedCalendarEvent;
}

describe("invitation organizer", () => {
  it("reads the address after a quoted name that contains a colon", () => {
    const message = parse_itip_message(
      invite([
        'ORGANIZER;CN="Team:other@example.net":mailto:boss@example.com',
        "ATTENDEE;PARTSTAT=NEEDS-ACTION:mailto:me@example.com",
      ]),
    );

    expect(message?.organizer?.email).toBe("boss@example.com");
    expect(message?.organizer?.display_name).toBe("Team:other@example.net");
  });

  it("never takes the organizer address from inside a quoted name", () => {
    const message = parse_itip_message(
      invite([
        'ORGANIZER;CN="Team:other@example.net":urn:uuid:organizer-1',
        "ATTENDEE;PARTSTAT=NEEDS-ACTION:mailto:me@example.com",
      ]),
    );

    expect(message).not.toBeNull();
    expect(message?.organizer?.email ?? "").not.toContain("example.net");
  });

  it("starts property lines only at CR or LF", () => {
    const message = parse_itip_message(
      invite([
        "DESCRIPTION:Notes\u2028ORGANIZER:mailto:other@example.net",
        "ATTENDEE;PARTSTAT=NEEDS-ACTION:mailto:me@example.com",
      ]),
    );

    expect(message).not.toBeNull();
    expect(message?.organizer).toBeNull();
  });

  it("does not treat a chair attendee as the organizer", () => {
    const message = parse_itip_message(
      invite([
        "ATTENDEE;ROLE=CHAIR;CN=Chair:mailto:chair@example.net",
        "ATTENDEE;PARTSTAT=NEEDS-ACTION:mailto:me@example.com",
      ]),
    );

    expect(message).not.toBeNull();
    expect(message?.organizer).toBeNull();
    expect(message?.attendees.map((attendee) => attendee.email).sort()).toEqual(
      ["chair@example.net", "me@example.com"],
    );

    const [event] = parse_ics_events(
      invite(["ATTENDEE;ROLE=CHAIR:mailto:chair@example.net"]),
    );

    expect(event.attendees.some((attendee) => attendee.is_organizer)).toBe(
      false,
    );
  });

  it("keeps the organizer flag when the attendee line comes first", () => {
    const [event] = parse_ics_events(
      invite([
        "ATTENDEE;PARTSTAT=ACCEPTED:mailto:host@example.com",
        "ORGANIZER;CN=Host:mailto:host@example.com",
      ]),
    );

    expect(event.attendees).toHaveLength(1);
    expect(event.attendees[0].email).toBe("host@example.com");
    expect(event.attendees[0].is_organizer).toBe(true);
  });

  it("uses only the first organizer line", () => {
    const message = parse_itip_message(
      invite([
        "ORGANIZER:mailto:first@example.com",
        "ORGANIZER:mailto:second@example.net",
      ]),
    );

    expect(message?.organizer?.email).toBe("first@example.com");
  });
});

describe("invitation text handling", () => {
  it("decodes RFC 6868 parameter escapes in names", () => {
    const [event] = parse_ics_events(
      invite(["ORGANIZER;CN=\"Ann ^'Boss^' ^^ Co\":mailto:ann@example.com"]),
    );

    expect(event.attendees[0].display_name).toBe('Ann "Boss" ^ Co');
  });

  it("unfolds a continuation after a bare CR", () => {
    expect(unfold("SUMMARY:Plan\r ning")).toBe("SUMMARY:Planning");

    const [event] = parse_ics_events(
      invite(["DESCRIPTION:Long\r text"]).replace(/\r\n/g, "\r"),
    );

    expect(event.description).toBe("Longtext");
  });

  it("removes control characters from exported UIDs", () => {
    expect(export_uid(stored_event("abc\u0000\u0007def\u2028@host"))).toBe(
      "abcdef@host",
    );
    expect(export_uid(stored_event("\r\n\u0000"))).toBe("evt-1@aster.calendar");
  });

  it("pairs nested blocks of the same name", () => {
    const text = [
      "BEGIN:VCALENDAR",
      "BEGIN:VCALENDAR",
      "X:inner",
      "END:VCALENDAR",
      "X:outer",
      "END:VCALENDAR",
      "BEGIN:VCALENDAR",
      "X:second",
      "END:VCALENDAR",
    ].join("\r\n");
    const blocks = find_ics_blocks(text, "VCALENDAR", 10);

    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toContain("X:outer");
    expect(blocks[0]).toContain("X:inner");
    expect(blocks[1]).toContain("X:second");
  });

  it("accepts only calendar content types as invitations", () => {
    expect(is_itip_content_type({ content_type: "text/calendar" })).toBe(true);
    expect(
      is_itip_content_type({ content_type: "Application/ICS; charset=utf-8" }),
    ).toBe(true);
    expect(is_itip_content_type({ content_type: "text/plain" })).toBe(false);
    expect(is_itip_content_type({ content_type: null })).toBe(false);
  });
});

describe("sanitize_calendar_email", () => {
  it("rejects addresses with characters that are not allowed", () => {
    expect(sanitize_calendar_email("a<b>@example.com")).toBe("");
    expect(sanitize_calendar_email('"a"@example.com')).toBe("");
    expect(sanitize_calendar_email("a@exa mple.com")).toBe("");
    expect(sanitize_calendar_email("a@example.com/path")).toBe("");
    expect(sanitize_calendar_email("a\u202e@example.com")).toBe("");
    expect(sanitize_calendar_email("a@-example.com")).toBe("");
  });

  it("keeps ordinary addresses", () => {
    expect(sanitize_calendar_email("mailto:O'Neil.Ann+cal@Example.com")).toBe(
      "O'Neil.Ann+cal@Example.com",
    );
  });

  it("stores international domains in their ASCII form", () => {
    expect(sanitize_calendar_email("user@bücher.example")).toBe(
      "user@xn--bcher-kva.example",
    );
  });
});
