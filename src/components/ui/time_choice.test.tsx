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

import { TimeChoice } from "./time_choice";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("time choice", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  async function open_menu(on_change = vi.fn()) {
    await act(async () => {
      root.render(
        <TimeChoice
          format={(value) => String(value).padStart(2, "0")}
          is_option_disabled={(value) => value === 0}
          on_change={on_change}
          options={[0, 15, 30, 45]}
          value={30}
        />,
      );
    });

    const trigger = container.querySelector("button")!;

    await act(async () => {
      trigger.focus();
      trigger.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });

    return Array.from(
      document.querySelectorAll<HTMLElement>('[role="menuitemradio"]'),
    );
  }

  it("shows a chevron on the closed control", async () => {
    await open_menu();

    expect(container.querySelector("button svg")).not.toBeNull();
  });

  it("marks the chosen value and disables unavailable ones", async () => {
    const items = await open_menu();

    expect(items.map((item) => item.textContent)).toEqual([
      "00",
      "15",
      "30",
      "45",
    ]);
    expect(items[2].getAttribute("aria-checked")).toBe("true");
    expect(items[0].hasAttribute("data-disabled")).toBe(true);
  });

  it("reports the picked value as a number", async () => {
    const on_change = vi.fn();
    const items = await open_menu(on_change);

    await act(async () => {
      items[3].click();
    });

    expect(on_change).toHaveBeenCalledWith(45);
  });
});
