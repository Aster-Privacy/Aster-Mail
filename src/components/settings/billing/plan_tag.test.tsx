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

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { PlanTag } from "@/components/settings/billing/plan_tag";

describe("PlanTag", () => {
  it("draws every promoted plan and add-on the same way", () => {
    const popular = renderToStaticMarkup(<PlanTag>Popular</PlanTag>);
    const best = renderToStaticMarkup(<PlanTag>Best value</PlanTag>);

    expect(popular.replace("Popular", "")).toBe(best.replace("Best value", ""));
    expect(popular).toContain("var(--accent-color)");
    expect(popular).not.toContain("border");
  });

  it("keeps the current plan neutral", () => {
    expect(
      renderToStaticMarkup(<PlanTag tone="neutral">Current</PlanTag>),
    ).not.toContain("--accent-color");
  });
});
