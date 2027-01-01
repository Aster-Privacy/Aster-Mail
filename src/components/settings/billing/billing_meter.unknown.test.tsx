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
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { BillingMeter } from "@/components/settings/billing/billing_meter";

const width_for = (percent: number) =>
  /width:\s*([^;"]+)/.exec(
    renderToStaticMarkup(
      <BillingMeter
        label="Storage"
        limit_bytes={10}
        percent={percent}
        used_bytes={0}
      />,
    ),
  )?.[1];

describe("BillingMeter", () => {
  it("stays empty when the used amount is not known", () => {
    expect(width_for(Number.NaN)).toBe("0%");
  });

  it("fills to the used share", () => {
    expect(width_for(40)).toBe("40%");
  });
});
