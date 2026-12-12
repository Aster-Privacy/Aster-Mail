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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { BillingSegmented } from "./billing_segmented";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const OPTIONS = [
  { id: "code", label: "Wiederherstellungscode" },
  { id: "password", label: "Vorheriges Passwort" },
  { id: "key_file", label: "Schlüsseldatei" },
] as const;

describe("BillingSegmented", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  function render(fill?: boolean) {
    act(() =>
      root.render(
        <BillingSegmented
          aria_label="tabs"
          fill={fill}
          on_change={() => {}}
          options={[...OPTIONS]}
          value="code"
        />,
      ),
    );

    return {
      list: container.querySelector("[role=tablist]") as HTMLElement,
      tabs: Array.from(container.querySelectorAll("[role=tab]")),
    };
  }

  it("lets every tab shrink and wrap inside the container when filling", () => {
    const { list, tabs } = render(true);

    expect(list.className.split(" ")).toContain("w-full");
    expect(list.className.split(" ")).not.toContain("inline-flex");
    expect(tabs).toHaveLength(3);
    for (const tab of tabs) {
      const classes = tab.className.split(" ");

      expect(classes).toContain("flex-1");
      expect(classes).toContain("min-w-0");
      expect(classes).not.toContain("whitespace-nowrap");
    }
  });

  it("keeps the compact pill layout by default", () => {
    const { list, tabs } = render();

    expect(list.className.split(" ")).toContain("inline-flex");
    for (const tab of tabs) {
      expect(tab.className.split(" ")).toContain("whitespace-nowrap");
      expect(tab.className.split(" ")).not.toContain("flex-1");
    }
  });
});
