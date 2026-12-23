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
import { use_loading_toast } from "@/lib/loading_toast_store";
import { LoadingToastHost } from "@/components/common/loading_toast_host";
import { PageLoadingNotice } from "./page_loading_notice";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

afterEach(() => {
  vi.useRealTimers();
});

function List({ active }: { active: boolean }) {
  use_loading_toast(
    active
      ? {
          due: true,
          priority: true,
          content: { kind: "list", label: "List", spinner: true },
        }
      : null,
  );

  return null;
}

it("keeps one pill element while the sources overlap and take turns", () => {
  vi.useFakeTimers();
  const tree = (list: boolean) => (
    <StrictMode>
      <LoadingToastHost />
      <PageLoadingNotice />
      <PageLoadingNotice />
      <List active={list} />
    </StrictMode>
  );
  const host = document.createElement("div");
  document.body.appendChild(host);
  const view = createRoot(host);
  const pills = () => Array.from(document.querySelectorAll(".app_loading_toast"));
  try {
    act(() => view.render(tree(false)));
    expect(pills()).toEqual([]);
    act(() => vi.advanceTimersByTime(800));
    const [pill] = pills();
    expect(pills()).toHaveLength(1);
    expect(pill.textContent).toBe("common.loading");
    act(() => view.render(tree(true)));
    act(() => vi.advanceTimersByTime(250));
    expect(pills()).toEqual([pill]);
    act(() => view.render(tree(false)));
    expect(pills()).toEqual([pill]);
    expect(pill.getAttribute("data-state")).toBe("open");
  } finally {
    act(() => view.unmount());
    host.remove();
  }
  expect(pills()).toEqual([]);
});
