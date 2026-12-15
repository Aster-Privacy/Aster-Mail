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

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let handlers: { handle_input: () => void; schedule_input: () => void } | null =
  null;

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const editor = use_editor({ editor_ref });

  handlers = {
    handle_input: editor.handle_input,
    schedule_input: editor.schedule_input,
  };

  return (
    <div
      ref={editor_ref}
      contentEditable
      data-testid="editor"
      suppressContentEditableWarning
    />
  );
}

function editor_el(): HTMLDivElement {
  return container!.querySelector('[data-testid="editor"]') as HTMLDivElement;
}

describe("editor placeholder after the text is deleted", () => {
  beforeEach(async () => {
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
    handlers = null;
  });

  it.each(["<br>", "<div><br></div>"])(
    "the reply editor is empty again after typing and deleting leaves %s",
    async (leftover) => {
      const el = editor_el();

      el.innerHTML = leftover;
      await act(async () => {
        handlers!.handle_input();
      });

      expect(el.matches(":empty")).toBe(true);
    },
  );

  it.each(["<br>", "<div><br></div>"])(
    "the compose editor is empty again after typing and deleting leaves %s",
    async (leftover) => {
      const el = editor_el();

      el.innerHTML = leftover;
      await act(async () => {
        handlers!.schedule_input();
      });

      expect(el.matches(":empty")).toBe(true);
    },
  );

  it("keeps a typed line break that still has text", async () => {
    const el = editor_el();

    el.innerHTML = "hi<br>";
    await act(async () => {
      handlers!.handle_input();
    });

    expect(el.innerHTML).toBe("hi<br>");
  });
});
