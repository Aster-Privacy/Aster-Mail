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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  state: {
    accounts: [] as { id: string }[],
    is_loading: false,
    show_add_form: false,
    open_add_form: vi.fn(),
  },
  limits: {},
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: h.limits }),
}));
vi.mock("@/stores/upgrade_store", () => ({ show_plan_limit_upgrade: vi.fn() }));
vi.mock("@/components/settings/hooks/use_external_accounts", () => ({
  use_external_accounts: () => h.state,
}));
vi.mock("@/components/settings/external_accounts/gmail_setup_wizard", () => ({
  GmailSetupWizard: () => null,
}));
vi.mock("@/lib/external_account_modes", () => ({
  external_caps: () => ({ fetching: { at_limit: false } }),
}));

const { GmailWizardHost } = await import("./gmail_wizard_host");

let root: Root;
const on_close = vi.fn();
const sections: unknown[] = [];
const on_navigate = (event: Event) =>
  sections.push((event as CustomEvent<unknown>).detail);

async function show(accounts: string[], show_add_form: boolean) {
  h.state = {
    ...h.state,
    accounts: accounts.map((id) => ({ id })),
    show_add_form,
  };
  await act(async () => root.render(<GmailWizardHost on_close={on_close} />));
}

beforeEach(() => {
  on_close.mockReset();
  sections.length = 0;
  root = createRoot(document.createElement("div"));
  window.addEventListener("navigate-settings", on_navigate);
});

afterEach(async () => {
  window.removeEventListener("navigate-settings", on_navigate);
  await act(async () => root.unmount());
});

describe("GmailWizardHost", () => {
  it("opens the connected accounts after an account was added", async () => {
    await show(["a"], false);
    await show(["a"], true);
    await show(["a", "b"], true);
    await show(["a", "b"], false);

    expect(on_close).toHaveBeenCalledTimes(1);
    expect(sections).toEqual(["external_accounts"]);
  });

  it("only closes when setup was canceled", async () => {
    await show(["a"], false);
    await show(["a"], true);
    await show(["a"], false);

    expect(on_close).toHaveBeenCalledTimes(1);
    expect(sections).toEqual([]);
  });
});
