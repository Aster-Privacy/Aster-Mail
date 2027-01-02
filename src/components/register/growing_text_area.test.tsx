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
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";

import { GrowingTextArea } from "./growing_text_area";

afterEach(() => vi.restoreAllMocks());

it("grows with the text instead of scrolling", async () => {
  (
    globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockImplementation(
    function (this: HTMLElement) {
      return (this as HTMLTextAreaElement).value.split("\n").length * 20;
    },
  );
  const container = document.createElement("div");
  const root = createRoot(container);
  const draw = (value: string) =>
    act(async () =>
      root.render(
        <GrowingTextArea
          label="Signature"
          max_length={500}
          on_change={vi.fn()}
          placeholder=""
          value={value}
        />,
      ),
    );
  const height = () => container.querySelector("textarea")!.style.height;

  await draw("a");
  expect(height()).toBe("20px");
  await draw("a\nb\nc\nd\ne\nf");
  expect(height()).toBe("120px");
  await draw("a");
  expect(height()).toBe("20px");
  act(() => root.unmount());
});
