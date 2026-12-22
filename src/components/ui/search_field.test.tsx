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
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { SearchField } from "./search_field";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function Harness({ initial }: { initial: string }) {
  const [value, set_value] = useState(initial);

  return (
    <SearchField
      on_value_change={set_value}
      placeholder="Search aliases"
      value={value}
    />
  );
}

function render(initial: string) {
  act(() => root.render(<Harness initial={initial} />));

  return container.querySelector<HTMLInputElement>("input")!;
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("SearchField", () => {
  it("names the field after its placeholder", () => {
    expect(render("").getAttribute("aria-label")).toBe("Search aliases");
  });

  it("offers no clear button while the field is empty", () => {
    render("");

    expect(container.querySelector("button")).toBeNull();
  });

  it("clears the text and keeps focus in the field", () => {
    const input = render("shop");

    act(() => container.querySelector<HTMLButtonElement>("button")!.click());

    expect(input.value).toBe("");
    expect(document.activeElement).toBe(input);
    expect(container.querySelector("button")).toBeNull();
  });
});
