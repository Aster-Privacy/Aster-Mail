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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PNG_BYTES = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0];
const PNG_DATA_URL = `data:image/png;base64,${btoa(String.fromCharCode(...PNG_BYTES))}`;

class ManualReader {
  static last: ManualReader | null = null;
  result: string | null = null;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;

  readAsDataURL(): void {
    ManualReader.last = this;
  }

  finish(): void {
    this.result = PNG_DATA_URL;
    this.onload?.();
  }
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let paste_handler: ((e: React.ClipboardEvent) => void) | null = null;
const original_reader = globalThis.FileReader;
const original_exec = document.execCommand;

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const editor = use_editor({ editor_ref, enable_rich_paste: true });

  paste_handler = editor.handle_paste;

  return (
    <div
      ref={editor_ref}
      contentEditable
      data-testid="editor"
      suppressContentEditableWarning
    />
  );
}

function place_caret_at_end(node: Node): void {
  const range = document.createRange();

  range.setStart(node, node.textContent?.length ?? 0);
  range.collapse(true);
  const selection = window.getSelection()!;

  selection.removeAllRanges();
  selection.addRange(range);
}

function image_paste_event(): React.ClipboardEvent {
  const file = new File([new Uint8Array(PNG_BYTES)], "shot.png", {
    type: "image/png",
  });

  return {
    preventDefault: () => undefined,
    clipboardData: {
      items: [{ type: "image/png", getAsFile: () => file }],
      getData: () => "",
    },
  } as unknown as React.ClipboardEvent;
}

describe("pasted image placement", () => {
  beforeEach(async () => {
    globalThis.FileReader = ManualReader as unknown as typeof FileReader;
    document.execCommand = vi.fn((command: string, _ui, value?: string) => {
      if (command !== "insertHTML" || !value) return false;
      const range = window.getSelection()!.getRangeAt(0);

      range.deleteContents();
      range.insertNode(range.createContextualFragment(value));

      return true;
    }) as typeof document.execCommand;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root!.render(<Harness />);
    });
  });

  afterEach(async () => {
    await act(async () => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    ManualReader.last = null;
    globalThis.FileReader = original_reader;
    document.execCommand = original_exec;
  });

  it("puts the image where you pasted even after the caret moves", async () => {
    const editor = container!.querySelector<HTMLDivElement>(
      "[data-testid=editor]",
    )!;

    editor.innerHTML = "<p>first</p><p>second</p>";
    const [first, second] = Array.from(editor.querySelectorAll("p"));

    place_caret_at_end(first.firstChild!);
    await act(async () => {
      paste_handler!(image_paste_event());
    });
    place_caret_at_end(second.firstChild!);
    await act(async () => {
      ManualReader.last!.finish();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    const image = editor.querySelector("img")!;

    expect(image).not.toBeNull();
    expect(first.contains(image)).toBe(true);
    expect(second.contains(image)).toBe(false);
    expect(window.getSelection()!.anchorNode).toBe(second.firstChild);
  });
});
