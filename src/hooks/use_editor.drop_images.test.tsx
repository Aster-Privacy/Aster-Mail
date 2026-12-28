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

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let budget = 1024;
const attach = vi.fn();
const original_exec = document.execCommand;

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const editor = use_editor({
    editor_ref,
    enable_rich_paste: true,
    get_inline_image_budget: () => budget,
    on_files_drop: attach,
  });

  return (
    <div
      ref={editor_ref}
      contentEditable
      suppressContentEditableWarning
      data-testid="editor"
      onDrop={editor.handle_drop}
    />
  );
}

function png(name: string, size = PNG.length): File {
  const bytes = new Uint8Array(size);

  bytes.set(PNG);

  return new File([bytes], name, { type: "image/png" });
}

async function drop(files: File[]): Promise<void> {
  const event = new Event("drop", { bubbles: true, cancelable: true });

  Object.assign(event, {
    dataTransfer: { files, types: ["Files"], getData: () => "" },
    clientX: 0,
    clientY: 0,
  });
  await act(async () => {
    container!.querySelector("[data-testid=editor]")!.dispatchEvent(event);
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
}

const placed = () =>
  Array.from(container!.querySelectorAll("img")).map((image) =>
    image.getAttribute("data-filename"),
  );

const attached = () =>
  attach.mock.calls.flatMap(([files]) => (files as File[]).map((f) => f.name));

describe("dropping several images", () => {
  beforeEach(async () => {
    budget = 1024;
    attach.mockClear();
    document.execCommand = vi.fn((command: string, _ui, value?: string) => {
      if (command !== "insertHTML" || !value) return false;
      container!
        .querySelector("[data-testid=editor]")!
        .insertAdjacentHTML("beforeend", value);

      return true;
    }) as typeof document.execCommand;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => root!.render(<Harness />));
  });

  afterEach(async () => {
    await act(async () => root?.unmount());
    container?.remove();
    document.execCommand = original_exec;
  });

  it("places every image in the body in the order they were dropped", async () => {
    await drop([png("one.png"), png("two.png"), png("three.png")]);

    expect(placed()).toEqual(["one.png", "two.png", "three.png"]);
    expect(attach).not.toHaveBeenCalled();
  });

  it("attaches what no longer fits the inline limit and other files", async () => {
    budget = 100;
    await drop([
      png("one.png", 60),
      png("two.png", 60),
      png("three.png", 30),
      new File(["x"], "notes.txt", { type: "text/plain" }),
    ]);

    expect(placed()).toEqual(["one.png", "three.png"]);
    expect(attached()).toEqual(["notes.txt", "two.png"]);
  });
});
