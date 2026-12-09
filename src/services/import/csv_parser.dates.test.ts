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
import { afterEach, describe, expect, it, vi } from "vitest";

import { parse_csv_file } from "./csv_parser";

const NativeDate = Date;

class StrictDate extends NativeDate {
  constructor(...args: unknown[]) {
    if (
      args.length === 1 &&
      typeof args[0] === "string" &&
      /^\d{4}-\d{2}-\d{2} \d/.test(args[0])
    ) {
      super(Number.NaN);
    } else {
      super(...(args as []));
    }
  }
}

function make_file(content: string): File {
  return new File([content], "export.csv", { type: "text/plain" });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("parse_csv_file dates", () => {
  it("keeps a date written with a space before the time", async () => {
    vi.stubGlobal("Date", StrictDate);

    const result = await parse_csv_file(
      make_file(
        "from,to,subject,body,date\nfrom@x.com,to@y.com,Hi,Body,2024-03-05 14:30:00",
      ),
    );

    expect(result.emails).toHaveLength(1);
    expect(result.emails[0].date_inferred).toBe(false);
    expect(result.emails[0].date.getFullYear()).toBe(2024);
    expect(result.emails[0].date.getMonth()).toBe(2);
    expect(result.emails[0].date.getDate()).toBe(5);
    expect(result.emails[0].date.getHours()).toBe(14);
  });

  it("still marks an unreadable date as inferred", async () => {
    const result = await parse_csv_file(
      make_file("from,to,subject,body,date\nfrom@x.com,to@y.com,Hi,Body,soon"),
    );

    expect(result.emails[0].date_inferred).toBe(true);
  });
});
