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

import { ImportGuide } from "./import_guide";
import { MAIL_GUIDES } from "./mail_import_guides";

let container: HTMLDivElement;
let root: Root;

const text = { step: "step", next: "next", known: "known" } as never;

beforeEach(() => {
  (
    globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

const guides = Object.entries(MAIL_GUIDES).filter(([, pages]) => pages.length);

describe("import guide", () => {
  it.each(guides)("draws an icon on every row for %s", async (_id, pages) => {
    for (let page = 0; page < pages.length; page++) {
      await act(async () =>
        root.render(
          <ImportGuide
            logo="/providers/logo.svg"
            on_leave={vi.fn()}
            on_page={vi.fn()}
            on_skip={vi.fn()}
            page={page}
            pages={pages}
            provider="Provider"
            skip_label="skip"
            t={((key: string) => key) as never}
            text={text}
          />,
        ),
      );
      const rows = Array.from(container.querySelectorAll('[role="listitem"]'));

      expect(rows).toHaveLength(pages[page].rows.length);
      for (const row of rows) {
        expect(row.querySelectorAll("svg, img")).toHaveLength(1);
      }
    }
  });

  it("never leaves an iconless row for a provider without a logo", () => {
    for (const page of MAIL_GUIDES.other) {
      for (const row of page.rows) expect(row.icon).toBeDefined();
    }
  });

  it("goes back to the provider list from the first page", async () => {
    const on_leave = vi.fn();
    const on_page = vi.fn();
    const pages = guides[0][1];

    await act(async () =>
      root.render(
        <ImportGuide
          on_leave={on_leave}
          on_page={on_page}
          on_skip={vi.fn()}
          page={0}
          pages={pages}
          provider="Provider"
          skip_label="skip"
          t={((key: string) => key) as never}
          text={text}
        />,
      ),
    );
    const buttons = Array.from(container.querySelectorAll("button"));
    const next = buttons.find((el) => el.textContent === "next")!;
    const back = buttons[buttons.indexOf(next) - 1];

    await act(async () => back.click());
    expect(on_leave).toHaveBeenCalledTimes(1);
    await act(async () => next.click());
    expect(on_page).toHaveBeenCalledWith(1);
  });
});
