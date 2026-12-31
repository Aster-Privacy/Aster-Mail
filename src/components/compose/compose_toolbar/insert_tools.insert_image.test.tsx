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

import { InsertTools } from "./insert_tools";

import { I18nProvider } from "@/lib/i18n/context";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

describe("compose insert image button", () => {
  let container: HTMLDivElement;
  let root: Root;
  const insert_files = vi.fn();

  async function render(is_plain_text_mode: boolean) {
    await act(async () => {
      root.render(
        <I18nProvider default_language="en">
          <InsertTools
            compose={
              {
                editor: {
                  insert_files,
                  save_selection: () => {},
                  focus: () => {},
                  get_link_at_selection: () => null,
                },
                is_plain_text_mode,
                trigger_file_select: () => {},
              } as never
            }
          />
        </I18nProvider>,
      );
    });
  }

  beforeEach(() => {
    insert_files.mockClear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("opens an image picker and places the chosen files in the body", async () => {
    await render(false);

    const input = container.querySelector<HTMLInputElement>(
      '[data-testid="compose_inline_image_input"]',
    )!;
    const open = vi.spyOn(input, "click").mockImplementation(() => {});
    const button = container.querySelector<HTMLButtonElement>(
      'button[title="Insert image"]',
    )!;

    await act(async () => button.click());

    expect(open).toHaveBeenCalled();
    expect(input.accept).not.toContain("svg");

    const file = new File(["x"], "photo.png", { type: "image/png" });

    Object.defineProperty(input, "files", { value: [file] });
    await act(async () => {
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });

    expect(insert_files).toHaveBeenCalledWith([file]);
  });

  it("is not offered in plain text mode", async () => {
    await render(true);

    expect(container.querySelector('button[title="Insert image"]')).toBeNull();
  });
});
