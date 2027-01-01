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

const h = vi.hoisted(() => ({
  t: (key: string) => key,
  tags: [] as unknown[],
  create_new_tag: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    state: { tags: h.tags },
    create_new_tag: h.create_new_tag,
  }),
}));
vi.mock("@/components/tags/tag_icon_picker", () => ({
  TagIconPicker: () => null,
}));

import { CreateTagModal } from "./create_tag_modal";
import { CreateTagModalHost, open_create_tag_modal } from "./create_tag_modal_host";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const created = { id: "new", tag_token: "t-new", name: "Taxes" };
let root: Root;
let container: HTMLDivElement;

function name_input(): HTMLInputElement {
  return document.getElementById("create-tag-name") as HTMLInputElement;
}

function type_name(value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(name_input(), value);
    name_input().dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function save() {
  const buttons = Array.from(document.querySelectorAll("button")).filter(
    (button) => button.textContent?.trim() === "common.create_label",
  );

  await act(async () => buttons[buttons.length - 1].click());
}

beforeEach(() => {
  vi.clearAllMocks();
  h.create_new_tag.mockResolvedValue(created);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("creating a label while labeling an email", () => {
  it("hands the new label to the page that opened the window", async () => {
    const on_created = vi.fn();

    act(() => root.render(<CreateTagModalHost />));
    act(() => open_create_tag_modal(on_created));
    type_name("Taxes");
    await save();

    expect(h.create_new_tag.mock.calls[0][0]).toBe("Taxes");
    expect(on_created).toHaveBeenCalledTimes(1);
    expect(on_created).toHaveBeenCalledWith(created);
  });

  it("does not reuse the callback of an earlier opening", async () => {
    const on_created = vi.fn();

    act(() => root.render(<CreateTagModalHost />));
    act(() => open_create_tag_modal(on_created));
    type_name("Taxes");
    await save();
    act(() => open_create_tag_modal());
    type_name("Travel");
    await save();

    expect(h.create_new_tag).toHaveBeenCalledTimes(2);
    expect(on_created).toHaveBeenCalledTimes(1);
  });

  it("starts with the name you searched for", () => {
    act(() =>
      root.render(
        <CreateTagModal is_open initial_name="Taxes" on_close={vi.fn()} />,
      ),
    );

    expect(name_input().value).toBe("Taxes");
  });
});
