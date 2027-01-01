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

const upgrade = vi.hoisted(() => ({
  show_storage_full_upgrade: vi.fn(),
  show_upgrade_plans: vi.fn(),
}));

vi.mock("@/stores/upgrade_store", () => upgrade);
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "user-1" } }),
}));
vi.mock("@/components/layout/storage_meter", () => ({
  scroll_to_storage_addons: vi.fn(),
}));
vi.mock("@/services/api/billing", () => ({
  get_storage_addons: vi.fn(async () => ({ data: { available_addons: [] } })),
  format_price: () => "",
}));
vi.mock("@/components/settings/billing/billing_constants", () => ({
  ADDON_BADGES: {},
  convert_cents: (cents: number) => cents,
  detect_currency_from_locale: () => "usd",
}));

import { StorageBanner } from "./inbox_storage_banner";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

async function press_get_storage(used_percent: number) {
  await act(async () =>
    root.render(
      <StorageBanner
        storage_total_bytes={1000}
        storage_used_bytes={used_percent * 10}
      />,
    ),
  );
  await act(async () => {
    Array.from(host.querySelectorAll("button"))
      .find((entry) =>
        entry.textContent?.includes("settings.storage_nudge_get_storage"),
      )!
      .click();
  });
}

describe("StorageBanner without an offer", () => {
  it.each([92, 97])("opens the plans at %s percent", async (percent) => {
    await press_get_storage(percent);

    expect(upgrade.show_upgrade_plans).toHaveBeenCalledTimes(1);
    expect(upgrade.show_storage_full_upgrade).not.toHaveBeenCalled();
  });

  it("says storage is full only when it is", async () => {
    await press_get_storage(100);

    expect(upgrade.show_storage_full_upgrade).toHaveBeenCalledTimes(1);
    expect(upgrade.show_upgrade_plans).not.toHaveBeenCalled();
  });
});
