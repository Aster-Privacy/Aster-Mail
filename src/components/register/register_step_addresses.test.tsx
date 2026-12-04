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

import { act, forwardRef, useImperativeHandle } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const widget = vi.hoisted(() => ({
  refresh: vi.fn<() => Promise<string>>(),
  reset: vi.fn(),
  on_verify: null as ((token: string) => void) | null,
}));
const api = vi.hoisted(() => ({ create_alias: vi.fn() }));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TURNSTILE_SITE_KEY: "test-site-key",
  TurnstileWidget: Object.assign(
    forwardRef<unknown, { on_verify: (token: string) => void }>(
      function MockTurnstileWidget(props, ref) {
        widget.on_verify = props.on_verify;
        useImperativeHandle(ref, () => ({
          refresh: widget.refresh,
          reset: widget.reset,
        }));

        return null;
      },
    ),
    { displayName: "MockTurnstileWidget" },
  ),
}));
vi.mock("@/services/api/aliases/matching_claim", () => ({
  auto_claim_matching_addresses: vi.fn().mockResolvedValue([]),
}));
vi.mock("@/services/api/aliases/crud", () => ({
  create_alias: api.create_alias,
}));

import { RegisterStepAddresses } from "./register_step_addresses";

import { en } from "@/lib/i18n/translations/en";

let container: HTMLDivElement;
let root: Root;

function build_reg() {
  return {
    t: (key: string) => key,
    is_dark: false,
    email_domain: "astermail.org",
    added_addresses: [],
    set_added_addresses: vi.fn(),
    handle_addresses_continue: vi.fn(),
  } as unknown as UseRegistrationReturn;
}

function find_button(label: string): HTMLButtonElement {
  const button = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent === label,
  );

  if (!button) throw new Error(`missing button ${label}`);

  return button;
}

function type_first_address(value: string) {
  const input = container.querySelector("input") as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function press_add() {
  await act(async () => {
    find_button("common.add").click();
  });
}

beforeEach(() => {
  (
    globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  widget.refresh.mockReset();
  widget.reset.mockReset();
  api.create_alias.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("onboarding addresses step", () => {
  it("sends a verification token with each new address", async () => {
    const reg = build_reg();

    widget.refresh.mockResolvedValue("token-1");
    api.create_alias.mockResolvedValue({ data: { id: "a1" } });
    await act(async () => root.render(<RegisterStepAddresses reg={reg} />));
    type_first_address("work");
    await press_add();

    expect(api.create_alias).toHaveBeenCalledWith(
      "work",
      "astermail.org",
      undefined,
      "token-1",
    );
    expect(reg.set_added_addresses).toHaveBeenCalledWith([
      "work@astermail.org",
    ]);
    expect(container.textContent).not.toContain(
      "auth.addresses_step_check_failed",
    );
  });

  it("keeps the error visible after the widget verifies again", async () => {
    const reg = build_reg();

    widget.refresh.mockResolvedValue("token-1");
    api.create_alias.mockResolvedValueOnce({
      error: "rejected",
      server_code: "CAPTCHA_FAILED",
    });
    await act(async () => root.render(<RegisterStepAddresses reg={reg} />));
    type_first_address("work");
    await press_add();
    expect(widget.reset).toHaveBeenCalled();
    act(() => widget.on_verify?.("token-2"));
    expect(container.textContent).toContain("auth.addresses_step_check_failed");

    api.create_alias.mockResolvedValueOnce({ data: { id: "a1" } });
    await press_add();
    expect(api.create_alias).toHaveBeenLastCalledWith(
      "work",
      "astermail.org",
      undefined,
      "token-2",
    );
    expect(container.textContent).not.toContain(
      "auth.addresses_step_check_failed",
    );
  });

  it("shows a retryable error when no token arrives and keeps skip working", async () => {
    const reg = build_reg();

    widget.refresh.mockResolvedValue("");
    await act(async () => root.render(<RegisterStepAddresses reg={reg} />));
    type_first_address("work");
    await press_add();

    expect(api.create_alias).not.toHaveBeenCalled();
    expect(container.textContent).toContain("auth.addresses_step_check_failed");
    expect(find_button("common.add").disabled).toBe(false);

    act(() => find_button("auth.skip_for_now").click());
    expect(reg.handle_addresses_continue).toHaveBeenCalledTimes(1);
  });

  it("shows the same error when the server rejects the token", async () => {
    const reg = build_reg();

    widget.refresh.mockResolvedValue("token-2");
    api.create_alias.mockResolvedValue({
      error: "Captcha verification failed",
      code: "FORBIDDEN",
      server_code: "CAPTCHA_FAILED",
    });
    await act(async () => root.render(<RegisterStepAddresses reg={reg} />));
    type_first_address("work");
    await press_add();

    expect(container.textContent).toContain("auth.addresses_step_check_failed");
    expect(container.textContent).not.toContain("Captcha verification failed");
    expect(widget.reset).toHaveBeenCalled();
  });

  it("lets you skip while the check is still running", async () => {
    const reg = build_reg();
    let finish: (token: string) => void = () => {};

    widget.refresh.mockReturnValue(
      new Promise<string>((resolve) => {
        finish = resolve;
      }),
    );
    await act(async () => root.render(<RegisterStepAddresses reg={reg} />));
    type_first_address("work");
    await press_add();

    const skip = find_button("auth.skip_for_now");

    expect(skip.disabled).toBe(false);
    act(() => skip.click());
    expect(reg.handle_addresses_continue).toHaveBeenCalledTimes(1);

    await act(async () => finish("late-token"));
    expect(api.create_alias).not.toHaveBeenCalled();
  });

  it("has english copy for the error", () => {
    expect(en.auth.addresses_step_check_failed).toBeTruthy();
  });
});
