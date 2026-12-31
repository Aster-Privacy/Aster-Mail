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
import type { InboxEmail } from "@/types/email";

import { describe, it, expect } from "vitest";

import { local_filtered_page } from "./inbox_view_helpers";

const drafts = Array.from(
  { length: 12 },
  (_, i) =>
    ({ id: `d${i}`, has_attachment: i % 3 === 0, is_read: true }) as InboxEmail,
);

describe("local_filtered_page", () => {
  it("fills a page from the whole list before cutting it", () => {
    const page = local_filtered_page(drafts, "attachments", 0, 3);

    expect(page.emails.map((e) => e.id)).toEqual(["d0", "d3", "d6"]);
    expect(page.matching_total).toBe(4);
  });

  it("puts the remaining matches on the next page", () => {
    const page = local_filtered_page(drafts, "attachments", 1, 3);

    expect(page.emails.map((e) => e.id)).toEqual(["d9"]);
  });

  it("leaves an unfiltered list alone", () => {
    const page = local_filtered_page(drafts, "all", 1, 5);

    expect(page.emails).toHaveLength(5);
    expect(page.matching_total).toBe(12);
  });
});
