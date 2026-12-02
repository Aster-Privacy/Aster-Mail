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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

import { use_editor_format } from "@/hooks/use_editor_format";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Format = ReturnType<typeof use_editor_format>;

describe("remove formatting clears highlights", () => {
  let container: HTMLDivElement;
  let root: Root;
  let format: Format;
  let editor: HTMLDivElement;
  let exec: ReturnType<typeof vi.fn>;
  let original_exec: typeof document.execCommand;

  function Harness() {
    const editor_ref = useRef<HTMLDivElement | null>(null);

    format = use_editor_format(editor_ref, false, () => {});

    return <div ref={editor_ref} contentEditable id="editor" />;
  }

  function select(range_setup: (range: Range) => void): void {
    const range = document.createRange();

    range_setup(range);
    const selection = window.getSelection()!;

    selection.removeAllRanges();
    selection.addRange(range);
  }

  function select_all(): void {
    select((range) => range.selectNodeContents(editor));
  }

  function text_node(element: Element): Text {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

    return walker.nextNode() as Text;
  }

  beforeEach(() => {
    original_exec = document.execCommand;
    exec = vi.fn(() => true);
    document.execCommand = exec as unknown as typeof document.execCommand;
    globalThis.requestAnimationFrame = ((callback: FrameRequestCallback) => {
      callback(0);

      return 0;
    }) as typeof requestAnimationFrame;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<Harness />));
    editor = container.querySelector("#editor") as HTMLDivElement;
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    document.execCommand = original_exec;
    vi.restoreAllMocks();
  });

  it("removes an inline background color", () => {
    editor.innerHTML =
      '<div>Plain <span style="background-color: rgb(255, 255, 0);">marked</span> text</div>';

    select_all();
    act(() => format.remove_formatting());

    expect(editor.innerHTML).not.toMatch(/background/i);
    expect(editor.textContent).toBe("Plain marked text");
  });

  it("removes the background shorthand", () => {
    editor.innerHTML =
      '<div>Plain <span style="background: rgb(0, 255, 255);">cyan</span> text</div>';

    select_all();
    act(() => format.remove_formatting());

    expect(editor.innerHTML).not.toMatch(/background/i);
    expect(editor.textContent).toBe("Plain cyan text");
  });

  it("unwraps mark elements", () => {
    editor.innerHTML = "<div>Plain <mark>marked</mark> text</div>";

    select_all();
    act(() => format.remove_formatting());

    expect(editor.querySelector("mark")).toBeNull();
    expect(editor.textContent).toBe("Plain marked text");
  });

  it("removes a highlight from a block element without splitting the line", () => {
    editor.innerHTML =
      '<p style="background-color: rgb(255, 255, 0);">A highlighted paragraph</p>';
    const text = text_node(editor);

    select((range) => {
      range.setStart(text, 2);
      range.setEnd(text, 13);
    });
    act(() => format.remove_formatting());

    expect(editor.innerHTML).not.toMatch(/background/i);
    expect(editor.querySelectorAll("p")).toHaveLength(1);
    expect(editor.textContent).toBe("A highlighted paragraph");
  });

  it("keeps highlights outside the selection", () => {
    editor.innerHTML =
      '<div><span style="background-color: #ff0;">Keep</span> <mark>Drop</mark></div>';

    select((range) => range.selectNodeContents(editor.querySelector("mark")!));
    act(() => format.remove_formatting());

    expect(editor.querySelector("span")?.style.backgroundColor).not.toBe("");
    expect(editor.querySelector("mark")).toBeNull();
  });

  it("keeps text color and still runs the browser commands", () => {
    editor.innerHTML =
      '<div><span style="color: rgb(255, 0, 0); background-color: rgb(255, 255, 0);">Red</span></div>';

    select_all();
    act(() => format.remove_formatting());

    const commands = exec.mock.calls.map((call) => call[0]);

    expect(editor.innerHTML).not.toMatch(/background/i);
    expect(commands).toContain("removeFormat");
    expect(commands).toContain("unlink");
  });

  it("leaves the content alone with a collapsed caret", () => {
    const html =
      '<div>Call <span style="background-color: #00ff00;">555-0100</span></div>';

    editor.innerHTML = html;
    const text = text_node(editor.querySelector("span")!);

    select((range) => {
      range.setStart(text, 3);
      range.collapse(true);
    });
    act(() => format.remove_formatting());

    expect(editor.innerHTML).toBe(html);
  });
});
