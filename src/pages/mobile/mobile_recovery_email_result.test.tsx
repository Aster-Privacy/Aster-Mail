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
import { MemoryRouter, useNavigate } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const probe = vi.hoisted(() => ({ show_toast: vi.fn() }));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ is_authenticated: true }),
}));
vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: probe.show_toast,
}));

import { MobileRecoveryEmailResult } from "./mobile_recovery_email_result";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const RESULT_KEY = "recovery_email_verification_result";

beforeEach(() => probe.show_toast.mockReset());
afterEach(() => sessionStorage.removeItem(RESULT_KEY));

it.each([
  ["success", "auth.recovery_email_verified", "success"],
  ["error", "auth.verification_failed", "error"],
])("tells the person once about a stored %s", async (stored, text, kind) => {
  const root = createRoot(document.createElement("div"));
  let go: (path: string) => void = () => {};

  function Watch() {
    go = useNavigate();

    return null;
  }

  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={["/verify-recovery-email"]}>
        <MobileRecoveryEmailResult />
        <Watch />
      </MemoryRouter>,
    ),
  );
  sessionStorage.setItem(RESULT_KEY, stored);
  expect(probe.show_toast).not.toHaveBeenCalled();

  await act(async () => go("/"));
  await act(async () => go("/sent"));

  expect(probe.show_toast.mock.calls).toEqual([[text, kind]]);
  expect(sessionStorage.getItem(RESULT_KEY)).toBeNull();
  act(() => root.unmount());
});
