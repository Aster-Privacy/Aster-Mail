//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, expect, it } from "vitest";

import { compute_total_pages } from "@/components/email/inbox/inbox_view_helpers";
import { resolve_page_range } from "@/components/inbox/header/page_range";

const jump_to_last = {
  effective_total: 7010,
  page_size: 50,
  current_page: 140,
  has_more: true,
  server_paged: true,
  page_has_rows: true,
};

describe("page count while a page is loading", () => {
  it("keeps the last page as the last page", () => {
    expect(
      compute_total_pages({ ...jump_to_last, page_loaded: false }),
    ).toBe(141);
  });

  it("keeps the total known in the page range", () => {
    const total_pages = compute_total_pages({
      ...jump_to_last,
      page_loaded: false,
    });

    expect(
      resolve_page_range({
        current_page: 140,
        page_size: 50,
        page_row_count: 50,
        total: 7010,
        total_pages,
      }),
    ).toEqual({ start: 7001, end: 7010, total: 7010 });
  });

  it("still offers the next page when the total does not reach it", () => {
    expect(
      compute_total_pages({
        ...jump_to_last,
        effective_total: 50,
        current_page: 1,
        page_loaded: false,
      }),
    ).toBe(3);
  });

  it("counts past a loaded page that has more mail", () => {
    expect(compute_total_pages(jump_to_last)).toBe(142);
  });
});
