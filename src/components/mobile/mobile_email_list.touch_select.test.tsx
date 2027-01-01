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
import type { InboxEmail } from "@/types/email";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/hooks/use_platform", () => ({
  use_platform: () => ({ safe_area_insets: { bottom: 20 } }),
}));

vi.mock("@/native/haptic_feedback", () => ({
  haptic_impact: () => {},
}));

vi.mock("@/components/mobile/mobile_email_row", () => ({
  MobileEmailRow: ({ email }: { email: InboxEmail }) => (
    <div data-email-id={email.id}>{email.subject}</div>
  ),
}));

vi.mock("framer-motion", () => ({
  motion: { button: "button" },
  AnimatePresence: ({ children }: { children?: unknown }) => children as never,
}));

const { MobileEmailList } =
  await import("@/components/mobile/mobile_email_list");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ROW_HEIGHT = 60;
const ids = ["a", "b", "c", "d"];

function make_email(id: string): InboxEmail {
  return {
    id,
    subject: `Subject ${id}`,
    sender_name: `Sender ${id}`,
    sender_email: `${id}@example.com`,
    preview: "preview",
    timestamp: "2026-12-16T10:00:00Z",
    is_read: true,
    is_starred: false,
    has_attachment: false,
  } as unknown as InboxEmail;
}

const noop = () => {};
const on_drag_select = vi.fn();
const original_element_from_point = document.elementFromPoint;

let root: Root;
let container: HTMLDivElement;

function render(selection_mode: boolean, footer?: React.ReactNode): void {
  act(() => {
    root.render(
      <MobileEmailList
        current_view="inbox"
        emails={ids.map(make_email)}
        footer={footer}
        has_initial_load
        has_more={false}
        is_loading={false}
        on_drag_select={selection_mode ? on_drag_select : undefined}
        on_email_press={noop}
        on_load_more={noop}
        on_long_press={noop}
        selected_ids={new Set()}
        selection_mode={selection_mode}
      />,
    );
  });
}

function row(id: string): HTMLElement {
  return container.querySelector<HTMLElement>(`[data-email-id="${id}"]`)!;
}

function touch(type: string, x?: number, y?: number): void {
  const event = new Event(type, { bubbles: true });

  Object.defineProperty(event, "touches", {
    value: x === undefined ? [] : [{ clientX: x, clientY: y }],
  });
  act(() => {
    row("a").dispatchEvent(event);
  });
}

beforeEach(() => {
  on_drag_select.mockClear();
  document.elementFromPoint = (_x: number, y: number) =>
    row(ids[Math.floor(y / ROW_HEIGHT)]);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  document.elementFromPoint = original_element_from_point;
});

describe("MobileEmailList selection by dragging", () => {
  it("scrolls without selecting the rows under the finger", () => {
    render(true);
    touch("touchstart", 100, 200);
    touch("touchmove", 102, 195);
    touch("touchmove", 104, 150);
    touch("touchmove", 160, 90);
    touch("touchmove", 160, 10);
    touch("touchend");

    expect(on_drag_select).not.toHaveBeenCalled();
  });

  it("selects the rows of a drag that starts sideways", () => {
    render(true);
    touch("touchstart", 100, 10);
    touch("touchmove", 105, 12);
    touch("touchmove", 115, 14);
    touch("touchmove", 115, 70);
    touch("touchmove", 115, 130);
    touch("touchend");

    expect(on_drag_select.mock.calls).toEqual([["a"], ["b"], ["c"]]);
  });

  it("decides again for the next touch", () => {
    render(true);
    touch("touchstart", 100, 200);
    touch("touchmove", 100, 100);
    touch("touchcancel");
    touch("touchstart", 100, 70);
    touch("touchmove", 120, 70);
    touch("touchend");

    expect(on_drag_select.mock.calls).toEqual([["b"]]);
  });
});

describe("MobileEmailList end of the list", () => {
  function clearance(): HTMLElement | null {
    return container.querySelector<HTMLElement>(
      'div[aria-hidden="true"][style*="height"]',
    );
  }

  it("shows the footer after the rows and keeps it clear of the compose button", () => {
    const on_press = vi.fn();

    render(
      false,
      <button type="button" onClick={on_press}>
        Older
      </button>,
    );

    const footer = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === "Older",
    )!;

    expect(
      row("d").compareDocumentPosition(footer) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(clearance()?.style.height).toBe("116px");
    act(() => footer.click());
    expect(on_press).toHaveBeenCalledTimes(1);
  });

  it("drops the empty space while selecting", () => {
    render(true);

    expect(clearance()).toBeNull();
  });
});
