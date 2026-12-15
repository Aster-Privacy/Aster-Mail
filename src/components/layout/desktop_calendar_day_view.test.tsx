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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { DayTimeline } from "@/components/layout/desktop_calendar_day_view";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

const HOUR = 48;

let resize_callbacks: Array<() => void> = [];

class FakeResizeObserver {
  callback: () => void;

  constructor(callback: () => void) {
    this.callback = callback;
    resize_callbacks.push(callback);
  }

  observe() {}

  disconnect() {
    resize_callbacks = resize_callbacks.filter((cb) => cb !== this.callback);
  }
}

describe("DayTimeline draft visibility", () => {
  let container: HTMLDivElement;
  let root: Root;
  let client_height = 600;

  const formatters = {
    time: new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }),
    hour: new Intl.DateTimeFormat("en", { hour: "numeric" }),
  };

  const render = async (
    draft: { start_minute: number; end_minute: number } | null,
    bottom_inset = 0,
    scroll_minute = 8 * 60,
  ) => {
    await act(async () => {
      root.render(
        <DayTimeline
          color_of={() => ""}
          day={new Date(2026, 11, 9)}
          draft={draft}
          draft_color=""
          draft_title=""
          formatters={formatters}
          is_today={false}
          layout={{ all_day: [], timed: [] }}
          now={new Date(2026, 11, 9, 9)}
          bottom_inset={bottom_inset}
          scroll_minute={scroll_minute}
          on_draft={() => {}}
          on_draft_preview={() => {}}
          on_open={() => {}}
        />,
      );
    });
  };

  const scroller = () =>
    container.querySelector<HTMLElement>(
      '[data-testid="desktop_calendar_timeline"]',
    )!;

  beforeEach(() => {
    resize_callbacks = [];
    client_height = 600;
    vi.stubGlobal("ResizeObserver", FakeResizeObserver);
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(
      () => client_height,
    );
    const scroll_tops = new WeakMap<Element, number>();

    vi.spyOn(Element.prototype, "scrollTop", "get").mockImplementation(
      function (this: Element) {
        return scroll_tops.get(this) ?? 0;
      },
    );
    vi.spyOn(Element.prototype, "scrollTop", "set").mockImplementation(
      function (this: Element, value: number) {
        scroll_tops.set(this, value);
      },
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("keeps the draft in view when the timeline gets shorter", async () => {
    await render(null);
    expect(scroller().scrollTop).toBe(8 * HOUR - 12);

    const draft = { start_minute: 17 * 60 + 30, end_minute: 18 * 60 };

    await render(draft);
    expect(scroller().scrollTop).toBe(8 * HOUR - 12);

    client_height = 300;
    act(() => resize_callbacks.forEach((callback) => callback()));

    const top = scroller().scrollTop;
    const bottom = top + client_height;

    expect(top).toBeLessThanOrEqual(draft.start_minute * (HOUR / 60));
    expect(bottom).toBeGreaterThanOrEqual(draft.end_minute * (HOUR / 60));
  });

  it("keeps the draft above the form that covers the bottom of the timeline", async () => {
    await render(null);

    const draft = { start_minute: 22 * 60 + 30, end_minute: 23 * 60 };

    await render(draft, 240);

    const scroller_node = scroller();
    const visible_bottom = scroller_node.scrollTop + client_height - 240;

    expect(scroller_node.style.paddingBottom).toBe("240px");
    expect(visible_bottom).toBeGreaterThanOrEqual(
      draft.end_minute * (HOUR / 60),
    );
  });

  it("opens on a whole hour so the top label is never cut off", async () => {
    await render(null, 0, 12 * 60 + 10);

    expect(scroller().scrollTop).toBe(12 * HOUR - 12);
  });

  it("follows the scroll target when it changes on the same day", async () => {
    await render(null, 0, 0);
    expect(scroller().scrollTop).toBe(0);

    await render(null, 0, 14 * 60);
    expect(scroller().scrollTop).toBe(14 * HOUR - 12);
  });

  it("scrolls up to a draft above the visible hours", async () => {
    await render({ start_minute: 6 * 60, end_minute: 6 * 60 + 30 });

    expect(scroller().scrollTop).toBeLessThanOrEqual(6 * HOUR);
  });

  it("closes the day with a line at midnight and room below it", async () => {
    await render(null);

    const day_end = document.querySelector<HTMLElement>(
      '[data-testid="desktop_calendar_day_end"]',
    );
    const track = scroller().firstElementChild as HTMLElement;

    expect(day_end?.style.top).toBe(`${24 * HOUR}px`);
    expect(parseFloat(track.style.height)).toBeGreaterThan(
      24 * HOUR + parseFloat(track.style.paddingTop),
    );
  });
});
