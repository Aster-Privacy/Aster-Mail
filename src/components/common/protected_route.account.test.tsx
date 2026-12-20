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
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import { ProtectedRoute } from "./protected_route";

import { act } from "@/tests/render_hook";

const state = vi.hoisted(() => ({
  current_account_id: "a",
  is_loading: false,
  is_authenticated: true,
}));

vi.mock("@/contexts/auth_context", () => ({ use_auth: () => state }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ is_loading: false }),
}));
vi.mock("@/components/common/full_page_loader", () => ({
  FullPageLoader: () => <div>loading</div>,
}));
vi.mock("@/lib/support_return", () => ({ take_support_return: () => null }));
vi.mock("@/lib/suspension_state", () => ({ use_suspension_state: () => null }));
vi.mock("react-router-dom", () => ({ useLocation: () => ({ pathname: "/" }) }));

function Mailbox() {
  const [owner] = useState(state.current_account_id);

  return <div>{owner}</div>;
}

it("discards the previous account view even when the route stays the same", () => {
  const view = () => (
    <ProtectedRoute>
      <Mailbox />
    </ProtectedRoute>
  );
  const container = document.createElement("div");
  const page = createRoot(container);

  act(() => page.render(view()));
  expect(container.textContent).toBe("a");
  state.current_account_id = "b";
  act(() => page.render(view()));
  expect(container.textContent).toBe("b");
  act(() => page.unmount());
});
