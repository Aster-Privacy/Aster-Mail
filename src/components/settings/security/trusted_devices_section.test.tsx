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

const api = vi.hoisted(() => ({
  list_trusted_devices: vi.fn(),
  revoke_trusted_device: vi.fn(),
  revoke_all_trusted_devices: vi.fn(),
}));

vi.mock("@/services/api/trusted_devices", () => api);
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));

import { TrustedDevicesSection } from "./trusted_devices_section";

import { set_view_cache_owner } from "@/lib/view_cache";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  set_view_cache_owner("account");
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  set_view_cache_owner(null);
});

describe("TrustedDevicesSection", () => {
  it("keeps the list on screen while a second visit refreshes it", async () => {
    api.list_trusted_devices.mockResolvedValueOnce({
      data: {
        devices: [
          {
            id: "device-1",
            label: "Work laptop",
            created_at: "2026-12-01T00:00:00Z",
            last_used_at: "2026-12-20T00:00:00Z",
            expires_at: "2027-01-20T00:00:00Z",
          },
        ],
      },
    });
    await act(async () => root.render(<TrustedDevicesSection />));

    expect(host.textContent).toContain("Work laptop");

    await act(async () => root.render(null));
    api.list_trusted_devices.mockReturnValueOnce(new Promise(() => {}));
    await act(async () => root.render(<TrustedDevicesSection />));

    expect(api.list_trusted_devices).toHaveBeenCalledTimes(2);
    expect(host.textContent).toContain("Work laptop");
    expect(host.querySelector('[aria-label="common.loading"]')).toBeNull();
  });
});
