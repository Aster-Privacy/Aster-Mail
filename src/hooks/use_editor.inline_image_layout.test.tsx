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
const original_exec = document.execCommand;

function Harness({ keep = false }: { keep?: boolean }) {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const editor = use_editor({
    editor_ref,
    enable_rich_paste: true,
    keep_pasted_styles: keep,
  });

  return (
    <div
      ref={editor_ref}
      contentEditable
      suppressContentEditableWarning
      data-testid="editor"
      onDrop={editor.handle_drop}
      onPaste={editor.handle_paste}
    />
  );
}

const png = (name: string) =>
  new File([new Uint8Array(PNG)], name, { type: "image/png" });

const editor_node = () =>
  container!.querySelector<HTMLDivElement>("[data-testid=editor]")!;

async function drop(files: File[]): Promise<void> {
  const event = new Event("drop", { bubbles: true, cancelable: true });

  Object.assign(event, {
    dataTransfer: { files, types: ["Files"], getData: () => "" },
    clientX: 0,
    clientY: 0,
  });
  await act(async () => {
    editor_node().dispatchEvent(event);
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
}

describe("inline image layout", () => {
  beforeEach(async () => {
    document.execCommand = vi.fn((command: string, _ui, value?: string) => {
      if (command !== "insertHTML" || !value) return false;
      editor_node().insertAdjacentHTML("beforeend", value);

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

  it.each([
    [false, "<span>Hi</span>"],
    [true, '<span style="color: #6b7280">Hi</span>'],
  ])(
    "strips pasted gray unless styles are kept (%s)",
    async (keep, expected) => {
      await act(async () =>
        root!.render(<Harness key={String(keep)} keep={keep} />),
      );
      const event = new Event("paste", { bubbles: true, cancelable: true });

      Object.assign(event, {
        clipboardData: {
          files: [],
          items: [],
          getData: (type: string) =>
            type === "text/html"
              ? '<span style="color: #6b7280">Hi</span>'
              : "Hi",
        },
      });
      await act(async () => {
        editor_node().dispatchEvent(event);
      });

      expect(editor_node().innerHTML).toBe(expected);
    },
  );

  it("lets two images share a line and adds no blank block", async () => {
    await drop([png("one.png")]);
    await drop([png("two.png")]);

    const images = Array.from(editor_node().querySelectorAll("img"));

    expect(images).toHaveLength(2);
    expect(images.map((image) => image.parentElement)).toEqual([
      editor_node(),
      editor_node(),
    ]);
    expect(images.map((image) => image.style.display)).toEqual([
      "inline-block",
      "inline-block",
    ]);
    expect(images.map((image) => image.style.margin)).toEqual(["", ""]);
    expect(editor_node().querySelector("div, br")).toBeNull();
  });
});
