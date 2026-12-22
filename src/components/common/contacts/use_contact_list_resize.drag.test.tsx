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
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { use_contact_list_resize } from "./use_contact_list_resize";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const STORAGE_KEY = "aster_contact_list_width";
const CONTAINER_WIDTH = 1400;

let render_count = 0;

function Harness() {
  const container_ref = useRef<HTMLDivElement>(null);
  const resize = use_contact_list_resize(container_ref);

  render_count += 1;

  return (
    <div ref={container_ref} data-testid="split" data-width={resize.width}>
      <div className="contact_list_pane" />
      <div
        role="separator"
        onDoubleClick={resize.handle_reset}
        onKeyDown={resize.handle_key_down}
        onPointerDown={resize.handle_pointer_down}
      />
    </div>
  );
}

describe("use_contact_list_resize drag", () => {
  let host: HTMLDivElement;
  let root: Root;
  let frames: Map<number, FrameRequestCallback>;
  let next_frame_id = 0;

  const split = () => host.querySelector<HTMLElement>('[data-testid="split"]')!;
  const pane = () => host.querySelector<HTMLElement>(".contact_list_pane")!;
  const handle = () => host.querySelector<HTMLElement>('[role="separator"]')!;

  const fire = (type: string, client_x: number) =>
    act(async () => {
      handle().dispatchEvent(
        new MouseEvent(type, {
          bubbles: true,
          button: 0,
          cancelable: true,
          clientX: client_x,
        }),
      );
    });

  const run_frames = () =>
    act(async () => {
      const pending = Array.from(frames.values());

      frames.clear();
      pending.forEach((callback) => callback(0));
    });

  beforeEach(async () => {
    localStorage.clear();
    frames = new Map();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      next_frame_id += 1;
      frames.set(next_frame_id, callback);

      return next_frame_id;
    });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
      CONTAINER_WIDTH,
    );
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, CONTAINER_WIDTH, 800),
    );
    HTMLElement.prototype.setPointerCapture = () => {};
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    await act(async () => root.render(<Harness />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("moves the list without rendering the page on each pointer move", async () => {
    const renders_before = render_count;

    await fire("pointerdown", 520);
    for (let x = 521; x <= 640; x += 1) await fire("pointermove", x);
    await run_frames();

    expect(render_count - renders_before).toBe(0);
    expect(pane().style.width).toBe("640px");
  });

  it("applies one width per frame", async () => {
    await fire("pointerdown", 520);
    await fire("pointermove", 560);
    await fire("pointermove", 600);

    expect(frames.size).toBe(1);
    await run_frames();
    expect(pane().style.width).toBe("600px");
  });

  it("saves the width only when the drag ends", async () => {
    await fire("pointerdown", 520);
    await fire("pointermove", 610);
    await run_frames();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();

    await fire("pointermove", 700);
    await fire("pointerup", 700);

    expect(localStorage.getItem(STORAGE_KEY)).toBe("700");
    expect(split().dataset.width).toBe("700");
    expect(pane().style.width).toBe("");
    expect(frames.size).toBe(0);
  });

  it("leaves the saved width alone when the divider is only clicked", async () => {
    await fire("pointerdown", 520);
    await fire("pointerup", 520);

    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("measures from the right edge in right-to-left layouts", async () => {
    split().style.direction = "rtl";
    await fire("pointerdown", 880);
    await fire("pointermove", 800);
    await fire("pointerup", 800);

    expect(split().dataset.width).toBe("600");
  });

  it("stops following the pointer when the page closes mid-drag", async () => {
    const separator = handle();

    await fire("pointerdown", 520);
    await fire("pointermove", 610);
    await act(async () => root.render(null));

    separator.dispatchEvent(new MouseEvent("pointermove", { clientX: 700 }));
    separator.dispatchEvent(new MouseEvent("pointerup", { clientX: 700 }));

    expect(frames.size).toBe(0);
    expect(document.body.style.cursor).toBe("");
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
