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
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  group_by_mail_date,
  group_by_mail_sender,
  mail_date_group_key,
  use_mail_date_groups,
} from "./mail_date_groups";

import { set_display_time_zone } from "@/utils/date_format";
import { get_first_week_day } from "@/utils/search_operators/dates";
import { set_display_week_start } from "@/utils/week_start";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function renderHook<T>(hook: () => T) {
  const result = { current: undefined as unknown as T };
  const root = createRoot(document.createElement("div"));

  function Probe() {
    result.current = hook();

    return null;
  }

  act(() => {
    root.render(createElement(Probe));
  });

  return {
    result,
    rerender: () =>
      act(() => {
        root.render(createElement(Probe));
      }),
  };
}

const wednesday = new Date("2026-12-16T15:00:00Z");

function at(iso: string): { id: string; raw_timestamp: string } {
  return { id: iso, raw_timestamp: iso };
}

describe("mail_date_group_key", () => {
  beforeEach(() => {
    set_display_time_zone("Europe/Lisbon");
    set_display_week_start("monday");
  });

  afterEach(() => {
    set_display_time_zone(undefined);
    set_display_week_start(undefined);
  });

  it("buckets a message into the most recent group it fits", () => {
    const cases: [string, string][] = [
      ["2026-12-17T09:00:00Z", "today"],
      ["2026-12-16T00:30:00Z", "today"],
      ["2026-12-15T23:59:00Z", "yesterday"],
      ["2026-12-15T00:00:00Z", "yesterday"],
      ["2026-12-14T10:00:00Z", "this_week"],
      ["2026-12-13T23:59:00Z", "last_week"],
      ["2026-12-07T00:00:00Z", "last_week"],
      ["2026-12-06T23:59:00Z", "this_month"],
      ["2026-12-01T00:00:00Z", "this_month"],
      ["2026-11-30T23:59:00Z", "last_month"],
      ["2026-11-01T00:00:00Z", "last_month"],
      ["2026-10-31T23:59:00Z", "older"],
    ];

    for (const [timestamp, key] of cases) {
      expect([timestamp, mail_date_group_key(timestamp, wednesday)]).toEqual([
        timestamp,
        key,
      ]);
    }
  });

  it("files unreadable dates under older", () => {
    expect(mail_date_group_key("", wednesday)).toBe("older");
    expect(mail_date_group_key("not a date", wednesday)).toBe("older");
  });

  it("keeps yesterday as its own group on the first day of the week", () => {
    const monday = new Date("2026-12-14T09:00:00Z");

    expect(mail_date_group_key("2026-12-13T12:00:00Z", monday)).toBe(
      "yesterday",
    );
    expect(mail_date_group_key("2026-12-12T12:00:00Z", monday)).toBe(
      "last_week",
    );
  });

  it("lets last week reach into the previous month", () => {
    const second = new Date("2026-12-02T12:00:00Z");

    expect(mail_date_group_key("2026-11-30T10:00:00Z", second)).toBe(
      "this_week",
    );
    expect(mail_date_group_key("2026-11-25T10:00:00Z", second)).toBe(
      "last_week",
    );
    expect(mail_date_group_key("2026-11-20T10:00:00Z", second)).toBe(
      "last_month",
    );
  });

  it("starts the week on the configured day", () => {
    const sunday = "2026-12-13T12:00:00Z";

    expect(mail_date_group_key(sunday, wednesday)).toBe("last_week");
    set_display_week_start("sunday");
    expect(mail_date_group_key(sunday, wednesday)).toBe("this_week");
  });

  it("draws day lines in the display time zone", () => {
    const noon = new Date("2026-12-16T12:00:00Z");
    const evening = "2026-12-15T20:00:00Z";

    expect(mail_date_group_key(evening, noon)).toBe("yesterday");
    set_display_time_zone("Asia/Tokyo");
    expect(mail_date_group_key(evening, noon)).toBe("today");
  });

  it("finds yesterday's midnight across a daylight saving change", () => {
    const after_change = new Date("2026-10-26T12:00:00Z");

    expect(mail_date_group_key("2026-10-24T23:30:00Z", after_change)).toBe(
      "yesterday",
    );
    expect(mail_date_group_key("2026-10-24T22:30:00Z", after_change)).toBe(
      "last_week",
    );
  });
});

