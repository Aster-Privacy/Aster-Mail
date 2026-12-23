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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => false }),
}));

vi.mock("@/services/profile_picture_gallery", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/profile_picture_gallery")
  >()),
  is_gallery_available: () => true,
}));

const { AliasAvatar } = await import("./alias_card");
const { I18nProvider } = await import("@/lib/i18n/context");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;
const on_file_select = vi.fn();
const on_remove = vi.fn();

function render(picture?: string, is_read_only = false) {
  act(() => {
    root.render(
      <I18nProvider default_language="en">
        <AliasAvatar
          address="shop@astermail.org"
          icon={<span />}
          is_locked={false}
          is_read_only={is_read_only}
          on_file_select={on_file_select}
          on_remove={on_remove}
          profile_picture={picture}
          uploading={false}
        />
      </I18nProvider>,
    );
  });
}

function button_with_text(text: string): HTMLButtonElement | undefined {
  return Array.from(document.body.querySelectorAll("button")).find((button) =>
    button.textContent?.includes(text),
  );
}

function open_picker() {
  act(() => {
    container
      .querySelector<HTMLButtonElement>(
        "button[aria-label='Change profile picture']",
      )
      ?.click();
  });
}

beforeEach(() => {
  on_file_select.mockClear();
  on_remove.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  document.body.innerHTML = "";
});

describe("alias avatar picture picker", () => {
  it("opens the account picture picker with gallery and upload", () => {
    render();
    expect(button_with_text("Upload from device")).toBeUndefined();

    open_picker();

    expect(button_with_text("Choose from gallery")).toBeDefined();
    expect(button_with_text("Upload from device")).toBeDefined();
    expect(button_with_text("Remove photo")).toBeUndefined();
  });

  it("uploads through the file input of the alias", () => {
    render();
    open_picker();
    const input =
      container.querySelector<HTMLInputElement>("input[type='file']")!;
    const click = vi.spyOn(input, "click").mockImplementation(() => {});

    act(() => button_with_text("Upload from device")?.click());

    expect(click).toHaveBeenCalledTimes(1);
  });

  it("removes a saved picture from the picker", () => {
    render("data:image/webp;base64,AAAA");
    open_picker();

    act(() => button_with_text("Remove photo")?.click());

    expect(on_remove).toHaveBeenCalledTimes(1);
  });

  it("offers no picker for a read only alias", () => {
    render(undefined, true);

    expect(container.querySelector("button")).toBeNull();
  });
});
