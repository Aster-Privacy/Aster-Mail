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

import { DomainResultRow } from "./domain_rows";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key} ${Object.values(params).join(" ")}` : key,
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

const by_testid = (id: string) =>
  document.querySelector<HTMLElement>(`[data-testid="${id}"]`);

async function render_row(domain: string, whois_privacy = true) {
  const on_toggle = vi.fn();

  await act(async () => {
    root.render(
      <DomainResultRow
        cart_mode={false}
        in_cart={false}
        on_toggle={on_toggle}
        result={{
          domain,
          available: true,
          price_cents: 1249,
          renewal_price_cents: 1899,
          currency: "usd",
          whois_privacy,
        }}
      />,
    );
  });

  return on_toggle;
}

describe("domain result row details", () => {
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it.each([
    ["asterexample.com", "generic"],
    ["asterexample.app", "https"],
    ["asterexample.io", "country_open"],
  ])("shows the ending icon for %s", async (domain, kind) => {
    await render_row(domain);

    expect(by_testid("domain-row-tld-icon")?.dataset.tldKind).toBe(kind);
  });

  it("opens the ending details without adding the domain", async () => {
    const on_toggle = await render_row("asterexample.io", false);

    await act(async () => {
      by_testid("domain-row-info")!.click();
    });

    const panel = by_testid("domain-row-info-panel")!;

    expect(panel.textContent).toContain(
      "settings.domain_purchase_tld_kind_country_open",
    );
    expect(panel.textContent).toContain("12.49");
    expect(panel.textContent).toContain("18.99");
    expect(by_testid("domain-row-info-privacy")?.textContent).toBe(
      "settings.domain_purchase_summary_not_available",
    );
    expect(on_toggle).not.toHaveBeenCalled();
  });
});
