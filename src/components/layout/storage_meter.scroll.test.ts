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

import { scroll_to_storage_addons } from "./storage_meter";

function add_copy(visible: () => boolean) {
  const node = document.createElement("div");

  node.id = "additional_storage_section";
  node.getClientRects = () =>
    (visible() ? [new DOMRect(0, 0, 10, 10)] : []) as unknown as DOMRectList;
  node.scrollIntoView = vi.fn();
  document.body.append(node);

  return node;
}

describe("scroll_to_storage_addons", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "DOMRect",
      class {
        constructor(
          public x: number,
          public y: number,
          public width: number,
          public height: number,
        ) {}
      },
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  it("scrolls to the copy on the open tab", () => {
    const hidden = add_copy(() => false);
    const visible = add_copy(() => true);

    scroll_to_storage_addons();
    vi.advanceTimersByTime(2000);

    expect(hidden.scrollIntoView).not.toHaveBeenCalled();
    expect(visible.scrollIntoView).toHaveBeenCalled();
  });

  it("waits until the tab that holds it is open", () => {
    let is_open = false;
    const node = add_copy(() => is_open);

    scroll_to_storage_addons();
    vi.advanceTimersByTime(500);
    expect(node.scrollIntoView).not.toHaveBeenCalled();

    is_open = true;
    vi.advanceTimersByTime(500);
    expect(node.scrollIntoView).toHaveBeenCalled();
  });
});
