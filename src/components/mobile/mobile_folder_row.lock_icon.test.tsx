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
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});

import { MobileFolderRow } from "./mobile_folder_row";

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function render_lock_icon(lock_closed: boolean): SVGElement {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      createElement(MobileFolderRow, {
        label: "Work",
        color: "#3b82f6",
        depth: 0,
        active: false,
        count: 0,
        show_lock_toggle: true,
        lock_closed,
        on_click: () => {},
      }),
    );
  });

  const label = lock_closed ? "common.unlock_folder" : "common.lock_folder";
  const icon = container.querySelector<SVGElement>(
    `button[aria-label='${label}'] svg`,
  );

  if (!icon) throw new Error("lock icon not found");

  return icon;
}

describe("phone folder row lock icon", () => {
  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
  });

  it.each([true, false])(
    "is filled like the folder icon when lock_closed is %s",
    (lock_closed) => {
      const icon = render_lock_icon(lock_closed);

      expect(icon.getAttribute("fill")).toBe("currentColor");
      expect(icon.getAttribute("stroke")).toBeNull();
    },
  );
});
