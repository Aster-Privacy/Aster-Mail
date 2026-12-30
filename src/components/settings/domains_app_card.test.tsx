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
// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { HashRouter, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DomainsAppCard } from "./domains_app_card";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: () =>
    Promise.resolve({ data: { domains: [{ id: "domain-1" }] } }),
}));

vi.mock(
  "@/components/settings/aliases/domain_purchase_flow/domains_wordmark",
  () => ({ DomainsWordmark: () => null }),
);

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function LocationProbe() {
  const location = useLocation();

  return (
    <output data-testid="location">
      {location.pathname + location.search}
    </output>
  );
}

let container: HTMLDivElement;
let root: Root;

beforeEach(async () => {
  window.history.replaceState(null, "", "/#/settings/domains");
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      <HashRouter>
        <DomainsAppCard />
        <LocationProbe />
      </HashRouter>,
    );
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("DomainsAppCard links in the desktop app", () => {
  it.each([
    ["settings.domains_app_manage_cta", "/domains/manage"],
    ["settings.domains_app_path_own_cta", "/domains/manage?add=1"],
    ["settings.domains_app_path_buy_cta", "/domains"],
  ])("keeps %s inside the app router", async (label, target) => {
    const link = Array.from(container.querySelectorAll("a")).find(
      (anchor) => anchor.textContent === label,
    );

    expect(link?.getAttribute("href")).toBe(`#${target}`);

    await act(async () => {
      link?.dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
          cancelable: true,
          button: 0,
        }),
      );
    });

    expect(
      container.querySelector('[data-testid="location"]')?.textContent,
    ).toBe(target);
  });
});
