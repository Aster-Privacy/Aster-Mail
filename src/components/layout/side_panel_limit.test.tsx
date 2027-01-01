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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  opening_order,
  panels_to_close,
  use_side_panel_limit,
} from "./side_panel_limit";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("opening_order", () => {
  it("keeps the older panel first and drops closed ones", () => {
    expect(opening_order(["rail"], ["quick_settings", "rail"])).toEqual([
      "rail",
      "quick_settings",
    ]);
    expect(opening_order(["rail", "content"], ["content"])).toEqual([
      "content",
    ]);
  });
});

describe("panels_to_close", () => {
  it("keeps only the newest panel below 1280px", () => {
    expect(
      panels_to_close({
        order: ["quick_settings", "rail"],
        viewport_width: 1279,
        sidebar_width: 64,
      }),
    ).toEqual(["quick_settings"]);
  });

  it("closes the older panel when the content gets less than 480px", () => {
    expect(
      panels_to_close({
        order: ["rail", "quick_settings"],
        viewport_width: 1366,
        sidebar_width: 256,
      }),
    ).toEqual(["rail"]);
  });

  it("allows two panels once the content keeps 480px", () => {
    expect(
      panels_to_close({
        order: ["rail", "quick_settings"],
        viewport_width: 1500,
        sidebar_width: 256,
      }),
    ).toEqual([]);
  });

  it("never closes the only open panel", () => {
    expect(
      panels_to_close({
        order: ["rail"],
        viewport_width: 800,
        sidebar_width: 64,
      }),
    ).toEqual([]);
  });
});

describe("use_side_panel_limit", () => {
  const close_settings = vi.fn();
  const close_rail = vi.fn();
  const original_width = window.innerWidth;
  let container: HTMLDivElement;
  let root: Root;

  function Probe({ settings, rail }: { settings: boolean; rail: boolean }) {
    use_side_panel_limit(
      [
        { kind: "quick_settings", is_open: settings, close: close_settings },
        { kind: "rail", is_open: rail, close: close_rail },
      ],
      256,
    );

    return null;
  }

  const render = (settings: boolean, rail: boolean) =>
    act(() => root.render(<Probe rail={rail} settings={settings} />));

  const set_width = (width: number) => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: width,
      writable: true,
    });
  };

  beforeEach(() => {
    close_settings.mockReset();
    close_rail.mockReset();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    set_width(original_width);
  });

  it("closes the panel that was opened first", () => {
    set_width(1100);
    render(false, true);
    expect(close_rail).not.toHaveBeenCalled();

    render(true, true);
    expect(close_rail).toHaveBeenCalledTimes(1);
    expect(close_settings).not.toHaveBeenCalled();
  });

  it("closes the older panel when the window shrinks", () => {
    set_width(1600);
    render(true, false);
    render(true, true);
    expect(close_settings).not.toHaveBeenCalled();

    set_width(1200);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });

    expect(close_settings).toHaveBeenCalledTimes(1);
    expect(close_rail).not.toHaveBeenCalled();
  });
});
