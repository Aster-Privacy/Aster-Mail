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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  DESKTOP_WINDOW_MIN_ENTRIES,
  use_desktop_list_window,
  type DesktopListWindow,
} from "./use_desktop_list_window";

import { MOBILE_ROW_ESTIMATE_PX } from "@/components/mobile/list_window";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let latest: DesktopListWindow;
let scroller: HTMLDivElement;

function Probe(props: {
  count: number;
  enabled?: boolean;
  reset_key?: string;
}) {
  latest = use_desktop_list_window({
    entries_count: props.count,
    scroller,
    enabled: props.enabled ?? true,
    reset_key: props.reset_key ?? "inbox",
  });

  return null;
}

function render(props: Parameters<typeof Probe>[0]) {
  act(() => root.render(<Probe {...props} />));
}

function scroll_to(top: number) {
  act(() => {
    scroller.scrollTop = top;
    scroller.dispatchEvent(new Event("scroll"));
  });
}

beforeEach(() => {
  vi.stubGlobal("requestAnimationFrame", (run: FrameRequestCallback) => {
    run(0);

    return 0;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {});
  scroller = document.createElement("div");
  Object.defineProperty(scroller, "clientHeight", { value: 800 });
  document.body.appendChild(scroller);
  root = createRoot(document.createElement("div"));
});

afterEach(() => {
  act(() => root.unmount());
  scroller.remove();
  vi.unstubAllGlobals();
});

describe("use_desktop_list_window", () => {
  it("renders only a window of a long list with spacers for the rest", () => {
    render({ count: 1000 });
    const { start, end, top_pad, bottom_pad } = latest.window;

    expect(start).toBe(0);
    expect(end).toBeGreaterThan(10);
    expect(end).toBeLessThan(100);
    expect(top_pad + bottom_pad + (end - start) * MOBILE_ROW_ESTIMATE_PX).toBe(
      1000 * MOBILE_ROW_ESTIMATE_PX,
    );
  });

  it("moves the window as the list scrolls", () => {
    render({ count: 1000 });
    scroll_to(500 * MOBILE_ROW_ESTIMATE_PX);

    expect(latest.window.start).toBeGreaterThan(400);
    expect(latest.window.end).toBeGreaterThan(500);
    expect(latest.window.top_pad).toBe(
      latest.window.start * MOBILE_ROW_ESTIMATE_PX,
    );
  });

  it("renders everything for short lists or when off", () => {
    render({ count: DESKTOP_WINDOW_MIN_ENTRIES });
    expect(latest.window).toEqual({
      start: 0,
      end: DESKTOP_WINDOW_MIN_ENTRIES,
      top_pad: 0,
      bottom_pad: 0,
    });

    render({ count: 1000, enabled: false });
    expect(latest.window.end).toBe(1000);
  });

  it("uses measured heights for offsets", () => {
    render({ count: 1000 });
    const row = document.createElement("div");

    Object.defineProperty(row, "offsetHeight", { value: 200 });
    act(() => latest.measure_ref(0)(row));

    expect(latest.offset_of(1)).toBe(200);
    expect(latest.offset_of(2)).toBe(200 + 200);
  });

  it("scrolls an unrendered entry into the window", () => {
    render({ count: 1000 });
    act(() => latest.reveal(700));

    expect(scroller.scrollTop).toBeGreaterThan(600 * MOBILE_ROW_ESTIMATE_PX);
    expect(latest.window.start).toBeLessThanOrEqual(700);
    expect(latest.window.end).toBeGreaterThan(700);
  });

  it("leaves the scroll alone for an entry already in view", () => {
    render({ count: 1000 });
    act(() => latest.reveal(3));

    expect(scroller.scrollTop).toBe(0);
  });

  it("forgets measured heights when the list is reset", () => {
    render({ count: 1000 });
    const row = document.createElement("div");

    Object.defineProperty(row, "offsetHeight", { value: 200 });
    act(() => latest.measure_ref(0)(row));
    render({ count: 1000, reset_key: "archive" });

    expect(latest.offset_of(1)).toBe(MOBILE_ROW_ESTIMATE_PX);
  });
});