describe("group_by_mail_date", () => {
  beforeEach(() => {
    set_display_time_zone("Europe/Lisbon");
    set_display_week_start("monday");
  });

  afterEach(() => {
    set_display_time_zone(undefined);
    set_display_week_start(undefined);
  });

  const newest_first = [
    at("2026-12-16T10:00:00Z"),
    at("2026-12-16T08:00:00Z"),
    at("2026-12-15T10:00:00Z"),
    at("2026-11-02T10:00:00Z"),
  ];

  it("splits a date-ordered list into groups without reordering it", () => {
    const groups = group_by_mail_date(newest_first, wednesday);

    expect(groups?.map((g) => g.key)).toEqual([
      "today",
      "yesterday",
      "last_month",
    ]);
    expect(groups?.flatMap((g) => g.items)).toEqual(newest_first);
  });

  it("follows an oldest-first list", () => {
    const groups = group_by_mail_date([...newest_first].reverse(), wednesday, {
      oldest_first: true,
    });

    expect(groups?.map((g) => g.key)).toEqual([
      "last_month",
      "yesterday",
      "today",
    ]);
  });

  it("files a stray message under the header around it", () => {
    const stray = at("2026-11-02T09:00:00Z");
    const groups = group_by_mail_date(
      [newest_first[0], stray, newest_first[1], newest_first[2]],
      wednesday,
    );

    expect(groups?.map((g) => [g.key, g.items.length])).toEqual([
      ["today", 3],
      ["yesterday", 1],
    ]);
  });

  it("files a stray message at the top under the header below it", () => {
    const stray = at("2026-11-02T09:00:00Z");
    const groups = group_by_mail_date([stray, ...newest_first], wednesday);

    expect(groups?.map((g) => [g.key, g.items.length])).toEqual([
      ["today", 3],
      ["yesterday", 1],
      ["last_month", 1],
    ]);
  });

  it("files a stray message in an oldest-first list", () => {
    const oldest_first = [...newest_first].reverse();
    const stray = at("2026-12-16T09:00:00Z");
    const groups = group_by_mail_date(
      [
        oldest_first[0],
        stray,
        oldest_first[1],
        oldest_first[2],
        oldest_first[3],
      ],
      wednesday,
      { oldest_first: true },
    );

    expect(groups?.map((g) => [g.key, g.items.length])).toEqual([
      ["last_month", 2],
      ["yesterday", 1],
      ["today", 2],
    ]);
  });

  it("trusts the sort order over a stray first row", () => {
    const groups = group_by_mail_date(
      [
        at("2026-11-02T09:00:00Z"),
        at("2026-12-16T10:00:00Z"),
        at("2026-12-16T08:00:00Z"),
        at("2026-12-15T10:00:00Z"),
        at("2026-12-09T10:00:00Z"),
      ],
      wednesday,
    );

    expect(groups?.map((g) => [g.key, g.items.length])).toEqual([
      ["today", 3],
      ["yesterday", 1],
      ["last_week", 1],
    ]);
  });

  it("shows no headers when more than a stray row is out of order", () => {
    const groups = group_by_mail_date(
      [
        at("2026-12-16T10:00:00Z"),
        at("2026-12-16T09:00:00Z"),
        at("2026-11-02T10:00:00Z"),
        at("2026-11-03T10:00:00Z"),
        at("2026-12-15T10:00:00Z"),
        at("2026-12-15T09:00:00Z"),
        at("2026-12-14T10:00:00Z"),
      ],
      wednesday,
    );

    expect(groups).toBeNull();
  });

  it("reads the message date, not the time shown in the row", () => {
    const groups = group_by_mail_date(
      [
        { timestamp: "10:00", raw_timestamp: "2026-12-16T10:00:00Z" },
        { timestamp: "Nov 2", raw_timestamp: "2026-11-02T10:00:00Z" },
      ],
      wednesday,
    );

    expect(groups?.map((g) => g.key)).toEqual(["today", "last_month"]);
  });

  it("shows no headers when a row has no readable date", () => {
    const groups = group_by_mail_date(
      [
        { timestamp: "10:00", raw_timestamp: "2026-12-16T10:00:00Z" },
        { timestamp: "Dec 9" },
      ],
      wednesday,
    );

    expect(groups).toBeNull();
  });

  it("returns no groups for an empty list", () => {
    expect(group_by_mail_date([], wednesday)).toEqual([]);
  });
});

