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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { YearlySwitchSummary } from "./yearly_switch_summary";

vi.mock("@/services/api/billing", () => ({
  format_price: (cents: number) => `$${(cents / 100).toFixed(2)}`,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  document.body.removeChild(container);
});

describe("YearlySwitchSummary", () => {
  it("shows the credit and the amount due today", () => {
    act(() =>
      root.render(
        <YearlySwitchSummary
          failed={false}
          loading={false}
          preview={{
            credit_cents: 150,
            amount_due_cents: 2749,
            currency: "usd",
          }}
        />,
      ),
    );
    expect(container.textContent).toContain("-$1.50");
    expect(container.textContent).toContain("$27.49");
    expect(container.textContent).not.toContain(
      "settings.yearly_switch_discount_ends",
    );
  });

  it("warns when the current discount ends on the switch", () => {
    act(() =>
      root.render(
        <YearlySwitchSummary
          failed={false}
          loading={false}
          preview={{
            credit_cents: 0,
            amount_due_cents: 2899,
            currency: "usd",
            current_discount_ends: true,
          }}
        />,
      ),
    );
    expect(container.textContent).toContain(
      "settings.yearly_switch_discount_ends",
    );
    expect(container.textContent).not.toContain(
      "settings.yearly_switch_credit",
    );
  });

  it("explains a failed preview instead of showing an amount", () => {
    act(() =>
      root.render(
        <YearlySwitchSummary failed loading={false} preview={null} />,
      ),
    );
    expect(container.textContent).toContain(
      "settings.yearly_switch_preview_failed",
    );
  });
});
