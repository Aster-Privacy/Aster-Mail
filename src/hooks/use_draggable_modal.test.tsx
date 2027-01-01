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
import { act, type PointerEvent as ReactPointerEvent } from "react";
import { createRoot, type Root } from "react-dom/client";

import { use_draggable_modal } from "./use_draggable_modal";

vi.mock("@/lib/drag_selection_lock", () => ({
  begin_drag_selection_guard: () => () => {},
  capture_drag_pointer: () => {},
  is_drag_handle_target: () => true,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let modal: ReturnType<typeof use_draggable_modal>;

const MODAL_SIZE = { width: 700, height: 600 };

function Probe() {
  modal = use_draggable_modal(true, MODAL_SIZE);

  return null;
}

function set_window(width: number, height: number) {
  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    value: width,
    writable: true,
  });
  Object.defineProperty(window, "innerHeight", {
    configurable: true,
    value: height,
    writable: true,
  });
}

function drag_to(x: number, y: number) {
  const parent = document.createElement("div");
  const handle = document.createElement("div");

  parent.appendChild(handle);
  parent.getBoundingClientRect = () => ({ left: 0, top: 0 }) as DOMRect;
  act(() =>
    modal.handle_drag_start({
      button: 0,
      clientX: 0,
      clientY: 0,
      currentTarget: handle,
      target: handle,
      preventDefault: () => {},
    } as unknown as ReactPointerEvent),
  );
  act(() => {
    window.dispatchEvent(
      new MouseEvent("mousemove", { clientX: x, clientY: y }),
    );
    window.dispatchEvent(new MouseEvent("mouseup"));
  });
}

describe("use_draggable_modal", () => {
  const original = { width: window.innerWidth, height: window.innerHeight };
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    set_window(1600, 1000);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<Probe />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    set_window(original.width, original.height);
  });

  it("moves a dragged window back into view when the browser shrinks", () => {
    drag_to(850, 380);
    expect(modal.position).toEqual({ x: 850, y: 380 });

    set_window(1000, 700);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });

    expect(modal.position).toEqual({ x: 300, y: 100 });
  });

  it("leaves a window that still fits where it is", () => {
    drag_to(100, 50);
    set_window(1200, 900);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });

    expect(modal.position).toEqual({ x: 100, y: 50 });
  });
});