describe("use_mail_date_groups", () => {
  const items = [
    at("2026-12-16T10:00:00Z"),
    at("2026-12-15T10:00:00Z"),
    at("2026-12-14T10:00:00Z"),
  ];

  it("passes the list through untouched when headers are off", () => {
    const { result } = renderHook(() => use_mail_date_groups(items, false));

    expect(result.current.groups).toBeNull();
    expect(result.current.visible).toBe(items);
  });

  it("hides a collapsed group's rows and brings them back", () => {
    const { result } = renderHook(() =>
      use_mail_date_groups(items, true, { now: wednesday }),
    );

    expect(result.current.visible).toEqual(items);

    act(() => result.current.toggle("yesterday"));
    expect(result.current.collapsed.has("yesterday")).toBe(true);
    expect(result.current.visible).toEqual([items[0], items[2]]);
    expect(result.current.groups?.map((g) => g.items.length)).toEqual([
      1, 1, 1,
    ]);

    act(() => result.current.toggle("yesterday"));
    expect(result.current.visible).toEqual(items);
  });

  it("opens a collapsed group when the open email moves into it", () => {
    let open: string | null = items[0].id;
    const { result, rerender } = renderHook(() =>
      use_mail_date_groups(items, true, { now: wednesday, reveal: [open] }),
    );

    act(() => result.current.toggle("yesterday"));
    expect(result.current.collapsed.has("yesterday")).toBe(true);

    open = items[1].id;
    rerender();
    expect(result.current.collapsed.has("yesterday")).toBe(false);
  });

  it("lets the group holding the open email be collapsed", () => {
    const open = items[1].id;
    const { result, rerender } = renderHook(() =>
      use_mail_date_groups(items, true, { now: wednesday, reveal: [open] }),
    );

    act(() => result.current.toggle("yesterday"));
    rerender();
    expect(result.current.collapsed.has("yesterday")).toBe(true);
  });

  it("clears collapsed groups when the scope changes", () => {
    let scope = "inbox|";
    const { result, rerender } = renderHook(() =>
      use_mail_date_groups(items, true, { now: wednesday, scope }),
    );

    act(() => result.current.toggle("yesterday"));
    expect(result.current.visible).toEqual([items[0], items[2]]);

    scope = "trash|";
    rerender();
    expect(result.current.collapsed.size).toBe(0);
    expect(result.current.visible).toEqual(items);

    act(() => result.current.toggle("today"));
    scope = "inbox|";
    rerender();
    expect(result.current.collapsed.size).toBe(0);
  });

  it("starts the week on the locale's first day when none is set", () => {
    set_display_week_start(undefined);
    const sunday = new Date("2026-12-13T12:00:00Z");
    const monday_mail = at("2026-12-07T12:00:00Z");
    const week_start = get_first_week_day();
    const key = mail_date_group_key(monday_mail.raw_timestamp, sunday);

    expect(key).toBe(week_start === 1 ? "this_week" : "last_week");
  });

  it("opens the group of an open email that loads later", () => {
    let listed = [items[0], items[2]];
    const { result, rerender } = renderHook(() =>
      use_mail_date_groups(listed, true, {
        now: wednesday,
        reveal: [items[1].id],
      }),
    );

    act(() => result.current.toggle("yesterday"));
    listed = items;
    rerender();
    expect(result.current.collapsed.has("yesterday")).toBe(false);
  });
});

