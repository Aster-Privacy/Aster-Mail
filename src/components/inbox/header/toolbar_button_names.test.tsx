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
import type { ReactNode } from "react";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function Pass({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, update_preferences: vi.fn() }),
}));
vi.mock("@/components/ui/dropdown_menu", () => ({
  DropdownMenu: Pass,
  DropdownMenuTrigger: Pass,
  DropdownMenuContent: () => null,
  DropdownMenuItem: () => null,
  DropdownMenuLabel: () => null,
  DropdownMenuSeparator: () => null,
  DropdownMenuRadioGroup: () => null,
  DropdownMenuRadioItem: () => null,
  DropdownMenuCheckboxItem: () => null,
  DropdownMenuSub: () => null,
  DropdownMenuSubTrigger: () => null,
  DropdownMenuSubContent: () => null,
}));
vi.mock("@aster/ui", async (original) => ({
  ...(await original<typeof import("@aster/ui")>()),
  Tooltip: Pass,
}));

import { FilterDropdown } from "./header_filters";
import { HeaderToolbar } from "./header_toolbar/toolbar";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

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

describe("mail list toolbar", () => {
  it("names every button that shows only an icon", () => {
    act(() =>
      root.render(
        <HeaderToolbar
          filter_slot={
            <FilterDropdown active_filter="all" on_filter_change={() => {}} />
          }
          handle_batch_action={async () => {}}
          handle_refresh={() => {}}
          is_refreshing={false}
          is_spam_view={false}
          is_trash_view={false}
          on_settings_click={() => {}}
          spam_count={0}
          trash_count={0}
        />,
      ),
    );

    const names = Array.from(host.querySelectorAll("button")).map((button) =>
      button.getAttribute("aria-label"),
    );

    expect([...names].sort()).toEqual([
      "common.refresh",
      "mail.filter",
      "mail.quick_actions",
    ]);
  });
});
