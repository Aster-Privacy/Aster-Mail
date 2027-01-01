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

import { FilePickList } from "@/components/ui/file_pick_list";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render(disabled = false) {
  const on_press = vi.fn();
  const on_drop = vi.fn();

  act(() =>
    root.render(
      <FilePickList
        disabled={disabled}
        on_drop={on_drop}
        rows={[
          { id: "file", label: "Choose file", description: "CSV", on_press },
        ]}
      />,
    ),
  );

  return { on_press, on_drop, zone: container.firstElementChild! };
}

const fire = (target: Element, type: string) =>
  act(() => {
    target.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
  });

describe("FilePickList", () => {
  it("opens the picker from anywhere on the row", () => {
    const { on_press } = render();

    act(() => container.querySelector("button")!.click());

    expect(on_press).toHaveBeenCalledTimes(1);
  });

  it("says where to drop, then hands over the file", () => {
    const { on_drop, zone } = render();

    fire(zone, "dragover");
    expect(container.textContent).toContain("settings.drop_files_here");
    fire(zone, "drop");

    expect(on_drop).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("Choose file");
  });

  it("ignores drops while busy", () => {
    const { on_drop, zone } = render(true);

    fire(zone, "dragover");
    fire(zone, "drop");

    expect(on_drop).not.toHaveBeenCalled();
    expect(container.textContent).not.toContain("settings.drop_files_here");
  });
});
