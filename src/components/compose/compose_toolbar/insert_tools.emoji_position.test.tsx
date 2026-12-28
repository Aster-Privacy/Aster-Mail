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

vi.mock("@/components/compose/lazy_emoji_picker", () => ({
  LazyEmojiPicker: () => <div data-testid="picker" />,
  preload_emoji_picker: () => {},
}));

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const PICKER = { width: 416, height: 438 };

describe("compose emoji picker position", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(
      PICKER.width,
    );
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
      PICKER.height,
    );
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it.each([
    ["a button near the left edge", 1000, 700, 120, 660],
    ["a button near the right edge", 1000, 700, 980, 660],
    ["a narrow window", 432, 700, 60, 660],
    ["a short window", 1000, 460, 500, 420],
  ])("stays inside the window for %s", async (_, width, height, right, top) => {
    vi.stubGlobal("innerWidth", width);
    vi.stubGlobal("innerHeight", height);
    await act(async () => {
      root.render(
        <I18nProvider default_language="en">
          <InsertTools
            compose={
              {
                editor: {
                  insert_emoji: () => {},
                  save_selection: () => {},
                },
                is_plain_text_mode: true,
                trigger_file_select: () => {},
              } as never
            }
          />
        </I18nProvider>,
      );
    });
    const button = container.querySelector<HTMLButtonElement>(
      'button[aria-haspopup="dialog"]',
    )!;

    button.getBoundingClientRect = () =>
      ({
        left: right - 32,
        right,
        top,
        bottom: top + 32,
        width: 32,
        height: 32,
      }) as DOMRect;
    await act(async () => button.click());

    const layer = document.querySelector('[data-testid="picker"]')!
      .parentElement!;
    const left = parseFloat(layer.style.left);
    const layer_top = parseFloat(layer.style.top);

    expect(left).toBeGreaterThanOrEqual(8);
    expect(left + PICKER.width).toBeLessThanOrEqual(width - 8);
    expect(layer_top).toBeGreaterThanOrEqual(8);
    expect(layer_top + PICKER.height).toBeLessThanOrEqual(height - 8);
  });
});
