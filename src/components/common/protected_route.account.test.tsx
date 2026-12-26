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

import { peek_view_cache, use_remember_view } from "@/lib/view_cache";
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
vi.mock("react-router-dom", () => ({
  Navigate: () => null,
  useLocation: () => ({ pathname: "/" }),
}));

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

it("keeps view data only for the signed in account", () => {
  function Remembering() {
    use_remember_view("list", state.current_account_id, true);

    return null;
  }
  const view = () => (
    <ProtectedRoute>
      <Remembering />
    </ProtectedRoute>
  );
  const container = document.createElement("div");
  const page = createRoot(container);

  state.current_account_id = "a";
  act(() => page.render(view()));
  expect(peek_view_cache("list")).toBe("a");
  state.is_authenticated = false;
  act(() => page.render(view()));
  expect(peek_view_cache("list")).toBeUndefined();
  state.is_authenticated = true;
  act(() => page.unmount());
});
