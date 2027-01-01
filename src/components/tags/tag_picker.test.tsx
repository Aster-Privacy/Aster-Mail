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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ tags: [] as Record<string, unknown>[] }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ state: { tags: h.tags } }),
}));
vi.mock("@/components/tags/create_tag_modal", () => ({
  CreateTagModal: ({
    is_open,
    initial_name,
    on_created,
  }: {
    is_open: boolean;
    initial_name?: string;
    on_created?: (tag: { tag_token: string }) => void;
  }) =>
    is_open ? (
      <button
        data-name={initial_name}
        data-testid="create-tag"
        onClick={() => on_created?.({ tag_token: "t-new" })}
      />
    ) : null,
}));

import { TagPicker, place_tag_picker } from "./tag_picker";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const viewport = { width: 1000, height: 800 };
const on_toggle = vi.fn();
const on_close = vi.fn();
const on_viewer_click = vi.fn();
let root: Root;
let host: HTMLDivElement;

function mount() {
  act(() =>
    root.render(
      <div onClick={on_viewer_click}>
        <TagPicker
          is_open
          assigned_tag_tokens={["t-1"]}
          position={{ top: 10, left: 10 }}
          on_close={on_close}
          on_toggle_tag={on_toggle}
        />
      </div>,
    ),
  );
}

function option(id: string): HTMLElement {
  return document.querySelector(`[data-testid="tag-picker-option-${id}"]`)!;
}

beforeEach(() => {
  vi.clearAllMocks();
  h.tags = [
    { id: "1", tag_token: "t-1", name: "Alpha", color: "#111111" },
    { id: "2", tag_token: "t-2", name: "Beta" },
  ];
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("place_tag_picker", () => {
  it("opens under the start edge of the anchor", () => {
    const anchor = { top: 40, bottom: 72, left: 300, right: 332 };

    expect(place_tag_picker(anchor, 300, viewport, false)).toEqual({
      top: 76,
      left: 300,
    });
    expect(
      place_tag_picker(
        { ...anchor, left: 600, right: 632 },
        300,
        viewport,
        true,
      ),
    ).toEqual({ top: 76, left: 376 });
  });

  it("stays inside the window at each edge", () => {
    expect(
      place_tag_picker(
        { top: 40, bottom: 72, left: 960, right: 992 },
        300,
        viewport,
        false,
      ).left,
    ).toBe(736);
    expect(
      place_tag_picker(
        { top: 40, bottom: 72, left: 8, right: 40 },
        300,
        viewport,
        true,
      ).left,
    ).toBe(8);
    expect(
      place_tag_picker(
        { top: 700, bottom: 732, left: 300, right: 332 },
        300,
        viewport,
        false,
      ).top,
    ).toBe(396);
  });
});

describe("TagPicker", () => {
  it("reports which labels are applied to assistive technology", () => {
    mount();

    expect(option("1").getAttribute("role")).toBe("checkbox");
    expect(option("1").getAttribute("aria-checked")).toBe("true");
    expect(option("2").getAttribute("aria-checked")).toBe("false");
  });

  it("adds an unapplied label and removes an applied one", () => {
    mount();
    act(() => option("2").click());
    act(() => option("1").click());

    expect(on_toggle.mock.calls).toEqual([
      ["t-2", true],
      ["t-1", false],
    ]);
  });

  it("lets you create the first label", () => {
    h.tags = [];
    mount();
    expect(document.body.textContent).toContain("common.no_labels_yet");

    const create = Array.from(document.querySelectorAll("button")).find(
      (button) => button.textContent === "common.create_new_label",
    )!;

    act(() => create.click());
    expect(document.querySelector('[data-testid="create-tag"]')).not.toBeNull();
  });

  it("keeps the searched name and applies the label you create", () => {
    mount();
    const search = document.querySelector<HTMLInputElement>("input")!;
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!;

    act(() => {
      setter.call(search, "Taxes ");
      search.dispatchEvent(new Event("input", { bubbles: true }));
    });

    const create = Array.from(document.querySelectorAll("button")).find(
      (button) => button.textContent === "common.create_new_label",
    )!;

    act(() => create.click());

    const modal = document.querySelector<HTMLElement>(
      '[data-testid="create-tag"]',
    )!;

    expect(modal.dataset.name).toBe("Taxes");
    act(() => modal.click());
    expect(on_toggle.mock.calls).toEqual([["t-new", true]]);
  });

  it("keeps clicks away from the viewer behind it", () => {
    mount();
    act(() => option("2").click());
    act(() =>
      document
        .querySelector<HTMLElement>('[data-testid="tag-picker-backdrop"]')!
        .click(),
    );
    expect(on_close).toHaveBeenCalledTimes(1);
    expect(on_viewer_click).not.toHaveBeenCalled();
  });
});
