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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

import { PasswordStrengthIndicator as SignUpStrengthIndicator } from "@/components/register/password_strength";
import { PasswordStrengthIndicator as RecoveryStrengthIndicator } from "@/pages/forgot_password/shared";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render_hint(element: JSX.Element): string {
  act(() => root.render(element));

  return container.querySelector("p")?.textContent ?? "";
}

describe("password strength length hint", () => {
  for (const password of ["abc", "abcdefghij"]) {
    it(`asks for 12 characters at sign-up for ${password}`, () => {
      expect(render_hint(<SignUpStrengthIndicator password={password} />)).toBe(
        "auth.password_error_length_register",
      );
    });

    it(`asks for 12 characters in recovery for ${password}`, () => {
      expect(
        render_hint(<RecoveryStrengthIndicator password={password} />),
      ).toBe("auth.password_error_length_register");
    });
  }
});
