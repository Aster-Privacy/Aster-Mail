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
import { afterEach, describe, expect, it, vi } from "vitest";

import { bind_mouse_history_buttons } from "./mouse_history_buttons";

function release(button: number): MouseEvent {
  const event = new MouseEvent("mouseup", {
    button,
    bubbles: true,
    cancelable: true,
  });

  document.body.dispatchEvent(event);

  return event;
}

describe("bind_mouse_history_buttons", () => {
  afterEach(() => vi.restoreAllMocks());

  it("steps back and forward once and cancels the browser default", () => {
    const back = vi.spyOn(window.history, "back").mockImplementation(() => {});
    const forward = vi
      .spyOn(window.history, "forward")
      .mockImplementation(() => {});
    const unbind = bind_mouse_history_buttons(document);

    expect(release(3).defaultPrevented).toBe(true);
    expect(release(4).defaultPrevented).toBe(true);
    expect(release(0).defaultPrevented).toBe(false);
    expect(back).toHaveBeenCalledTimes(1);
    expect(forward).toHaveBeenCalledTimes(1);

    unbind();
    release(3);
    expect(back).toHaveBeenCalledTimes(1);
  });
});
