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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { RegisterStepKeys } from "./register_step_keys";

let container: HTMLDivElement;
let root: Root;

const render = (generation_status: string) =>
  act(() =>
    root.render(
      <RegisterStepKeys
        reg={
          {
            t: (key: string) => key,
            is_dark: false,
            generation_status,
          } as unknown as UseRegistrationReturn
        }
      />,
    ),
  );

const announced = () =>
  Array.from(container.querySelectorAll('[role="status"]')).map(
    (el) => el.textContent,
  );

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  (document.activeElement as HTMLElement | null)?.blur();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
});

it.each([
  ["", "auth.setup_stage_keys"],
  ["auth.generating_encryption_keys", "auth.setup_stage_keys"],
  ["auth.generating_recovery_codes", "auth.setup_stage_keys"],
  ["auth.encrypting_key_vault", "auth.setup_stage_lock"],
  ["auth.preparing_pgp_key", "auth.setup_stage_lock"],
  ["auth.creating_your_account", "auth.setup_stage_inbox"],
])("while the step is %j, says %s", (generation_status, stage) => {
  render(generation_status);

  expect(announced()).toEqual([stage]);
});

it("moves the reading position to the title", () => {
  render("");

  expect(document.activeElement?.tagName).toBe("H1");
  expect(document.activeElement?.textContent).toBe("auth.setting_up_account");
});

it("announces that setup takes longer than usual", () => {
  vi.useFakeTimers();
  render("auth.creating_your_account");
  act(() => {
    vi.advanceTimersByTime(25000);
  });

  expect(announced()).toEqual([
    "auth.setup_stage_inbox",
    "auth.setup_taking_longer",
  ]);
});
