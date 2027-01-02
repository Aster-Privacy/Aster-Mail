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
import { MemoryRouter, useLocation } from "react-router-dom";

const logout_mock = vi.fn();

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({ is_authenticated: true, logout: logout_mock }),
}));

vi.mock("@aster/ui", () => ({
  Family2faDialogView: (props: {
    title: string;
    action_label: string;
    sign_out_label: string;
    on_action: () => void;
    on_sign_out: () => void;
  }) => (
    <div data-testid="family-2fa-gate">
      <span>{props.title}</span>
      <button type="button" onClick={props.on_action}>
        {props.action_label}
      </button>
      <button type="button" onClick={props.on_sign_out}>
        {props.sign_out_label}
      </button>
    </div>
  ),
}));

const { FAMILY_2FA_EVENT } = await import("@/services/api/client/helpers");
const { Family2faDialog, is_security_settings_path } =
  await import("./family_2fa_dialog");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let current_path = "";

function PathProbe() {
  current_path = useLocation().pathname;

  return null;
}

async function render(path: string): Promise<HTMLDivElement> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <MemoryRouter initialEntries={[path]}>
        <Family2faDialog />
        <PathProbe />
      </MemoryRouter>,
    );
  });

  return container;
}

async function fire_gate() {
  await act(async () => {
    window.dispatchEvent(new CustomEvent(FAMILY_2FA_EVENT));
  });
}

function gate(): Element | null {
  return container?.querySelector('[data-testid="family-2fa-gate"]') ?? null;
}

let assign_spy: ReturnType<typeof vi.fn>;
const original_location = window.location;

beforeEach(() => {
  logout_mock.mockReset();
  sessionStorage.clear();
  assign_spy = vi.fn();
  Object.defineProperty(window, "location", {
    configurable: true,
    value: { ...original_location, assign: assign_spy, replace: assign_spy },
  });
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  Object.defineProperty(window, "location", {
    configurable: true,
    value: original_location,
  });
});

describe("family 2FA gate", () => {
  it("opens security settings in the app without reloading the page", async () => {
    await render("/settings");
    await fire_gate();

    const button = Array.from(container!.querySelectorAll("button")).find(
      (element) => element.textContent === "common.family_2fa_action",
    );

    expect(button).toBeTruthy();

    await act(async () => {
      button!.click();
    });

    expect(assign_spy).not.toHaveBeenCalled();
    expect(current_path).toBe("/settings/security");
    expect(gate()).toBeNull();
    expect(sessionStorage.getItem("aster_settings_anchor")).toBe("sec-2fa");
  });

  it("stays out of the way while two-factor setup is open", async () => {
    await render("/settings");
    await fire_gate();

    await act(async () => {
      (container!.querySelector("button") as HTMLButtonElement).click();
    });
    await fire_gate();
    await fire_gate();

    expect(gate()).toBeNull();
    expect(current_path).toBe("/settings/security");
  });

  it("does not show over security settings opened directly", async () => {
    await render("/settings/security");
    await fire_gate();

    expect(gate()).toBeNull();
  });

  it("still blocks the rest of the app", async () => {
    await render("/");
    await fire_gate();

    expect(gate()).not.toBeNull();
  });

  it("signs you out and keeps the saved contact keys", async () => {
    logout_mock.mockResolvedValue(undefined);
    await render("/");
    await fire_gate();

    const button = Array.from(container!.querySelectorAll("button")).find(
      (element) => element.textContent === "common.family_2fa_sign_out",
    );

    await act(async () => {
      button!.click();
    });

    expect(logout_mock).toHaveBeenCalledTimes(1);
    expect(logout_mock).toHaveBeenCalledWith({ keeps_keys: true });
    expect(gate()).toBeNull();
  });

  it("recognizes security settings under an account prefix", () => {
    expect(is_security_settings_path("/u/0/settings/security")).toBe(true);
    expect(is_security_settings_path("/u/3/settings/security/")).toBe(true);
    expect(is_security_settings_path("/settings/security")).toBe(true);
    expect(is_security_settings_path("/u/0/settings")).toBe(false);
    expect(is_security_settings_path("/settings/account")).toBe(false);
  });
});
