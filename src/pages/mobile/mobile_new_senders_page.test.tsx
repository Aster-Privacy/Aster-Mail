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
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";

const seen = vi.hoisted(() => ({
  props: null as Record<string, unknown> | null,
}));

vi.mock("@/components/screener/new_senders_content", () => ({
  NewSendersContent: (props: Record<string, unknown>) => {
    seen.props = props;

    return <p>queue</p>;
  },
}));

import MobileNewSendersPage from "./mobile_new_senders_page";

let container: HTMLDivElement;
let root: Root;
let where = "";

function Where() {
  where = useLocation().pathname;

  return null;
}

beforeEach(() => {
  seen.props = null;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("MobileNewSendersPage", () => {
  it("shows the compact queue wired to phone navigation", async () => {
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/new-senders"]}>
          <Routes>
            <Route element={<MobileNewSendersPage />} path="/new-senders" />
            <Route element={<Where />} path="*" />
          </Routes>
          <Where />
        </MemoryRouter>,
      );
    });

    expect(container.textContent).toContain("queue");
    expect(seen.props).toMatchObject({
      compact: true,
      settings_path: "/settings/screener",
    });
    expect(seen.props?.on_mobile_menu_toggle).toBeUndefined();

    await act(async () => {
      (seen.props?.on_navigate as (path: string) => void)("/settings/screener");
    });

    expect(where).toBe("/settings/screener");
  });
});
