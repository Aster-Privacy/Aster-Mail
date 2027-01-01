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
import { describe, expect, it } from "vitest";

import {
  DEFAULT_SIDEBAR_ORDER,
  ids_under_more,
  move_in_sidebar_order,
  resolve_sidebar_order,
  section_order_for,
  sidebar_segments,
  type SidebarOrderId,
} from "./sidebar_order";

const sections = ["mail", "folders", "labels", "aliases"];

describe("sidebar order", () => {
  it("starts from the default order", () => {
    expect(resolve_sidebar_order(undefined, undefined)).toEqual([
      ...DEFAULT_SIDEBAR_ORDER,
    ]);
  });

  it("keeps an earlier section order for people who never moved an item", () => {
    const order = resolve_sidebar_order(
      [],
      ["labels", "mail", "aliases", "folders"],
    );

    expect(order[0]).toBe("labels");
    expect(order[1]).toBe("inbox");
    expect(order.slice(-2)).toEqual(["aliases", "folders"]);
  });

  it("puts any item anywhere, folders between mailboxes included", () => {
    const moved = move_in_sidebar_order(
      [...DEFAULT_SIDEBAR_ORDER],
      "folders",
      1,
    );
    const saved = section_order_for(moved, sections);

    expect(resolve_sidebar_order(moved, saved)).toEqual(moved);
    expect(sidebar_segments(moved, [])).toMatchObject([
      { kind: "items", items: ["inbox"], more: [] },
      { kind: "section", id: "folders" },
      {
        kind: "items",
        items: ["sent", "scheduled", "snoozed", "drafts", "contacts"],
      },
      { kind: "section", id: "labels" },
      { kind: "section", id: "aliases" },
    ]);
  });

  it("follows a section order changed later by an older app", () => {
    const mine = move_in_sidebar_order([...DEFAULT_SIDEBAR_ORDER], "drafts", 1);
    const order = resolve_sidebar_order(mine, [
      "aliases",
      "mail",
      "folders",
      "labels",
    ]);

    expect(order.slice(0, 3)).toEqual(["aliases", "inbox", "drafts"]);
  });

  it("adds missing items next to their usual neighbor and drops unknown ones", () => {
    const without_sent = DEFAULT_SIDEBAR_ORDER.filter((id) => id !== "sent");

    expect(
      resolve_sidebar_order([...without_sent, "future_item"], sections),
    ).toEqual([...DEFAULT_SIDEBAR_ORDER]);
  });

  it("keeps section ids from newer apps when saving", () => {
    expect(
      section_order_for(
        ["labels", "inbox", "folders", "aliases"] as SidebarOrderId[],
        ["mail", "calendar", "folders", "labels", "aliases"],
      ),
    ).toEqual(["labels", "calendar", "mail", "folders", "aliases"]);
  });

  it("ends More at the next section and leaves hidden items out", () => {
    const order = resolve_sidebar_order(undefined, undefined);

    expect(ids_under_more(order).has("trash")).toBe(true);
    expect(ids_under_more(order).has("folders")).toBe(false);
    expect(sidebar_segments(order, ["spam", "labels"])).toMatchObject([
      { more: ["starred", "all", "archive", "trash", "subscriptions"] },
      { id: "folders" },
      { id: "aliases" },
    ]);
  });

  it("keeps More together when a section is dropped in the middle of it", () => {
    const start = [...DEFAULT_SIDEBAR_ORDER];
    const low = start.indexOf("trash");

    expect(move_in_sidebar_order(start, "folders", low)).toEqual(start);

    const labels = move_in_sidebar_order(start, "labels", low);

    expect(ids_under_more(labels)).toEqual(ids_under_more(start));
    expect(labels.slice(-3)).toEqual(["labels", "folders", "aliases"]);

    const high = move_in_sidebar_order(
      start,
      "folders",
      start.indexOf("starred"),
    );

    expect(ids_under_more(high)).toEqual(ids_under_more(start));
    expect(high.indexOf("folders")).toBe(high.indexOf("more") - 1);
  });

  it("steps a section over More in one press and back again", () => {
    const start = [...DEFAULT_SIDEBAR_ORDER];
    const above = move_in_sidebar_order(
      start,
      "folders",
      start.indexOf("folders") - 1,
      -1,
    );

    expect(above.indexOf("folders")).toBe(above.indexOf("more") - 1);
    expect(
      move_in_sidebar_order(above, "folders", above.indexOf("folders") + 1, 1),
    ).toEqual([...start]);
  });

  it("takes its items along when More moves past a section", () => {
    const start = [...DEFAULT_SIDEBAR_ORDER];
    const moved = move_in_sidebar_order(start, "more", start.length - 1);

    expect(ids_under_more(moved)).toEqual(ids_under_more(start));
    expect(moved.indexOf("more")).toBeGreaterThan(moved.indexOf("folders"));
  });
});
