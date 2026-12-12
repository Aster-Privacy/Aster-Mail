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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

import { RecoveryCodeList } from "./recovery_code_list";

describe("RecoveryCodeList", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("shows every code numbered and readable, never blurred", () => {
    act(() => {
      root.render(<RecoveryCodeList codes={["AAAA-BBBB", "CCCC-DDDD"]} />);
    });

    const items = Array.from(container.querySelectorAll("li"));
    const codes = Array.from(
      container.querySelectorAll<HTMLElement>('[data-testid="recovery-code"]'),
    );

    expect(items.map((item) => item.textContent)).toEqual([
      "1.AAAA-BBBB",
      "2.CCCC-DDDD",
    ]);
    for (const code of codes) {
      expect(code.style.filter).toBe("");
      expect(code.className).not.toContain("blur");
      expect(code.className).toContain("select-text");
    }
  });

  it("marks used codes without hiding them", () => {
    act(() => {
      root.render(
        <RecoveryCodeList
          codes={[
            { code: "AAAA-BBBB", used: true },
            { code: "CCCC-DDDD", used: false },
          ]}
        />,
      );
    });

    const codes = Array.from(
      container.querySelectorAll<HTMLElement>('[data-testid="recovery-code"]'),
    );

    expect(codes[0].dataset.used).toBe("true");
    expect(codes[0].className).toContain("line-through");
    expect(codes[1].dataset.used).toBeUndefined();
  });
});
