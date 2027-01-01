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
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({ get_guard_status: vi.fn() }));

vi.mock("@/services/api/guard", () => api);

import { clear_guard_status_cache, use_guard_status } from "./use_guard_status";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("fills in lists that the server leaves out", async () => {
  clear_guard_status_cache();
  api.get_guard_status.mockResolvedValue({ data: { version: 1 } });
  const root = createRoot(document.createElement("div"));
  let status: ReturnType<typeof use_guard_status>["status"] = null;

  function Probe() {
    status = use_guard_status().status;

    return null;
  }

  await act(async () => root.render(createElement(Probe)));

  expect(status).toMatchObject({
    version: 1,
    devices: [],
    pending_changes: [],
  });
  act(() => root.unmount());
});
