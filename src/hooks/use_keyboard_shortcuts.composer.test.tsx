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
import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { use_keyboard_shortcuts } from "@/hooks/use_keyboard_shortcuts";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const on_archive = vi.fn();
const on_command_palette = vi.fn();

function Harness() {
  use_keyboard_shortcuts({
    is_any_modal_open: false,
    has_focused_email: true,
    has_viewed_email: true,
    handlers: { on_archive, on_command_palette },
  });

  return (
    <div data-compose-root="">
      <button type="button">toolbar</button>
      <div data-compose-editor="" role="textbox" tabIndex={0} />
    </div>
  );
}

let root: Root | null = null;
let host: HTMLDivElement | null = null;

function press(selector: string, key: string, init: KeyboardEventInit = {}) {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...init,
  });

  const target = host!.querySelector<HTMLElement>(selector)!;

  act(() => {
    target.focus();
    target.dispatchEvent(event);
  });

  return event;
}

function mount() {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => {
    root!.render(<Harness />);
  });
}

afterEach(() => {
  act(() => root?.unmount());
  host?.remove();
  root = null;
  host = null;
  vi.clearAllMocks();
});

describe("list shortcuts while a composer has focus", () => {
  it("does not archive from a composer control", () => {
    mount();
    press("button", "e");

    expect(on_archive).not.toHaveBeenCalled();
  });

  it("leaves mod+K in the message body to the link shortcut", () => {
    mount();
    press("[data-compose-editor]", "k", { ctrlKey: true });

    expect(on_command_palette).not.toHaveBeenCalled();
  });
});
