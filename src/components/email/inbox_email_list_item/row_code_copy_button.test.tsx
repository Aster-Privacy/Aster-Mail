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

import { RowCodeCopyButton } from "./row_code_copy_button";

import { EmailTag } from "@/components/ui/email_tag";

const copy = vi.hoisted(() => vi.fn());

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/utils/copy_with_toast", () => ({ copy_with_toast: copy }));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;
const open_row = vi.fn();
const on_copied = vi.fn();

beforeEach(() => {
  copy.mockReset();
  copy.mockResolvedValue(true);
  on_copied.mockClear();
  open_row.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <div onClick={open_row} onKeyDown={open_row}>
        <RowCodeCopyButton code="008621" on_copied={on_copied} />
        <EmailTag icon="info" label="badge" variant="custom" />
      </div>,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("copy code chip in a mail row", () => {
  it("shares every class of the badges beside it and has no outline", () => {
    const chip = container.querySelector("button")!;
    const badge = container.querySelector("span.mail_label_chip")!;

    for (const name of Array.from(badge.classList)) {
      expect(chip.classList.contains(name)).toBe(true);
    }
    expect(chip.className).not.toMatch(/\bborder\b|font-mono/);
    expect(chip.className).toContain("tabular-nums");
    expect(chip.firstElementChild!.tagName.toLowerCase()).toBe("svg");
  });

  it("copies without opening the row", () => {
    const chip = container.querySelector("button")!;

    act(() => {
      chip.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
      chip.click();
    });

    expect(copy).toHaveBeenCalledTimes(1);
    expect(copy.mock.calls[0][0]).toBe("008621");
    expect(open_row).not.toHaveBeenCalled();
  });

  it.each([
    [true, 1],
    [false, 0],
  ])(
    "when the copy result is %s, reports it %i times",
    async (copied, times) => {
      copy.mockResolvedValue(copied);

      await act(async () => {
        container.querySelector("button")!.click();
      });

      expect(on_copied).toHaveBeenCalledTimes(times);
    },
  );
});
