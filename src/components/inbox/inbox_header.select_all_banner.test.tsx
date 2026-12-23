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

import type { ReactNode } from "react";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function Pass({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

vi.mock("react-router-dom", () => ({ useNavigate: () => vi.fn() }));
vi.mock("@aster/ui", () => ({ Button: Pass, Tooltip: Pass }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/components/tags/create_tag_modal_host", () => ({
  open_create_tag_modal: () => {},
}));
vi.mock("@/components/ui/email_tag", () => ({ LabelMenuIcon: () => null }));
vi.mock("@/components/ui/dropdown_menu", () => ({
  DropdownMenu: Pass,
  DropdownMenuTrigger: Pass,
  DropdownMenuContent: Pass,
  DropdownMenuItem: ({
    children,
    onSelect,
  }: {
    children?: ReactNode;
    onSelect?: () => void;
  }) => <button onClick={() => onSelect?.()}>{children}</button>,
  DropdownMenuLabel: Pass,
  DropdownMenuSeparator: () => null,
  DropdownMenuSub: Pass,
  DropdownMenuSubTrigger: Pass,
  DropdownMenuSubContent: Pass,
}));
vi.mock("@/components/inbox/header/header_toolbar", () => ({
  HeaderToolbar: () => null,
  MobileOverflowMenu: () => null,
  ToolbarModals: () => null,
  use_batch_actions: () => ({ is_refreshing: false }),
}));
vi.mock("@/components/inbox/header/header_filters", () => ({
  FilterDropdown: () => null,
}));
vi.mock("@/components/inbox/header/sort_menu_items", () => ({
  SortDropdown: () => null,
}));
vi.mock("@/components/inbox/header/header_pagination", () => ({
  HeaderPagination: () => null,
}));
vi.mock("@/components/inbox/header/select_all_control", () => ({
  SelectAllControl: () => null,
}));
vi.mock("@/components/email/inbox/category_move_menu", () => ({
  CategoryMoveDropdownSub: () => null,
}));

import { InboxHeader } from "./inbox_header";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.clearAllMocks();
  window.localStorage.clear();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("InboxHeader select all banner", () => {
  it("draws the same divider above and below", () => {
    act(() =>
      root.render(
        <InboxHeader
          all_selected
          some_selected
          on_activate_select_all_mode={() => {}}
          on_settings_click={() => {}}
          page_selected_count={50}
          selected_count={50}
          total_messages={120}
          view_title="Inbox"
        />,
      ),
    );

    const banner = Array.from(host.querySelectorAll("div")).find((node) =>
      node.className.includes("bg-[var(--bg-secondary)] text-sm"),
    );
    const classes = banner!.className.split(" ");

    expect(classes).toContain("border-y");
    expect(classes).toContain("border-[var(--border-secondary)]");
  });
});
