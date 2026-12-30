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
import type { DecryptedDomainAddress } from "@/services/api/domains";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, expect, it, vi } from "vitest";

const probe = vi.hoisted(() => ({ update: vi.fn(), toast: vi.fn() }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: probe.toast,
}));
vi.mock("@/services/api/domains", () => ({
  update_domain_address: probe.update,
}));

const { DomainAddressSwitch } = await import("./domain_address_switch");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ADDRESS = {
  id: "a1",
  domain_id: "d1",
  local_part: "shop",
  is_enabled: false,
} as DecryptedDomainAddress;

async function press_switch() {
  const container = document.createElement("div");
  const root = createRoot(container);
  const on_toggled = vi.fn();

  document.body.appendChild(container);
  act(() =>
    root.render(
      <DomainAddressSwitch
        address={ADDRESS}
        domain_name="example.com"
        on_toggled={on_toggled}
      />,
    ),
  );
  expect(container.textContent).toContain("common.disabled");
  await act(async () =>
    container.querySelector<HTMLInputElement>("input")?.click(),
  );
  act(() => root.unmount());
  container.remove();

  return on_toggled;
}

beforeEach(() => {
  probe.update.mockReset();
  probe.toast.mockReset();
});

it("turns an address back on", async () => {
  probe.update.mockResolvedValue({ data: {} });
  const on_toggled = await press_switch();

  expect(probe.update).toHaveBeenCalledWith("d1", "a1", { is_enabled: true });
  expect(on_toggled).toHaveBeenCalledWith(true);
});

it("reports a failed change and keeps the address as it was", async () => {
  probe.update.mockResolvedValue({ error: "nope" });
  const on_toggled = await press_switch();

  expect(on_toggled).not.toHaveBeenCalled();
  expect(probe.toast).toHaveBeenCalledWith(
    "settings.alias_toggle_failed",
    "error",
  );
});
