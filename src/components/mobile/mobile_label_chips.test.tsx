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
import type { ReactNode } from "react";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string>) =>
      [key, ...Object.values(params ?? {})].join("|"),
  }),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Tooltip: ({ children, tip }: { children?: ReactNode; tip?: ReactNode }) => (
    <span data-tip={tip}>{children}</span>
  ),
}));

import { MobileLabelChips } from "./mobile_label_chips";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("MobileLabelChips tips", () => {
  it("calls a label a label", () => {
    const container = document.createElement("div");
    const root = createRoot(container);

    act(() =>
      root.render(<MobileLabelChips tags={[{ id: "t1", name: "Receipts" }]} />),
    );

    expect(
      container.querySelector("[data-tip]")?.getAttribute("data-tip"),
    ).toBe("common.chip_label_tip|Receipts");
    act(() => root.unmount());
  });
});
