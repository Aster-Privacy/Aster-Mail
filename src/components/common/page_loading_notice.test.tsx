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
import { act, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { use_loading_slot } from "@/hooks/use_loading_slot";
import { PageLoadingNotice } from "./page_loading_notice";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

afterEach(() => {
  vi.useRealTimers();
});

function List() {
  return use_loading_slot(true, true) ? <div role="status">List</div> : null;
}

it("keeps one notice during overlaps and releases it on unmount", () => {
  vi.useFakeTimers();
  const tree = (list: boolean) => (
    <StrictMode>
      <PageLoadingNotice />
      <PageLoadingNotice />
      {list && <List />}
    </StrictMode>
  );
  const host = document.createElement("div");
  document.body.appendChild(host);
  const view = createRoot(host);
  const statuses = () =>
    Array.from(
      document.querySelectorAll('[role="status"]'),
      (node) => node.textContent,
    );
  try {
    act(() => view.render(tree(false)));
    expect(statuses()).toEqual([]);
    act(() => vi.advanceTimersByTime(800));
    expect(statuses()).toEqual(["common.loading"]);
    act(() => view.render(tree(true)));
    act(() => vi.advanceTimersByTime(250));
    expect(statuses()).toEqual(["List"]);
    act(() => view.render(tree(false)));
    expect(statuses()).toEqual(["common.loading"]);
  } finally {
    act(() => view.unmount());
    host.remove();
  }
  expect(statuses()).toEqual([]);
});
