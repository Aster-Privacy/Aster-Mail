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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => key,
  }),
}));

const { StorageMeter } = await import("./storage_meter");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TB = 1024 ** 4;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render(
  used: number,
  total: number,
  handlers: { on_buy_more?: () => void; on_open?: () => void } = {},
) {
  act(() =>
    root!.render(
      <StorageMeter
        storage_percentage={total > 0 ? (used / total) * 100 : 0}
        storage_total_bytes={total}
        storage_used_bytes={used}
        {...handlers}
      />,
    ),
  );
}

function bar() {
  return container!.querySelector("[role='progressbar']");
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
});

describe("StorageMeter", () => {
  it("stays visible at low usage with matching figures", () => {
    render(1.2 * TB, 5 * TB, { on_buy_more: vi.fn() });

    expect(bar()?.getAttribute("aria-valuenow")).toBe("24");
    expect(container!.textContent).toContain("24%");
    expect(container!.textContent).toContain("1.2 TB common.of 5.0 TB");
    expect(container!.innerHTML).not.toMatch(/text-\[(9|10|11)px\]/);
  });

  it("draws no fill when nothing is stored", () => {
    render(0, TB);

    expect(bar()?.childElementCount).toBe(0);
    expect(container!.textContent).toContain("0%");
  });

  it("shows a placeholder until the quota is known", () => {
    render(0, 0);

    expect(bar()).toBeNull();
    expect(container!.querySelector("[aria-busy='true']")).not.toBeNull();
  });

  it("opens storage and offers more only when a handler is given", () => {
    const on_open = vi.fn();
    const on_buy_more = vi.fn();

    render(TB, 5 * TB, { on_open });
    expect(container!.textContent).not.toContain("common.buy_more_storage");

    render(TB, 5 * TB, { on_open, on_buy_more });
    const [open, buy_more] = Array.from(container!.querySelectorAll("button"));

    act(() => open.click());
    act(() => buy_more.click());
    expect(on_open).toHaveBeenCalledTimes(1);
    expect(on_buy_more).toHaveBeenCalledTimes(1);
  });
});
