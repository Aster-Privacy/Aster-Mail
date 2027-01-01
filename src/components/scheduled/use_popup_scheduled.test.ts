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
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { use_popup_scheduled } from "./use_popup_scheduled";

import { render_hook } from "@/tests/render_hook";

const original_width = window.innerWidth;
const original_match_media = window.matchMedia;

function set_width(width: number) {
  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    writable: true,
    value: width,
  });
  window.matchMedia = ((query: string) => {
    const min = Number(/min-width:\s*(\d+)/.exec(query)?.[1] ?? 0);

    return {
      matches: width >= min,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    };
  }) as typeof window.matchMedia;
}

function shown_at(width: number, popup: string | null, split: string | null) {
  set_width(width);

  const view = render_hook(
    (input: { popup: string | null; split: string | null }) =>
      use_popup_scheduled(input),
    { initialProps: { popup, split } },
  );
  const shown = view.result.current;

  view.unmount();

  return shown;
}

describe("use_popup_scheduled", () => {
  beforeEach(() => set_width(original_width));

  afterEach(() => {
    window.matchMedia = original_match_media;
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: original_width,
    });
  });

  it.each([390, 900])(
    "opens a scheduled message in a window at %i pixels wide",
    (width) => {
      expect(shown_at(width, null, "message")).toBe("message");
    },
  );

  it("leaves the message to the reading pane on a wide window", () => {
    expect(shown_at(1440, null, "message")).toBeNull();
  });

  it("keeps a message that was opened as a window", () => {
    expect(shown_at(1440, "message", null)).toBe("message");
  });
});
