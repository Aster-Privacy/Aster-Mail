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

import { PopupEmailActions } from "./popup_email_actions";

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
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    state: {
      tags: [
        { id: "1", tag_token: "t-1", name: "Alpha" },
        { id: "2", tag_token: "t-2", name: "Beta" },
      ],
    },
  }),
}));
vi.mock("@/components/tags/create_tag_modal", () => ({
  CreateTagModal: () => null,
}));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const noop = () => {};
const on_drag_start = vi.fn();
const toggle = vi.fn(async () => {});
let host: HTMLDivElement;
let root: Root;

function by_id(id: string): HTMLElement | null {
  return document.querySelector(`[data-testid="${id}"]`);
}

function mount(can_label: boolean) {
  act(() =>
    root.render(
      <PopupEmailActions
        is_read
        is_archive_loading={false}
        is_dragging={false}
        is_fullscreen={false}
        is_pin_loading={false}
        is_pinned={false}
        is_spam_loading={false}
        is_trash_loading={false}
        labels={
          can_label ? { email_id: "m1", tokens: ["t-1"], toggle } : undefined
        }
        mail_item={null}
        on_archive={noop}
        on_close={noop}
        on_drag_start={on_drag_start}
        on_fullscreen={noop}
        on_pin_toggle={noop}
        on_print={noop}
        on_read_toggle={noop}
        on_toggle_size={noop}
        on_trash={noop}
        on_unsubscribe={noop}
        popup_size="default"
        t={(key) => key}
        unsubscribe_info={null}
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

describe("PopupEmailActions labels", () => {
  it("labels the open message without dragging the popup", () => {
    mount(true);
    act(() => by_id("viewer-labels-button")!.click());

    const option = by_id("tag-picker-option-2")!;

    act(() => {
      option.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      option.click();
    });

    expect(toggle).toHaveBeenCalledWith("t-2", true);
    expect(on_drag_start).not.toHaveBeenCalled();
  });

  it("has no labels button when the message cannot be labeled", () => {
    mount(false);

    expect(by_id("viewer-labels-button")).toBeNull();
  });
});
