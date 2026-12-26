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
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

const { use_editor } = await import("./use_editor");
const { ImageResizeOverlay } =
  await import("@/components/compose/image_resize_overlay");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let api: ReturnType<typeof use_editor>;
let owner_renders = 0;
let frames = new Map<number, FrameRequestCallback>();
let next_frame = 1;
const commit = vi.fn();

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const container_ref = useRef<HTMLDivElement | null>(null);

  api = use_editor({ editor_ref, on_change: commit });
  owner_renders += 1;

  return (
    <div ref={container_ref}>
      <div
        ref={editor_ref}
        contentEditable
        data-compose-editor=""
        suppressContentEditableWarning
      />
      <ImageResizeOverlay container_ref={container_ref} editor={api} />
    </div>
  );
}

function pointer(type: string, x: number): Event {
  return Object.assign(new Event(type, { cancelable: true }), {
    pointerId: 1,
    clientX: x,
    clientY: 0,
  });
}

function move(...positions: number[]): void {
  act(() => {
    for (const x of positions) {
      document.dispatchEvent(pointer("pointermove", x));
    }
  });
}

function run_frame(): void {
  const pending = [...frames.values()];

  frames = new Map();
  act(() => pending.forEach((callback) => callback(0)));
}

const image = () => container!.querySelector("img")!;
const outline = () =>
  container!.querySelector<HTMLElement>("[data-image-resize-overlay]")!;

describe("dragging an image resize handle", () => {
  beforeEach(() => {
    frames = new Map();
    commit.mockClear();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      frames.set(next_frame, callback);

      return next_frame++;
    });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root!.render(<Harness />));
    container.querySelector("[data-compose-editor]")!.innerHTML =
      '<img src="data:image/png;base64,iVBORw0KGgo=" style="width: 200px">';
    act(() => {
      image().click();
    });
    act(() => {
      api.start_image_resize(
        {
          pointerType: "mouse",
          button: 0,
          pointerId: 1,
          clientX: 0,
          clientY: 0,
          preventDefault: () => undefined,
          stopPropagation: () => undefined,
        } as unknown as React.PointerEvent,
        "se",
      );
    });
    owner_renders = 0;
  });

  afterEach(() => {
    act(() => root!.unmount());
    container!.remove();
    vi.unstubAllGlobals();
  });

  it("moves only the outline while dragging", () => {
    move(10, 20, 30);

    expect(frames.size).toBe(1);

    run_frame();

    expect(image().style.width).toBe("200px");
    expect(outline().style.width).toBe("230px");
    expect(owner_renders).toBe(0);
    expect(commit).not.toHaveBeenCalled();
  });

  it("resizes the image and commits once on release", () => {
    move(10);
    run_frame();
    move(40, 50);
    act(() => {
      document.dispatchEvent(pointer("pointerup", 50));
    });

    expect(image().style.width).toBe("250px");
    expect(commit).toHaveBeenCalledTimes(1);
    expect(commit.mock.calls[0][0]).toContain("width: 250px");

    run_frame();
    move(90);
    run_frame();

    expect(image().style.width).toBe("250px");
    expect(commit).toHaveBeenCalledTimes(1);
  });

  it("leaves the image alone when the drag is cancelled", () => {
    move(40);
    run_frame();
    act(() => {
      document.dispatchEvent(pointer("pointercancel", 40));
    });

    expect(image().style.width).toBe("200px");
    expect(commit).not.toHaveBeenCalled();
  });
});

describe("the menu under a selected image", () => {
  const button = (label: string) =>
    [...container!.querySelectorAll("button")].find(
      (element) => element.textContent === label,
    )!;
  const press = (label: string) =>
    act(() => {
      button(label).click();
    });

  beforeEach(() => {
    commit.mockClear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root!.render(<Harness />));

    const editor = container.querySelector<HTMLElement>(
      "[data-compose-editor]",
    )!;

    Object.defineProperty(editor, "clientWidth", { value: 500 });
    editor.innerHTML = '<img src="data:image/png;base64,iVBORw0KGgo=">';
    Object.defineProperty(image(), "naturalWidth", { value: 1200 });
    Object.defineProperty(image(), "naturalHeight", { value: 600 });
    act(() => {
      image().click();
    });
  });

  afterEach(() => {
    act(() => root!.unmount());
    container!.remove();
  });

  it("applies each size with a matching height", () => {
    for (const [label, width] of [
      ["mail.image_size_small", "200"],
      ["mail.image_size_best_fit", "500"],
      ["mail.image_size_original", "1200"],
    ]) {
      press(label);

      expect(image().getAttribute("width")).toBe(width);
      expect(image().getAttribute("height")).toBe(String(Number(width) / 2));
      expect(image().style.maxWidth).toBe("100%");
      expect(image().style.height).toBe("auto");
      expect(button(label).getAttribute("aria-pressed")).toBe("true");
    }
  });

  it("saves alt text into the message", () => {
    press("mail.image_edit_alt_text");

    const input = container!.querySelector("input")!;

    act(() => {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!.call(input, "A chart");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    press("common.save");

    expect(image().getAttribute("alt")).toBe("A chart");
    expect(commit.mock.calls.at(-1)![0]).toContain('alt="A chart"');
  });

  it("removes the image once", () => {
    press("common.remove");

    expect(container!.querySelector("img")).toBeNull();
    expect(commit).toHaveBeenCalledTimes(1);
  });
});
