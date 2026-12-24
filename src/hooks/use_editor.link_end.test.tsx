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
const { leave_link_at_caret } = await import("./editor_utils");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let paste_handler: ((e: React.ClipboardEvent) => void) | null = null;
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

function editor_element(): HTMLDivElement {
  return container!.querySelector<HTMLDivElement>("[data-testid=editor]")!;
}

function place_caret(node: Node, offset: number): void {
  const range = document.createRange();

  range.setStart(node, offset);
  range.collapse(true);
  const selection = window.getSelection()!;

  selection.removeAllRanges();
  selection.addRange(range);
}

function caret_link(): HTMLAnchorElement | null {
  const node = window.getSelection()!.anchorNode;
  const element = node instanceof Element ? node : node?.parentElement;

  return element?.closest("a") ?? null;
}

function url_paste_event(text: string): React.ClipboardEvent {
  return {
    preventDefault: () => undefined,
    clipboardData: {
      items: [],
      getData: (type: string) => (type === "text/plain" ? text : ""),
    },
  } as unknown as React.ClipboardEvent;
}

function press(key: string): void {
  editor_element().dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
  );
}

describe("link ends at the url", () => {
  beforeEach(async () => {
    document.execCommand = vi.fn((command: string, _ui, value?: string) => {
      if (command !== "insertHTML" || !value) return false;
      const range = window.getSelection()!.getRangeAt(0);

      range.deleteContents();
      const fragment = range.createContextualFragment(value);
      const last = fragment.lastChild;

      range.insertNode(fragment);
      const tail = last?.lastChild ?? last;

      if (tail) place_caret(tail, tail.textContent?.length ?? 0);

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
    document.execCommand = original_exec;
  });

  it("moves the caret past a pasted url", async () => {
    const editor = editor_element();

    editor.innerHTML = "<div>see </div>";
    place_caret(editor.firstChild!.firstChild!, 4);
    await act(async () => {
      paste_handler!(url_paste_event("https://www.google.com/"));
    });

    const link = editor.querySelector("a")!;

    expect(link.getAttribute("href")).toBe("https://www.google.com/");
    expect(caret_link()).toBeNull();
  });

  it("leaves the link before Enter at its end", () => {
    const editor = editor_element();

    editor.innerHTML = '<div><a href="https://www.google.com/">https://www.google.com/</a></div>';
    const text = editor.querySelector("a")!.firstChild!;

    place_caret(text, text.textContent!.length);
    press("Enter");

    expect(caret_link()).toBeNull();
    expect(editor.querySelector("a")!.textContent).toBe(
      "https://www.google.com/",
    );
  });

  it("leaves the link before a space at its end", () => {
    const editor = editor_element();

    editor.innerHTML = '<div><a href="https://www.google.com/">https://www.google.com/</a></div>';
    const text = editor.querySelector("a")!.firstChild!;

    place_caret(text, text.textContent!.length);
    press(" ");

    expect(caret_link()).toBeNull();
  });

  it("keeps the caret inside when editing the middle of a link", () => {
    const editor = editor_element();

    editor.innerHTML = '<div><a href="https://www.google.com/">https://www.google.com/</a></div>';
    const text = editor.querySelector("a")!.firstChild!;

    place_caret(text, 5);
    press("Enter");

    expect(caret_link()).not.toBeNull();
  });
});

describe("leave_link_at_caret", () => {
  it("only acts at the end of a link", () => {
    const editor = document.createElement("div");

    document.body.appendChild(editor);
    editor.innerHTML = '<a href="https://a.example/">https://a.example/</a> rest';
    const text = editor.querySelector("a")!.firstChild!;

    place_caret(text, 3);
    expect(leave_link_at_caret(editor)).toBe(false);

    place_caret(text, text.textContent!.length);
    expect(leave_link_at_caret(editor)).toBe(true);
    expect(caret_link()).toBeNull();
    expect(editor.textContent!.replace(/\u200B/g, "")).toBe(
      "https://a.example/ rest",
    );
    editor.remove();
  });

  it("treats a caret right after the link element as at its end", () => {
    const editor = document.createElement("div");

    document.body.appendChild(editor);
    editor.innerHTML = '<a href="https://a.example/">https://a.example/</a>';
    place_caret(editor, 1);

    expect(leave_link_at_caret(editor)).toBe(true);
    const node = window.getSelection()!.anchorNode!;

    expect(node.nodeType).toBe(Node.TEXT_NODE);
    expect(node.parentNode).toBe(editor);
    editor.remove();
  });
});
