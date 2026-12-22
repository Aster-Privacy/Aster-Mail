//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ViewerToolbarActions } from "./toolbar_actions";

import { KEYBOARD_LABELS_EVENT } from "@/constants/keyboard_shortcuts";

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
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { viewer_toolbar_mode: "advanced" },
    update_preference: vi.fn(),
  }),
}));
vi.mock("@/components/tags/tag_picker", () => ({
  TagPicker: ({
    assigned_tag_tokens,
    on_toggle_tag,
    on_close,
  }: {
    assigned_tag_tokens: string[];
    on_toggle_tag: (token: string, is_adding: boolean) => void;
    on_close: () => void;
  }) => (
    <div data-testid="tag-picker">
      {assigned_tag_tokens.join(",")}
      <button data-testid="pick" onClick={() => on_toggle_tag("t-2", true)} />
      <button data-testid="close" onClick={on_close} />
    </div>
  ),
}));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const noop = () => {};
const toggle = vi.fn(async () => {});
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
  folders: [],
  on_folder_toggle: noop,
};

let host: HTMLDivElement;
let root: Root;

function by_id(id: string): HTMLElement | null {
  return document.querySelector(`[data-testid="${id}"]`);
}

function mount(email_id?: string) {
  act(() =>
    root.render(
      <ViewerToolbarActions
        {...props}
        labels={email_id ? { email_id, tokens: ["t-1"], toggle } : undefined}
      />,
    ),
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("ViewerToolbarActions labels", () => {
  it("opens the label picker for the open message", () => {
    mount("m1");
    act(() => by_id("viewer-labels-button")!.click());

    expect(by_id("tag-picker")!.textContent).toBe("t-1");
    act(() => by_id("pick")!.click());
    expect(toggle).toHaveBeenCalledWith("t-2", true);
  });

  it("returns focus to the button when the picker closes", () => {
    mount("m1");
    act(() => by_id("viewer-labels-button")!.click());
    act(() => by_id("close")!.click());

    expect(by_id("tag-picker")).toBeNull();
    expect(document.activeElement).not.toBe(document.body);
  });

  it("opens from the keyboard shortcut of the same message only", () => {
    mount("m1");
    act(() => {
      window.dispatchEvent(
        new CustomEvent(KEYBOARD_LABELS_EVENT, { detail: { id: "other" } }),
      );
    });
    expect(by_id("tag-picker")).toBeNull();
    act(() => {
      window.dispatchEvent(
        new CustomEvent(KEYBOARD_LABELS_EVENT, { detail: { id: "m1" } }),
      );
    });
    expect(by_id("tag-picker")).not.toBeNull();
  });

  it("closes the picker when another message opens", () => {
    mount("m1");
    act(() => by_id("viewer-labels-button")!.click());
    mount("m2");

    expect(by_id("tag-picker")).toBeNull();
  });

  it("has no labels button when the message cannot be labeled", () => {
    mount();

    expect(by_id("viewer-labels-button")).toBeNull();
  });
});
