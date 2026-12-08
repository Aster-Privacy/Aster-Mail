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
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  format_message_header_timestamp,
  message_header_has_relative,
  set_display_locale,
  set_display_time_zone,
  type FormatOptions,
} from "./date_format";

const US: FormatOptions = {
  date_format: "MM/DD/YYYY",
  time_format: "12h",
  relative_dates: true,
};
const US_24: FormatOptions = { ...US, time_format: "24h" };
const EU_24: FormatOptions = {
  date_format: "DD/MM/YYYY",
  time_format: "24h",
  relative_dates: true,
};

const NOW = new Date("2026-12-08T12:08:00Z");

function header(iso: string, options: FormatOptions = US, now: Date = NOW) {
  const result = format_message_header_timestamp(
    new Date(iso),
    options,
    undefined,
    now,
  );

  return {
    label: result.label.replace(/\s+/g, " "),
    relative: result.relative?.replace(/\s+/g, " ") ?? null,
    full: result.full.replace(/\s+/g, " "),
  };
}

beforeEach(() => {
  set_display_time_zone("UTC");
  set_display_locale("en");
});

afterEach(() => {
  set_display_time_zone(undefined);
  set_display_locale(undefined);
});

describe("format_message_header_timestamp", () => {
  it("shows only the time for a message from today, with minutes ago", () => {
    expect(header("2026-12-08T11:53:30Z")).toMatchObject({
      label: "11:53 AM",
      relative: "(14 minutes ago)",
    });
  });

  it("shows zero minutes for a message under a minute old", () => {
    expect(header("2026-12-08T12:07:40Z").relative).toBe("(0 minutes ago)");
  });

  it("switches to hours after the first hour", () => {
    expect(header("2026-12-08T09:05:00Z")).toMatchObject({
      label: "9:05 AM",
      relative: "(3 hours ago)",
    });
  });

  it("shows weekday, date, and time for yesterday with hours ago", () => {
    expect(header("2026-12-07T21:08:00Z")).toMatchObject({
      label: "Mon, Dec 7, 9:08 PM",
      relative: "(15 hours ago)",
    });
  });

  it("counts whole days once the message is a day old", () => {
    expect(header("2026-12-05T10:00:00Z")).toMatchObject({
      label: "Sat, Dec 5, 10:00 AM",
      relative: "(3 days ago)",
    });
    expect(header("2026-12-07T12:00:00Z").relative).toBe("(1 day ago)");
  });

  it("drops the relative suffix after seven days", () => {
    expect(header("2026-12-01T12:09:00Z").relative).toBe("(6 days ago)");
    expect(header("2026-12-01T12:08:00Z").relative).toBeNull();
    expect(header("2026-04-15T11:07:00Z")).toMatchObject({
      label: "Wed, Apr 15, 11:07 AM",
      relative: null,
    });
  });

  it("adds the year for a message from a previous year", () => {
    expect(header("2025-04-15T11:07:00Z")).toMatchObject({
      label: "Tue, Apr 15, 2025, 11:07 AM",
      relative: null,
    });
  });

  it("adds the year near New Year even inside the relative window", () => {
    const new_year = new Date("2027-01-01T10:00:00Z");

    expect(header("2026-12-31T22:00:00Z", US, new_year)).toMatchObject({
      label: "Thu, Dec 31, 2026, 10:00 PM",
      relative: "(12 hours ago)",
    });
  });

  it("follows the 24-hour preference", () => {
    expect(header("2026-12-07T21:08:00Z", US_24).label).toBe(
      "Mon, Dec 7, 21:08",
    );
    expect(header("2026-12-08T00:05:00Z", US_24).label).toBe("00:05");
  });

  it("follows the day-first date preference in English", () => {
    expect(header("2026-12-07T21:08:00Z", EU_24).label).toBe(
      "Mon 7 Dec, 21:08",
    );
  });

  it("formats the label and suffix in the display language", () => {
    set_display_locale("de");

    expect(header("2026-12-07T21:08:00Z", EU_24)).toMatchObject({
      label: "Mo., 7. Dez., 21:08",
      relative: "(vor 15 Stunden)",
    });
  });

  it("shows the full date and time for the tooltip", () => {
    expect(header("2026-04-15T11:07:00Z").full).toMatch(
      /Wednesday, April 15, 2026.*11:07/,
    );
  });

  it("wraps the suffix with the translated parentheses", () => {
    const result = format_message_header_timestamp(
      new Date("2026-12-07T21:08:00Z"),
      US,
      (key, params) =>
        key === "common.in_parentheses" ? `[${params?.text}]` : String(key),
      NOW,
    );

    expect(result.relative?.replace(/\s+/g, " ")).toBe("[15 hours ago]");
  });

  it("omits the suffix for a future timestamp", () => {
    expect(header("2026-12-08T12:30:00Z").relative).toBeNull();
  });

  it("uses the full date and no suffix when relative dates are off", () => {
    const off: FormatOptions = { ...US, relative_dates: false };

    expect(header("2026-12-08T09:05:00Z", off)).toMatchObject({
      label: "Tue, Dec 8, 9:05 AM",
      relative: null,
    });
  });

  it("returns empty parts for an invalid date", () => {
    expect(
      format_message_header_timestamp(new Date("nope"), US, undefined, NOW),
    ).toEqual({ label: "", relative: null, full: "" });
  });
});

describe("message_header_has_relative", () => {
  it("is true only inside the relative window", () => {
    expect(
      message_header_has_relative(new Date("2026-12-08T11:00:00Z"), US, NOW),
    ).toBe(true);
    expect(
      message_header_has_relative(new Date("2026-11-20T11:00:00Z"), US, NOW),
    ).toBe(false);
    expect(
      message_header_has_relative(
        new Date("2026-12-08T11:00:00Z"),
        { ...US, relative_dates: false },
        NOW,
      ),
    ).toBe(false);
  });
});