describe("group_by_mail_sender", () => {
  const row = (id: string, sender_sort_text?: string) => ({
    id,
    sender_sort_text,
  });

  it("puts each run of one sender under a header with its name", () => {
    const groups = group_by_mail_sender(
      [row("1", "Ana"), row("2", "Ana"), row("3", "Bruno")],
      "en",
    );

    expect(groups.map((g) => [g.label, g.items.map((i) => i.id)])).toEqual([
      ["Ana", ["1", "2"]],
      ["Bruno", ["3"]],
    ]);
  });

  it("joins spellings the sort treats as one sender", () => {
    const groups = group_by_mail_sender(
      [row("1", "João"), row("2", "joao"), row("3", "JOÃO")],
      "pt",
    );

    expect(groups).toHaveLength(1);
    expect(groups[0].label).toBe("João");
    expect(groups[0].key).toBe("sender:joao");
  });

  it("groups senders without a name by their address", () => {
    const groups = group_by_mail_sender(
      [row("1", "bob@example.test"), row("2", "bob@example.test")],
      "en",
    );

    expect(groups.map((g) => g.label)).toEqual(["bob@example.test"]);
  });

  it("gathers mail without a sender in one unnamed group", () => {
    const groups = group_by_mail_sender(
      [row("1", "Ana"), row("2", ""), row("3")],
      "en",
    );

    expect(groups.map((g) => [g.key, g.label])).toEqual([
      ["sender:ana", "Ana"],
      ["sender:", ""],
    ]);
    expect(groups[1].items.map((i) => i.id)).toEqual(["2", "3"]);
  });

  it("gives a sender that shows up twice a key per run", () => {
    const groups = group_by_mail_sender(
      [row("1", "Ana"), row("2", "Bruno"), row("3", "ana")],
      "en",
    );

    expect(groups.map((g) => g.key)).toEqual([
      "sender:ana",
      "sender:bruno",
      "sender:ana#2",
    ]);
  });

  it("returns no groups for an empty list", () => {
    expect(group_by_mail_sender([], "en")).toEqual([]);
  });
});

describe("use_mail_date_groups by sender", () => {
  it("groups by sender and collapses one sender's run", () => {
    const items = [
      {
        id: "1",
        raw_timestamp: "2020-01-01T10:00:00Z",
        sender_sort_text: "Ana",
      },
      {
        id: "2",
        raw_timestamp: "2026-01-01T10:00:00Z",
        sender_sort_text: "Bruno",
      },
    ];
    const { result, rerender } = renderHook(() =>
      use_mail_date_groups(items, true, { by: "sender" }),
    );

    expect(result.current.groups?.map((g) => g.key)).toEqual([
      "sender:ana",
      "sender:bruno",
    ]);
    act(() => result.current.toggle("sender:ana"));
    rerender();
    expect(result.current.visible.map((i) => i.id)).toEqual(["2"]);
  });
});

describe("group_by_mail_sender keys", () => {
  it("never gives a name ending in #2 the key of a second run", () => {
    const groups = group_by_mail_sender(
      [
        { id: "1", sender_sort_text: "bob" },
        { id: "2", sender_sort_text: "bob#2" },
        { id: "3", sender_sort_text: "bob" },
      ],
      "en",
    );
    const keys = groups.map((g) => g.key);

    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("use_mail_date_groups by sender on a list in date order", () => {
  const items = [
    {
      id: "1",
      raw_timestamp: "2026-01-02T10:00:00Z",
      sender_sort_text: "Bruno",
    },
    { id: "2", raw_timestamp: "2026-01-01T10:00:00Z", sender_sort_text: "Ana" },
  ];

  it("falls back to date headers when the rows are not in sender order", () => {
    const { result } = renderHook(() =>
      use_mail_date_groups(items, true, { by: "sender" }),
    );

    expect(
      result.current.groups?.some((g) => g.key.startsWith("sender:")),
    ).toBe(false);
    expect(result.current.groups?.length).toBeGreaterThan(0);
  });

  it("reads Z to A as sender order when sorting oldest first", () => {
    const { result } = renderHook(() =>
      use_mail_date_groups(items, true, { by: "sender", oldest_first: true }),
    );

    expect(result.current.groups?.map((g) => g.label)).toEqual([
      "Bruno",
      "Ana",
    ]);
  });

  it("keeps mail without a sender last in sender order", () => {
    const { result } = renderHook(() =>
      use_mail_date_groups(
        [
          {
            id: "1",
            raw_timestamp: "2026-01-02T10:00:00Z",
            sender_sort_text: "",
          },
          {
            id: "2",
            raw_timestamp: "2026-01-01T10:00:00Z",
            sender_sort_text: "Ana",
          },
        ],
        true,
        { by: "sender" },
      ),
    );

    expect(
      result.current.groups?.some((g) => g.key.startsWith("sender:")),
    ).toBe(false);
  });
});
