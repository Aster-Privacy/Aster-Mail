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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { use_keyboard_shortcuts } from "./use_keyboard_shortcuts";

import { attach_iframe_interactions } from "@/components/email/sandboxed_email_renderer/iframe_interactions";

const on_delete = vi.fn();

function Harness({ enabled = true }: { enabled?: boolean }) {
  use_keyboard_shortcuts({
    enabled,
    is_any_modal_open: false,
    has_focused_email: true,
    has_viewed_email: true,
    handlers: { on_delete },
  });

  return null;
}

let root: Root;
let list: HTMLElement;
let message: HTMLElement;

function scroller(region: string, parent: HTMLElement): HTMLElement {
  const element = document.createElement("div");

  element.setAttribute("data-key-scroll", region);
  element.style.overflowY = "auto";
  Object.defineProperty(element, "scrollHeight", { value: 1000 });
  Object.defineProperty(element, "clientHeight", { value: 200 });
  parent.appendChild(element);

  return element;
}

function click(element: Element) {
  element.dispatchEvent(new Event("pointerdown", { bubbles: true }));
}

function press(key: string, init: KeyboardEventInit = {}, target?: Element) {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...init,
  });

  act(() => {
    (target ?? document.body).dispatchEvent(event);
  });

  return event;
}

function render(enabled = true) {
  const host = document.createElement("div");

  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(<Harness enabled={enabled} />));
}

beforeEach(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  list = scroller("list", document.body);
  const pane = document.createElement("div");

  pane.setAttribute("data-reading-pane", "");
  document.body.appendChild(pane);
  message = scroller("message", pane);
});

afterEach(() => {
  act(() => root.unmount());
  on_delete.mockClear();
  document.body.innerHTML = "";
});

describe("navigation keys", () => {
  it("scrolls the message list with Page Down, Page Up, End and Home", () => {
    render();
    click(list);

    press("PageDown");
    expect(list.scrollTop).toBe(175);
    press("PageUp");
    expect(list.scrollTop).toBe(0);
    press("End");
    expect(list.scrollTop).toBe(1000);
    press("Home");
    expect(list.scrollTop).toBe(0);
    expect(message.scrollTop).toBe(0);
  });

  it("scrolls the message after the reading pane was last used", () => {
    render();
    click(message.parentElement!);

    press("PageDown");

    expect(message.scrollTop).toBe(175);
    expect(list.scrollTop).toBe(0);
  });

  it("works when keyboard shortcuts are turned off", () => {
    render(false);
    click(list);

    press("End");

    expect(list.scrollTop).toBe(1000);
  });

  it("leaves the keys to text fields, the composer and modifiers", () => {
    render();
    const input = document.createElement("input");
    const compose = document.createElement("div");
    const button = document.createElement("button");

    compose.setAttribute("data-compose-root", "");
    compose.appendChild(button);
    document.body.append(input, compose);

    input.focus();
    expect(press("End", {}, input).defaultPrevented).toBe(false);
    expect(press("Delete", {}, input).defaultPrevented).toBe(false);
    button.focus();
    expect(press("End", {}, button).defaultPrevented).toBe(false);
    expect(press("Delete", {}, button).defaultPrevented).toBe(false);
    button.blur();
    expect(press("End", { shiftKey: true }).defaultPrevented).toBe(false);
    expect(press("Delete", { ctrlKey: true }).defaultPrevented).toBe(false);
    expect(on_delete).not.toHaveBeenCalled();
    expect(list.scrollTop).toBe(0);
  });

  it("deletes with the Delete key once per press", () => {
    render();

    press("Delete");
    press("Delete", { repeat: true });

    expect(on_delete).toHaveBeenCalledTimes(1);
  });

  it("handles the keys while focus is inside a message frame", () => {
    render();
    const iframe = document.createElement("iframe");

    message.appendChild(iframe);
    const frame_doc = document.implementation.createHTMLDocument("message");

    attach_iframe_interactions(iframe, frame_doc, frame_doc.body, () => {}, {
      current: null,
    });
    click(iframe);

    const paged = press("PageDown", {}, frame_doc.body as Element);

    expect(message.scrollTop).toBe(175);
    expect(paged.defaultPrevented).toBe(true);

    press("Delete", {}, frame_doc.body as Element);
    expect(on_delete).toHaveBeenCalledTimes(1);
  });
});
