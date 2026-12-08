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
import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const flow_state: Record<string, unknown> = {};

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/hooks/use_platform", () => ({
  use_platform: () => ({
    safe_area_insets: { top: 0, bottom: 0, left: 0, right: 0 },
  }),
}));

vi.mock("@/pages/forgot_password/use_recovery_flow", () => ({
  use_recovery_flow: () => flow_state,
}));

const { default: MobileForgotPasswordPage } =
  await import("./mobile_forgot_password");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("mobile account recovery with Aster Guard on", () => {
  it("shows the recovery wait when Guard holds the reset", async () => {
    const navigate = vi.fn();

    Object.assign(flow_state, {
      reduce_motion: true,
      navigate,
      step: "guard_held",
      set_step: vi.fn(),
      set_error: vi.fn(),
      guard_held_until: "2026-12-11T12:00:00Z",
    });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    await act(async () => {
      root!.render(<MobileForgotPasswordPage />);
    });

    expect(container.textContent).toContain("guard.recovery_held_title");
    expect(container.textContent).toContain("guard.recovery_held_body");

    const back = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("auth.back_to_sign_in"),
    );

    expect(back).toBeTruthy();
    await act(async () => {
      back!.click();
    });
    expect(navigate).toHaveBeenCalledWith("/sign-in");
  });
});
