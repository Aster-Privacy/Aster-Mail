// @vitest-environment jsdom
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
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { use_submenu_hover_intent } from "./submenu_hover_intent";

function move(trigger: HTMLDivElement) {
  return {
    pointerType: "mouse",
    currentTarget: trigger,
  } as unknown as React.PointerEvent<HTMLDivElement>;
}

type HoverIntent = ReturnType<typeof use_submenu_hover_intent>;

let root: Root | null = null;

function render_hover_intent(): { current: HoverIntent } {
  const result = {} as { current: HoverIntent };

  function probe() {
    result.current = use_submenu_hover_intent({});

    return null;
  }

  root = createRoot(document.createElement("div"));
  act(() => root?.render(createElement(probe)));

  return result;
}

describe("use_submenu_hover_intent", () => {
  beforeEach(() => {
    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
  });
  afterEach(() => {
    act(() => root?.unmount());
    vi.useRealTimers();
  });

  it("opens a submenu when the pointer rests on its trigger", () => {
    const trigger = document.createElement("div");
    const click = vi.spyOn(trigger, "click");
    const result = render_hover_intent();

    act(() => result.current.onPointerMove(move(trigger)));
    act(() => vi.advanceTimersByTime(100));

    expect(click).toHaveBeenCalledTimes(1);
  });

  it("does nothing when the pointer only passes over the trigger", () => {
    const trigger = document.createElement("div");
    const click = vi.spyOn(trigger, "click");
    const result = render_hover_intent();

    act(() => result.current.onPointerMove(move(trigger)));
    act(() => vi.advanceTimersByTime(40));
    act(() => result.current.onPointerLeave(move(trigger)));
    act(() => vi.advanceTimersByTime(100));

    expect(click).not.toHaveBeenCalled();
  });

  function open_menu() {
    const menu = document.createElement("div");
    const trigger = document.createElement("div");
    const sibling = document.createElement("div");

    menu.setAttribute("role", "menu");
    trigger.setAttribute("aria-expanded", "true");
    for (const item of [trigger, sibling]) {
      item.setAttribute("role", "menuitem");
      item.tabIndex = -1;
      menu.appendChild(item);
    }
    document.body.appendChild(menu);
    trigger.focus();

    const result = render_hover_intent();
    const hover = () =>
      sibling.dispatchEvent(new MouseEvent("pointermove", { bubbles: true }));

    act(() => result.current.onPointerLeave(move(trigger)));

    return { menu, trigger, sibling, hover };
  }

  it("hands focus to another item once the pointer rests on it", () => {
    const { menu, sibling, hover } = open_menu();

    hover();
    vi.advanceTimersByTime(150);

    expect(document.activeElement).toBe(sibling);
    menu.remove();
  });

  it("keeps the submenu while the pointer crosses items on its way", () => {
    const { menu, trigger, hover } = open_menu();

    for (let step = 0; step < 6; step += 1) {
      hover();
      vi.advanceTimersByTime(60);
    }
    menu.dispatchEvent(new MouseEvent("pointerleave"));
    vi.advanceTimersByTime(500);

    expect(document.activeElement).toBe(trigger);
    menu.remove();
  });
});
