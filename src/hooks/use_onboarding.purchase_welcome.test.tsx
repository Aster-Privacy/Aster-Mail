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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import { use_onboarding } from "@/hooks/use_onboarding";
import { set_purchase_welcome_open } from "@/lib/checkout_confirmation";
import { mark_first_run } from "@/lib/first_run";

const vault = vi.hoisted(() => ({}));

vi.mock("@/contexts/auth_context", () => ({ use_auth: () => ({ vault }) }));
vi.mock("@/services/api/onboarding", () => ({
  DEFAULT_ONBOARDING_STATE: {},
  get_onboarding_state: async () => ({
    data: {},
    is_completed: false,
    is_skipped: false,
  }),
  update_onboarding_state: async () => {},
}));

function Tour() {
  return <p>{use_onboarding().should_show_onboarding ? "tour" : "waiting"}</p>;
}

it("holds the tour until the purchase window closes", async () => {
  const container = document.createElement("div");
  const root = createRoot(container);

  mark_first_run();
  set_purchase_welcome_open(true);
  await act(async () => root.render(<Tour />));
  expect(container.textContent).toBe("waiting");
  await act(async () => set_purchase_welcome_open(false));
  expect(container.textContent).toBe("tour");
  await act(async () => root.unmount());
});
