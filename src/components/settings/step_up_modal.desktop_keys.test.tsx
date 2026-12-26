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

const desktop = { value: true };
const key_assertion = vi.fn();
const build_proof = vi.fn();
const derive_credentials = vi.fn();

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "u1" } }),
}));
vi.mock("@/native/invoke_bridge", () => ({ is_desktop: () => desktop.value }));
vi.mock("@/services/api/passkeys", () => ({
  is_passkey_supported: () => true,
}));
vi.mock("@/utils/open_link", () => ({ open_external: vi.fn() }));
vi.mock("@/services/api/webauthn", () => ({
  list_hardware_keys: vi.fn(async () => ({
    data: { keys: [{ id: "k1", is_passkey: true }] },
  })),
  perform_step_up_webauthn_assertion: (...a: unknown[]) => key_assertion(...a),
}));
vi.mock("@/services/guard/sign_action", () => ({
  build_step_up_proof: (...a: unknown[]) => build_proof(...a),
  passkey_step_up_proof: vi.fn(),
}));
vi.mock("@/services/api/step_up", () => ({
  fetch_step_up_requirements: vi.fn(async () => ({ totp_required: false })),
  derive_step_up_credentials: (...a: unknown[]) => derive_credentials(...a),
}));

import { StepUpModal } from "@/components/settings/step_up_modal";
import {
  forget_totp_required,
  remember_totp_required,
} from "@/services/api/step_up_cache";

let root: Root;
let host: HTMLDivElement;

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function render_modal(props: {
  on_proof?: (proof: unknown) => Promise<void>;
  on_confirm?: (credentials: unknown) => Promise<void>;
  allow_password_without_key?: boolean;
}) {
  act(() => {
    root.render(
      <StepUpModal
        allow_passkey
        confirm_label="approve_now"
        description="d"
        is_open={true}
        title="t"
        on_close={() => {}}
        {...props}
      />,
    );
  });
  await flush();
}

function password_input(): HTMLInputElement {
  return document.getElementById("step-up-password") as HTMLInputElement;
}

function submit_button(): HTMLButtonElement {
  const found = Array.from(document.querySelectorAll("button")).find(
    (b) => b.textContent === "approve_now",
  );

  if (!found) throw new Error("submit button missing");

  return found as HTMLButtonElement;
}

function set_native_value(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  setter?.call(input, value);
}

function type_password(value: string) {
  const input = password_input();

  act(() => {
    for (let i = 1; i <= value.length; i++) {
      set_native_value(input, value.slice(0, i));
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });
}

function paste_password(value: string) {
  const input = password_input();

  act(() => {
    input.dispatchEvent(new Event("paste", { bubbles: true }));
    set_native_value(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function autofill_password(value: string) {
  const input = password_input();

  act(() => {
    set_native_value(input, value);
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

beforeEach(() => {
  forget_totp_required();
  remember_totp_required(false);
  desktop.value = true;
  key_assertion.mockReset();
  build_proof.mockReset();
  build_proof.mockImplementation((c: { password_hash: string }) => ({
    type: "password",
    password_hash: c.password_hash,
  }));
  derive_credentials.mockReset();
  derive_credentials.mockImplementation(async () => ({
    password_hash: "hash",
  }));
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("StepUpModal for a Guard approval in the desktop app with a passkey", () => {
  it.each([
    ["typed", type_password],
    ["pasted", paste_password],
    ["autofilled", autofill_password],
  ])("enables approve when the password is %s", async (_label, enter) => {
    const on_proof = vi.fn(async () => {});

    await render_modal({ on_proof });
    expect(submit_button().disabled).toBe(true);
    enter("correct horse");
    expect(submit_button().disabled).toBe(false);
    expect(document.body.textContent).not.toContain(
      "common.step_up_key_needs_browser",
    );
  });

  it("sends a password proof without asking for the key", async () => {
    const on_proof = vi.fn(async () => {});

    await render_modal({ on_proof });
    type_password("correct horse");
    await act(async () => {
      submit_button().click();
    });
    await flush();
    expect(key_assertion).not.toHaveBeenCalled();
    expect(derive_credentials).toHaveBeenCalledWith("correct horse", undefined);
    expect(build_proof).toHaveBeenCalledWith({ password_hash: "hash" });
    expect(on_proof).toHaveBeenCalledWith({
      type: "password",
      password_hash: "hash",
    });
  });

  it("still asks for the key in the browser", async () => {
    desktop.value = false;
    key_assertion.mockResolvedValue({ id: "assertion" });
    const on_proof = vi.fn(async () => {});

    await render_modal({ on_proof });
    type_password("correct horse");
    expect(submit_button().disabled).toBe(false);
    await act(async () => {
      submit_button().click();
    });
    await flush();
    expect(key_assertion).toHaveBeenCalledTimes(1);
    expect(build_proof).toHaveBeenCalledWith({
      password_hash: "hash",
      hardware_key_assertion: { id: "assertion" },
    });
  });

  it("sends the password alone when the caller accepts it without a key", async () => {
    const on_confirm = vi.fn(async () => {});

    await render_modal({ on_confirm, allow_password_without_key: true });
    type_password("correct horse");
    expect(submit_button().disabled).toBe(false);
    expect(document.body.textContent).not.toContain(
      "common.step_up_key_needs_browser",
    );
    await act(async () => {
      submit_button().click();
    });
    await flush();
    expect(key_assertion).not.toHaveBeenCalled();
    expect(on_confirm).toHaveBeenCalledWith({ password_hash: "hash" });
  });

  it("keeps sending other desktop step-ups to the browser", async () => {
    const on_confirm = vi.fn(async () => {});

    await render_modal({ on_confirm });
    type_password("correct horse");
    expect(submit_button().disabled).toBe(true);
    expect(document.body.textContent).toContain(
      "common.step_up_key_needs_browser",
    );
  });
});
