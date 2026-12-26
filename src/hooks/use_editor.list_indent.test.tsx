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
import { afterEach, describe, expect, it, vi } from "vitest";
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

let root: Root | null = null;
let container: HTMLDivElement | null = null;
const commands: string[] = [];
const original_exec = document.execCommand;

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);

  use_editor({ editor_ref, enable_rich_paste: true });

  return (
    <div ref={editor_ref} contentEditable suppressContentEditableWarning>
      <ul>
        <li>first</li>
        <li>
          second
          <ul>
            <li id="nested">third</li>
          </ul>
        </li>
      </ul>
      <p>plain</p>
    </div>
  );
}

function press_tab_in(selector: string, shift: boolean): boolean {
  const node = container!.querySelector(selector)!.firstChild!;
  const range = document.createRange();

  range.setStart(node, 1);
  range.collapse(true);
  window.getSelection()!.removeAllRanges();
  window.getSelection()!.addRange(range);

  const event = new KeyboardEvent("keydown", {
    key: "Tab",
    shiftKey: shift,
    bubbles: true,
    cancelable: true,
  });

  act(() => {
    container!.querySelector("[contenteditable]")!.dispatchEvent(event);
  });

  return event.defaultPrevented;
}

function mount() {
  document.execCommand = ((command: string) => {
    commands.push(command);

    return true;
  }) as typeof document.execCommand;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(<Harness />);
  });
}

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  commands.length = 0;
  document.execCommand = original_exec;
});

describe("Tab inside the editor", () => {
  it("indents and outdents a list item", () => {
    mount();

    expect(press_tab_in("li + li", false)).toBe(true);
    expect(press_tab_in("#nested", true)).toBe(true);
    expect(commands).toEqual(["indent", "outdent"]);
  });

  it("leaves Tab outside a list to move focus", () => {
    mount();

    expect(press_tab_in("p", false)).toBe(false);
    expect(commands).toEqual([]);
  });
});
