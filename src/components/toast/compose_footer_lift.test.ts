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
import { describe, expect, it } from "vitest";

import {
  compose_footer_lift,
  lift_clear_of_compose_footer,
} from "./compose_footer_lift";

const TOAST = { left: 600, right: 840 };
const TOOLBAR = { top: 844, bottom: 900, left: 720, right: 1424 };
const ATTACHMENTS = { top: 790, bottom: 844, left: 720, right: 1424 };
const BOTTOM = {
  anchor: "inset-x-0",
  align: "items-center",
  column: "flex-col-reverse",
  style: { bottom: "24px" },
};

describe("compose_footer_lift", () => {
  it("keeps the usual position when no composer is open", () => {
    expect(compose_footer_lift([], TOAST, 900)).toBe(0);
    expect(lift_clear_of_compose_footer(BOTTOM, 0)).toBe(BOTTOM);
  });

  it("lifts above the toolbar and the attachments stacked on it", () => {
    expect(compose_footer_lift([TOOLBAR], TOAST, 900)).toBe(56);
    expect(compose_footer_lift([ATTACHMENTS, TOOLBAR], TOAST, 900)).toBe(110);
    expect(lift_clear_of_compose_footer(BOTTOM, 110).style).toEqual({
      bottom: "max(24px, 118px)",
    });
  });

  it("ignores footers beside the toast, higher up, or hidden", () => {
    expect(compose_footer_lift([{ ...TOOLBAR, left: 900 }], TOAST, 900)).toBe(
      0,
    );
    expect(
      compose_footer_lift([{ ...TOOLBAR, top: 400, bottom: 456 }], TOAST, 900),
    ).toBe(0);
    expect(
      compose_footer_lift(
        [{ top: 0, bottom: 0, left: 0, right: 0 }],
        TOAST,
        900,
      ),
    ).toBe(0);
  });

  it("leaves a toast placed at the top alone", () => {
    const top = { ...BOTTOM, style: { top: "12px" } };

    expect(lift_clear_of_compose_footer(top, 110)).toBe(top);
  });
});
