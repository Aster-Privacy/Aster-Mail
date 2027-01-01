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
import { createRoot } from "react-dom/client";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ is_authenticated: true }),
}));

import { MobileDomainOrderReturn } from "./mobile_domain_order_return";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  sessionStorage.removeItem("aster_pending_domain_order");
});

it("opens the domains page for a domain that was bought", async () => {
  const root = createRoot(document.createElement("div"));
  let pathname = "";

  function Watch() {
    pathname = useLocation().pathname;

    return null;
  }

  sessionStorage.setItem("aster_pending_domain_order", "abc");
  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={["/inbox"]}>
        <MobileDomainOrderReturn />
        <Watch />
      </MemoryRouter>,
    ),
  );

  expect(pathname).toBe("/settings/domains");
  expect(sessionStorage.getItem("aster_pending_domain_order")).toBe("abc");
  act(() => root.unmount());
});
