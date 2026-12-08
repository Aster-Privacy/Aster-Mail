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
import { describe, expect, it } from "vitest";

import { parse_itip_message } from "@/services/calendar/itip";

describe("linear scans on attack input", () => {
  const size = 256 * 1024;

  it("parses crafted invitation input in linear time", () => {
    const wrap = (body: string) =>
      `BEGIN:VCALENDAR\r\nMETHOD:REQUEST\r\nBEGIN:VEVENT\r\nDTSTART:20261012T130000Z\r\n${body}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    const inputs = [
      wrap("ORGANIZER; ".repeat(size / 11)),
      wrap("ORGANIZER;" + ' ORGANIZER;"'.repeat(size / 12)),
      wrap("\n".repeat(size)),
      wrap("ORGANIZE\n".repeat(size / 9)),
      wrap(" ".repeat(size)),
    ];
    const started = performance.now();
    const results = inputs.map((input) => parse_itip_message(input));

    expect(performance.now() - started).toBeLessThan(2000);
    expect(results.map((result) => result?.organizer ?? null)).toEqual([
      null,
      null,
      null,
      null,
      null,
    ]);
  });
});
