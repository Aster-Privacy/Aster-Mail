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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => key,
  }),
}));

import { HeaderPagination } from "@/components/inbox/header/header_pagination";

let host: HTMLDivElement;
let root: Root;

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

type Props = Parameters<typeof HeaderPagination>[0];

function render(props: Partial<Props>): void {
  act(() => {
    root.render(
      <HeaderPagination
        can_go_next
        can_go_prev
        current_page={0}
        filtered_count={823}
        on_page_change={() => {}}
        page_row_count={50}
        page_size={50}
        total_email_count={823}
        total_pages={17}
        {...props}
      />,
    );
  });
}

describe("header pagination in continuous mode", () => {
  it("shows no pager, page jump or count for the list", () => {
    render({ continuous: true });

    expect(host.innerHTML).toBe("");
  });

  it("keeps the message arrows without a count while reading", () => {
    render({
      continuous: true,
      current_email_index: 4,
      on_navigate_next: () => {},
      on_navigate_prev: () => {},
      on_jump_to_page: () => {},
    });

    expect(host.querySelectorAll("button")).toHaveLength(2);
    expect(host.querySelector("[data-testid='page-jump-trigger']")).toBeNull();
    expect(host.textContent).not.toContain("823");
  });

  it("keeps the pager when continuous scrolling is off", () => {
    render({});

    expect(
      host.querySelector("[data-testid='page-jump-trigger']"),
    ).not.toBeNull();
    expect(host.textContent).toContain("823");
    expect(host.querySelectorAll("button").length).toBeGreaterThanOrEqual(2);
  });
});
