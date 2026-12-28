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
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { ViewerToolbarActions } from "./toolbar_actions";
import { count_hidden_actions } from "./use_toolbar_fit";

const toolbar_mode = "advanced";

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: React.forwardRef<HTMLButtonElement, Record<string, unknown>>(
    function Button({ children, ...rest }, ref) {
      return React.createElement(
        "button",
        { ...(rest as object), ref },
        children as React.ReactNode,
      );
    },
  ),
  Tooltip: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { viewer_toolbar_mode: toolbar_mode },
    update_preference: vi.fn(),
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const noop = () => {};

const props = {
  is_pinned: false,
  is_pin_loading: false,
  is_archive_loading: false,
  is_trash_loading: false,
  is_spam_loading: false,
  is_read: true,
  thread_messages: [],
  thread_expand_state: {
    all_expanded: false,
    all_collapsed: false,
    has_unread: false,
  },
  thread_list_ref: { current: null },
  email: {} as never,
  mail_item: null,
  on_pin_toggle: noop,
  on_archive: noop,
  on_trash: noop,
  on_read_toggle: noop,
  on_spam: noop,
  on_print: noop,
  on_unsubscribe: noop,
  folders: [{ id: "f1", name: "Receipts", color: "#ff0000" }],
  on_folder_toggle: noop,
};

const BUTTON = 36;
const COUNTER = 150;
const PADDING = 16;
const GAP = 4;

describe("ViewerToolbarActions in a narrow pane", () => {
  let container: HTMLDivElement;
  let root: Root;
  let pane_width = 1000;
  let restore: () => void;

  const names = () =>
    Array.from(container.querySelectorAll("button")).map(
      (b) => b.getAttribute("aria-label") ?? b.getAttribute("title") ?? "",
    );

  const render = (message_count: number) =>
    act(() =>
      root.render(
        <ViewerToolbarActions
          {...props}
          can_go_next
          can_go_prev
          show_nav
          current_index={16}
          on_navigate_next={noop}
          on_navigate_prev={noop}
          on_snooze={noop}
          thread_messages={Array.from({ length: message_count }) as never}
          total_count={20}
        />,
      ),
    );

  const used_width = () => {
    const widths = (Array.from(container.children) as HTMLElement[]).map(
      (child) => child.offsetWidth,
    );

    return (
      widths.reduce((total, width) => total + width, 0) +
      (widths.length - 1) * GAP +
      PADDING
    );
  };

  beforeEach(() => {
    const offset = vi
      .spyOn(HTMLElement.prototype, "offsetWidth", "get")
      .mockImplementation(function (this: HTMLElement) {
        return this.tagName === "BUTTON" ? BUTTON : COUNTER;
      });
    const client = vi
      .spyOn(HTMLElement.prototype, "clientWidth", "get")
      .mockImplementation(() => pane_width);

    restore = () => {
      offset.mockRestore();
      client.mockRestore();
    };
    container = document.createElement("div");
    container.style.columnGap = `${GAP}px`;
    container.style.paddingLeft = `${PADDING / 2}px`;
    container.style.paddingRight = `${PADDING / 2}px`;
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    restore();
  });

  it("shows every action when there is room", () => {
    pane_width = 1000;
    render(3);

    expect(names()).toContain("mail.move_to");
    expect(names()).toContain("mail.pin_to_top");
  });

  it.each([1, 3])(
    "keeps the counter inside the pane at any width with %i messages",
    (message_count) => {
      for (pane_width = 220; pane_width <= 700; pane_width += 20) {
        act(() => root.unmount());
        root = createRoot(container);
        render(message_count);

        expect(used_width()).toBeLessThanOrEqual(pane_width);
        expect(names()).toContain("common.more");
      }
    },
  );

  it("gives up move first and trash last", () => {
    pane_width = 520;
    render(3);
    expect(names()).not.toContain("mail.move_to");
    expect(names()).toContain('mail.archive_conversation_count:{"count":3}');

    act(() => root.unmount());
    root = createRoot(container);
    pane_width = 260;
    render(3);
    expect(names()).toContain(
      'mail.move_conversation_to_trash_count:{"count":3}',
    );
    expect(names()).not.toContain(
      'mail.archive_conversation_count:{"count":3}',
    );
  });
});

describe("count_hidden_actions", () => {
  const base = {
    button_width: 36,
    gap: 4,
    action_count: 9,
    hidden_count: 0,
  };

  it("settles on the same answer whatever is hidden already", () => {
    const full_width = 600;

    for (let available_width = 200; available_width < 700; available_width++) {
      const first = count_hidden_actions({
        ...base,
        available_width,
        shown_width: full_width,
      });
      const again = count_hidden_actions({
        ...base,
        available_width,
        hidden_count: first,
        shown_width: full_width - first * 40,
      });

      expect(again).toBe(first);
    }
  });

  it("hides nothing before the pane has a size", () => {
    expect(
      count_hidden_actions({ ...base, available_width: 0, shown_width: 600 }),
    ).toBe(0);
  });
});
