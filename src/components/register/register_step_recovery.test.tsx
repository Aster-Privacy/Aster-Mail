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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));
vi.mock("@/components/ui/sparkle_overlay", () => ({
  SparkleOverlay: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/components/ui/spinner", () => ({ Spinner: () => null }));

import {
  RegisterStepRecoveryCodes,
  RegisterStepRecoveryEmail,
  RegisterStepRecoveryEmailVerification,
} from "./register_step_recovery";

let container: HTMLDivElement;
let root: Root;

function build_reg(overrides: Partial<UseRegistrationReturn>) {
  return {
    t: (key: string) => key,
    is_invited: false,
    generated_email: "",
    recovery_codes: ["ASTER-AAAA-BBBB-CCCC-DDDD"],
    is_key_visible: false,
    is_downloading_key: false,
    is_pdf_downloaded: false,
    is_text_downloaded: false,
    has_copied_key: false,
    has_printed_codes: false,
    show_skip_confirmation: false,
    set_is_key_visible: vi.fn(),
    set_show_skip_confirmation: vi.fn(),
    handle_copy_codes: vi.fn(),
    handle_copy_single_code: vi.fn(),
    handle_download_key: vi.fn(),
    handle_download_txt: vi.fn(),
    handle_print_codes: vi.fn(),
    handle_advance_from_recovery_key: vi.fn(),
    recovery_email: "me@example.com",
    is_email_verified: false,
    recovery_email_required: true,
    resend_cooldown: 0,
    is_resending_verification: false,
    handle_resend_verification: vi.fn(),
    handle_skip_verification: vi.fn(),
    handle_change_recovery_email: vi.fn(),
    ...overrides,
  } as unknown as UseRegistrationReturn;
}

function render_step(reg: UseRegistrationReturn) {
  act(() => {
    root.render(<RegisterStepRecoveryCodes reg={reg} />);
  });
}

function find_button(label: string): HTMLButtonElement {
  const button = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent === label,
  );

  if (!button) throw new Error(`missing button ${label}`);

  return button as HTMLButtonElement;
}

function find_row(label: string): HTMLElement {
  const row = Array.from(
    container.querySelectorAll<HTMLElement>("button, a, [role='button']"),
  ).find((el) => el.textContent?.includes(label));

  if (!row) throw new Error(`missing row ${label}`);

  return row;
}

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("recovery email step", () => {
  it("ties the error to the address box", () => {
    act(() => {
      root.render(
        <RegisterStepRecoveryEmail
          reg={build_reg({
            recovery_email_error: "Enter a valid email",
            set_recovery_email: vi.fn(),
          })}
        />,
      );
    });
    const input = container.querySelector("input")!;
    const error = container.querySelector('[role="alert"]')!;

    expect(input.getAttribute("aria-label")).toBe(
      "common.recovery_email_label",
    );
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(error.textContent).toBe("Enter a valid email");
    expect(input.getAttribute("aria-describedby")).toBe(error.id);
  });
});

describe("recovery codes step", () => {
  it("continues without a warning after the codes are copied", () => {
    const reg = build_reg({ has_copied_key: true });

    render_step(reg);
    act(() => find_button("common.continue").click());

    expect(reg.handle_advance_from_recovery_key).toHaveBeenCalledTimes(1);
    expect(reg.set_show_skip_confirmation).not.toHaveBeenCalled();
  });

  it("asks for confirmation when the codes were not saved", () => {
    const reg = build_reg({});

    render_step(reg);
    act(() => find_button("common.continue").click());

    expect(reg.set_show_skip_confirmation).toHaveBeenCalledWith(true);
    expect(reg.handle_advance_from_recovery_key).not.toHaveBeenCalled();
  });
});

describe("recovery codes actions", () => {
  it("shows every code as plain text", () => {
    const reg = build_reg({});

    render_step(reg);

    expect(container.querySelectorAll("ol li")).toHaveLength(1);
    expect(container.textContent).toContain("ASTER-AAAA-BBBB-CCCC-DDDD");
  });

  it("offers download, copy, and print", () => {
    const reg = build_reg({});

    render_step(reg);
    act(() => find_row("common.download").click());
    act(() => find_row("auth.copy_codes_to_clipboard").click());
    act(() => find_row("auth.print_codes").click());

    expect(reg.handle_download_key).toHaveBeenCalledTimes(1);
    expect(reg.handle_copy_codes).toHaveBeenCalledTimes(1);
    expect(reg.handle_print_codes).toHaveBeenCalledTimes(1);
    expect(reg.handle_advance_from_recovery_key).not.toHaveBeenCalled();
  });

  it("continues without a warning after the codes are printed", () => {
    const reg = build_reg({ has_printed_codes: true });

    render_step(reg);
    act(() => find_button("common.continue").click());

    expect(reg.handle_advance_from_recovery_key).toHaveBeenCalledTimes(1);
  });
});

describe("recovery email verification step", () => {
  it("offers a way to change the address when verification is required", () => {
    const reg = build_reg({});

    act(() => {
      root.render(<RegisterStepRecoveryEmailVerification reg={reg} />);
    });
    act(() => find_button("auth.change_account").click());

    expect(reg.handle_change_recovery_email).toHaveBeenCalledTimes(1);
    expect(
      Array.from(container.querySelectorAll("button")).some(
        (el) => el.textContent === "auth.skip_verification",
      ),
    ).toBe(false);
  });
});
