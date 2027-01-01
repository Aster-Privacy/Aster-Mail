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
import type { DecryptedCalendarEvent } from "@/types/calendar";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  AllDayStrip,
  DayTimeline,
} from "@/components/layout/desktop_calendar_day_view";
import { event_fill_color } from "@/components/layout/desktop_calendar_colors";
import { layout_day } from "@/components/layout/desktop_calendar_timeline_layout";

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

describe("event states in the day view", () => {
  let container: HTMLDivElement;
  let root: Root;

  const day = new Date(2026, 11, 9);
  const now = new Date(2026, 11, 9, 12);
  const formatters = {
    time: new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    hour: new Intl.DateTimeFormat("en-GB", { hour: "2-digit" }),
  };

  const make_event = (
    overrides: Partial<DecryptedCalendarEvent>,
  ): DecryptedCalendarEvent =>
    ({
      id: "event",
      calendar_id: "cal",
      title: "Event",
      location: "",
      starts_at: new Date(2026, 11, 9, 14).toISOString(),
      ends_at: new Date(2026, 11, 9, 15).toISOString(),
      is_all_day: false,
      status: "confirmed",
      event_kind: "default",
      is_completed: false,
      color: null,
      attendees: [],
      recurrence: null,
      recurrence_master_id: null,
      ...overrides,
    }) as DecryptedCalendarEvent;

  const all_day = (start: number, end: number) => ({
    is_all_day: true,
    starts_at: new Date(2026, 11, start).toISOString(),
    ends_at: new Date(2026, 11, end).toISOString(),
  });

  const render = async (
    events: DecryptedCalendarEvent[],
    fades_past?: boolean,
  ) => {
    const layout = layout_day(events, day);
    const color_of = () => "#3b82f6";

    await act(async () => {
      root.render(
        <>
          <AllDayStrip
            color_of={color_of}
            events={layout.all_day}
            fades_past={fades_past}
            now={now}
            on_open={() => {}}
          />
          <DayTimeline
            is_today
            color_of={color_of}
            day={day}
            draft={null}
            draft_color=""
            draft_title=""
            fades_past={fades_past}
            formatters={formatters}
            layout={layout}
            now={now}
            scroll_minute={0}
            on_draft={() => {}}
            on_draft_preview={() => {}}
            on_open={() => {}}
          />
        </>,
      );
    });
  };

  const chip = (id: string) =>
    container.querySelector<HTMLElement>(`[data-event-id="${id}"]`)!;
  const is_dimmed = (id: string) =>
    chip(id).classList.contains("calendar_panel_event_past");

  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", FakeResizeObserver);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.unstubAllGlobals();
  });

  it("shows canceled events gray and dimmed", async () => {
    await render([
      make_event({ id: "timed", status: "cancelled" }),
      make_event({ id: "day", status: "cancelled", ...all_day(9, 10) }),
      make_event({ id: "kept" }),
    ]);

    for (const id of ["timed", "day"]) {
      expect(is_dimmed(id)).toBe(true);
      expect(chip(id).getAttribute("style")).toContain(
        `--cal_color: ${event_fill_color("#9aa0a6")}`,
      );
    }
    expect(is_dimmed("kept")).toBe(false);
    expect(chip("kept").getAttribute("style")).not.toContain(
        `--cal_color: ${event_fill_color("#9aa0a6")}`,
      );
  });

  it("marks tentative and ended all-day events", async () => {
    await render([
      make_event({ id: "maybe", status: "tentative", ...all_day(9, 10) }),
    ]);
    expect(
      chip("maybe").classList.contains("calendar_panel_event_tentative"),
    ).toBe(true);
    expect(is_dimmed("maybe")).toBe(false);

    await act(async () => {
      root.render(
        <AllDayStrip
          color_of={() => "#3b82f6"}
          events={[make_event({ id: "old", ...all_day(7, 8) })]}
          now={now}
          on_open={() => {}}
        />,
      );
    });
    expect(is_dimmed("old")).toBe(true);
  });

  it("keeps past events bright when dimming is off, but not canceled ones", async () => {
    const past = {
      starts_at: new Date(2026, 11, 9, 8).toISOString(),
      ends_at: new Date(2026, 11, 9, 9).toISOString(),
    };
    const events = [
      make_event({ id: "past", ...past }),
      make_event({ id: "canceled", status: "cancelled", ...past }),
    ];

    await render(events);
    expect(is_dimmed("past")).toBe(true);

    await render(events, false);
    expect(is_dimmed("past")).toBe(false);
    expect(is_dimmed("canceled")).toBe(true);
  });

  it("shows an empty box for open tasks and a checked box for done ones", async () => {
    await render([
      make_event({ id: "open", event_kind: "task" }),
      make_event({ id: "done", event_kind: "task", is_completed: true }),
      make_event({ id: "open_day", event_kind: "task", ...all_day(9, 10) }),
    ]);

    for (const id of ["open", "open_day"]) {
      expect(
        chip(id).querySelector('[data-testid="event-task-icon"]'),
      ).not.toBeNull();
      expect(
        chip(id).querySelector('[data-testid="event-done-icon"]'),
      ).toBeNull();
      expect(is_dimmed(id)).toBe(false);
    }
    expect(
      chip("done").querySelector('[data-testid="event-done-icon"]'),
    ).not.toBeNull();
    expect(is_dimmed("done")).toBe(true);
  });

  it("shows the real times of an overnight event on both days", async () => {
    for (const offset of [0, -1]) {
      await render([
        make_event({
          id: "night",
          starts_at: new Date(2026, 11, 9 + offset, 22).toISOString(),
          ends_at: new Date(2026, 11, 10 + offset, 2).toISOString(),
        }),
      ]);

      const shown = `${chip("night").textContent} ${chip("night").getAttribute("aria-label")}`;

      expect(shown).toContain("22:00");
      expect(shown).toContain("02:00");
    }
  });
});
