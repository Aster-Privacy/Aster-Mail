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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/ui/modal", () => ({
  Modal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  ModalHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalTitle: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalDescription: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalBody: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  ModalFooter: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));
vi.mock("@/hooks/use_totp_required", () => ({
  use_totp_required: () => ({
    totp_required: false,
    totp_unknown: false,
    totp_failed: false,
  }),
}));
vi.mock("@/native/invoke_bridge", () => ({ is_desktop: () => false }));
vi.mock("@/services/api/passkeys", () => ({
  is_passkey_supported: () => false,
}));
vi.mock("@/utils/open_link", () => ({ open_external: vi.fn() }));
vi.mock("@/services/api/webauthn", () => ({
  list_hardware_keys: vi.fn(async () => ({ data: { keys: [] } })),
  perform_step_up_webauthn_assertion: vi.fn(),
}));
vi.mock("@/services/guard/sign_action", () => ({
  build_step_up_proof: vi.fn(),
  passkey_step_up_proof: vi.fn(),
}));
vi.mock("@/services/api/step_up", () => ({
  derive_step_up_credentials: vi.fn(async () => ({ password_hash: "h" })),
}));

import { StepUpModal } from "@/components/settings/step_up_modal";

let root: Root;
let host: HTMLDivElement;

function render(is_open: boolean, on_confirm = async () => {}) {
  act(() => {
    root.render(
      <StepUpModal
        confirm_label="confirm-step-up"
        description="d"
        is_open={is_open}
        on_close={() => {}}
        on_confirm={on_confirm}
        title="t"
      />,
    );
  });
}

function password_input(): HTMLInputElement {
  return document.getElementById("step-up-password") as HTMLInputElement;
}

function type_password(value: string) {
  const input = password_input();
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function press_confirm() {
  const button = Array.from(document.querySelectorAll("button")).find(
    (candidate) => candidate.textContent?.includes("confirm-step-up"),
  ) as HTMLButtonElement;

  await act(async () => {
    button.click();
  });
}

beforeEach(() => {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("StepUpModal password state", () => {
  it("forgets the password once the dialog closes", () => {
    render(true);
    type_password("hunter22");
    expect(password_input().value).toBe("hunter22");

    render(false);

    expect(password_input().value).toBe("");
  });

  it("forgets the password once it is confirmed", async () => {
    const on_confirm = vi.fn(async () => {});

    render(true, on_confirm);
    type_password("hunter22");
    await press_confirm();

    expect(on_confirm).toHaveBeenCalledTimes(1);
    expect(password_input().value).toBe("");
  });

  it("keeps the password when the confirmation is refused", async () => {
    render(true, async () => {
      throw new Error("refused");
    });
    type_password("hunter22");
    await press_confirm();

    expect(password_input().value).toBe("hunter22");
  });
});
