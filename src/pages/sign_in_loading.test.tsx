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
import { MemoryRouter } from "react-router-dom";

import { dismiss_boot_loader } from "@/lib/boot_loader";

const page = vi.hoisted(() => ({
  auth_loading: false,
  has_existing_session: false,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("./use_sign_in_page", () => ({
  use_sign_in_page: () => ({
    ...page,
    t: (key: string) => key,
    guard_gate: { guard_start: null },
  }),
}));

const { default: SignInPage } = await import("./sign_in");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;

async function render_over_boot_screen(): Promise<void> {
  document.body.innerHTML =
    '<div id="initial-loader" data-boot-state=""></div><div id="root"></div>';
  root = createRoot(document.getElementById("root")!);
  await act(async () => {
    root!.render(
      <MemoryRouter initialEntries={["/sign-in"]}>
        <SignInPage />
      </MemoryRouter>,
    );
  });
  await act(async () => {
    dismiss_boot_loader();
    await new Promise((resolve) => setTimeout(resolve, 250));
  });
}

describe("SignInPage while the session loads", () => {
  afterEach(async () => {
    await act(async () => {
      root?.unmount();
      await new Promise((resolve) => setTimeout(resolve, 250));
    });
    root = null;
    page.auth_loading = false;
    page.has_existing_session = false;
    document.body.innerHTML = "";
  });

  it.each(["auth_loading", "has_existing_session"] as const)(
    "keeps the one boot screen while %s",
    async (flag) => {
      page[flag] = true;
      await render_over_boot_screen();

      expect(document.getElementById("initial-loader")).not.toBeNull();
      expect(document.getElementById("root")!.childElementCount).toBe(0);
    },
  );
});
