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
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

import { use_editor_format } from "@/hooks/use_editor_format";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Format = ReturnType<typeof use_editor_format>;

describe("inserting a template when the browser refuses insertHTML", () => {
  let container: HTMLDivElement;
  let root: Root;
  let format: Format;
  let editor: HTMLDivElement;
  let on_input: ReturnType<typeof vi.fn<() => void>>;
  let original_exec: typeof document.execCommand;

  function Harness() {
    const editor_ref = useRef<HTMLDivElement | null>(null);

    format = use_editor_format(editor_ref, false, on_input);

    return <div ref={editor_ref} contentEditable id="editor" />;
  }

  beforeEach(() => {
    on_input = vi.fn<() => void>();
    original_exec = document.execCommand;
    document.execCommand = (() => false) as typeof document.execCommand;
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

  it("still puts the template html in the editor", () => {
    editor.innerHTML = "<div>Hello</div>";

    act(() => format.insert_html("<div>Thanks<br>Best</div>"));

    expect(editor.innerHTML).toContain("<div>Thanks<br>Best</div>");
    expect(editor.innerHTML).toContain("Hello");
    expect(on_input).toHaveBeenCalled();
  });

  it("still puts plain text in the editor", () => {
    act(() => format.insert_text("one\ntwo"));

    expect(editor.innerHTML).toBe("one<br>two");
    expect(on_input).toHaveBeenCalled();
  });
});
