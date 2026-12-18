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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { build_measurement_controls } from "./measurement_controls";

class StubResizeObserver {
  observe(): void {}
  disconnect(): void {}
}

const mount = (content_height: number) => {
  const doc = document.implementation.createHTMLDocument("");
  const body = doc.body;

  Object.defineProperty(body, "scrollHeight", {
    configurable: true,
    get: () => content_height,
  });

  const frame_window = new EventTarget() as EventTarget & {
    ResizeObserver: typeof StubResizeObserver;
    getComputedStyle: (el: HTMLElement) => Partial<CSSStyleDeclaration>;
  };

  frame_window.ResizeObserver = StubResizeObserver;
  frame_window.getComputedStyle = () => ({ zoom: "1" });

  const iframe = {
    clientWidth: 0,
    contentDocument: doc,
    contentWindow: frame_window,
    parentElement: null,
    style: { height: "" },
  } as unknown as HTMLIFrameElement;
  const set_iframe_height = vi.fn();
  const controls = build_measurement_controls({
    iframe,
    email_id: undefined,
    base_zoom_ref: { current: 1 },
    document_ready_cleanup_ref: { current: null },
    mutation_observer_ref: { current: null },
    observer_ref: { current: null },
    raf_ref: { current: 0 },
    remeasure_ref: { current: null },
    on_document_ready_ref: { current: undefined },
    set_height_ready: vi.fn(),
    set_iframe_height,
  });

  return { body, controls, set_iframe_height };
};

const last_height = (spy: ReturnType<typeof vi.fn>) =>
  spy.mock.calls[spy.mock.calls.length - 1]?.[0];

describe("sizing the email frame for a very long message", () => {
  beforeEach(() => {
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);

      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("grows the frame to the full height of a body with thousands of lines", () => {
    const frame = mount(90000);

    frame.controls.attach_observer();

    expect(last_height(frame.set_iframe_height)).toBe("90008px");
  });

  it("leaves the body without its own vertical scroller", () => {
    const frame = mount(90000);

    frame.controls.attach_observer();

    expect(frame.body.style.getPropertyValue("overflow-y")).toBe("");
  });

  it("reveals a very long body at its full height", () => {
    const frame = mount(250000);

    frame.controls.reveal_content();

    expect(last_height(frame.set_iframe_height)).toBe("250008px");
    expect(frame.body.style.getPropertyValue("overflow-y")).toBe("");
  });

  it("keeps a short body at its measured height", () => {
    const frame = mount(400);

    frame.controls.attach_observer();

    expect(last_height(frame.set_iframe_height)).toBe("408px");
    expect(frame.body.style.getPropertyValue("overflow-y")).toBe("");
  });
});
