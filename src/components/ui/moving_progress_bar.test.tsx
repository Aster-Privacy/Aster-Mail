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
import { renderToStaticMarkup } from "react-dom/server";

import { MovingProgressBar } from "@/components/ui/moving_progress_bar";

describe("MovingProgressBar", () => {
  it("fills to the percent and keeps moving", () => {
    const html = renderToStaticMarkup(
      <MovingProgressBar label="Syncing" percent={42.4} />,
    );

    expect(html).toContain('aria-valuenow="42"');
    expect(html).toContain("width:42.4%");
    expect(html).toContain("moving_progress_sweep");
  });

  it("reports no value while the total is unknown", () => {
    const html = renderToStaticMarkup(<MovingProgressBar percent={null} />);

    expect(html).not.toContain("aria-valuenow");
    expect(html).toContain("width:100%");
  });

  it("never draws past the ends", () => {
    expect(renderToStaticMarkup(<MovingProgressBar percent={140} />)).toContain(
      "width:100%",
    );
    expect(renderToStaticMarkup(<MovingProgressBar percent={-5} />)).toContain(
      "width:0%",
    );
  });
});
