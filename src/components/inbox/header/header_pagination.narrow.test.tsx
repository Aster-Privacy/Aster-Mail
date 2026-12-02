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

describe("header pagination at narrow list widths", () => {
  it("hides the range label through a forced container query so the arrows stay", () => {
    act(() => {
      root.render(
        <HeaderPagination
          can_go_next
          can_go_prev
          current_page={0}
          filtered_count={823}
          page_row_count={50}
          page_size={50}
          total_email_count={0}
          total_pages={17}
          on_page_change={() => {}}
        />,
      );
    });
    const label = host.querySelector("[data-testid='page-jump-trigger']");
    expect(label).not.toBeNull();
    expect(label?.className).toContain("@max-[420px]/listbar:hidden!");
    expect(host.querySelectorAll("button").length).toBeGreaterThanOrEqual(3);
  });
});
