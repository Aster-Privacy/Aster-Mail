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
import { act, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";

const USE_KEY = "auth.reset_second_factor_use_key";
const USE_CODE = "auth.use_authenticator_instead";
const KEY_HINT = "common.step_up_security_key_hint";
const ASSERTION = { id: "assertion" };

const desktop = { value: false };
const hardware_keys = { value: [{ id: "k1", is_passkey: false }] };
const key_assertion = vi.fn();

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
    data: { keys: hardware_keys.value },
  })),
  perform_step_up_webauthn_assertion: () => key_assertion(),
}));
vi.mock("@/services/api/step_up", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/step_up")>()),
  derive_step_up_credentials: vi.fn(
    async (_password: string, totp_code?: string) => ({
      password_hash: "hash",
      ...(totp_code ? { totp_code } : {}),
    }),
  ),
}));

import { KeyPublishPrompt } from "@/components/crypto/key_publish_prompt";
import {
  use_guard_step_up,
  type GuardStepUp,
} from "@/components/guard/use_guard_step_up";
import { StepUpModal } from "@/components/settings/step_up_modal";
import {
  forget_totp_required,
  remember_totp_required,
} from "@/services/api/step_up_cache";
import {
  with_key_publish_proof,
  type KeyPublishAttempt,
} from "@/services/crypto/key_publish_step_up";

let root: Root;
let host: HTMLDivElement;
let guard: GuardStepUp;

function GuardHarness() {
  guard = use_guard_step_up();

  return <>{guard.step_up_modal}</>;
}

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function render(element: ReactElement) {
  act(() => root.render(element));
  await flush();
}

async function render_modal(
  props: Partial<React.ComponentProps<typeof StepUpModal>> = {},
) {
  await render(
    <StepUpModal
      allow_security_key
      confirm_label="approve_now"
      description="d"
      is_open={true}
      on_close={() => {}}
      title="t"
      {...props}
    />,
  );
}

function find_button(label: string): HTMLButtonElement | undefined {
  return Array.from(document.querySelectorAll("button")).find(
    (b) => b.textContent === label,
  );
}

async function click(label: string) {
  const button = find_button(label);

  if (!button) throw new Error(`button missing: ${label}`);
  await act(async () => {
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function code_input(): HTMLInputElement | null {
  return document.getElementById("step-up-code") as HTMLInputElement | null;
}

function type_into(id: string, value: string) {
  const input = document.getElementById(id) as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

beforeEach(() => {
  forget_totp_required();
  remember_totp_required(true);
  desktop.value = false;
  hardware_keys.value = [{ id: "k1", is_passkey: false }];
  key_assertion.mockReset();
  key_assertion.mockResolvedValue(ASSERTION);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("StepUpModal for an account with an authenticator and a security key", () => {
  it("confirms with the password and a security key instead of a code", async () => {
    const on_confirm = vi.fn(async () => {});

    await render_modal({ on_confirm });
    expect(code_input()).not.toBeNull();
    await click(USE_KEY);
    expect(code_input()).toBeNull();
    expect(document.body.textContent).toContain(KEY_HINT);
    expect(find_button("approve_now")?.disabled).toBe(true);
    type_into("step-up-password", "correct horse");
    await click("approve_now");
    expect(on_confirm.mock.calls).toEqual([
      [{ password_hash: "hash", hardware_key_assertion: ASSERTION }],
    ]);
  });

  it("keeps the code as the default and never asks for the key with it", async () => {
    const on_confirm = vi.fn(async () => {});

    await render_modal({ on_confirm });
    expect(document.body.textContent).not.toContain(KEY_HINT);
    type_into("step-up-password", "correct horse");
    expect(find_button("approve_now")?.disabled).toBe(true);
    type_into("step-up-code", "123456");
    await click("approve_now");
    expect(key_assertion).not.toHaveBeenCalled();
    expect(on_confirm.mock.calls).toEqual([
      [{ password_hash: "hash", totp_code: "123456" }],
    ]);
  });

  it("drops a typed code when the key is chosen", async () => {
    const on_confirm = vi.fn(async () => {});

    await render_modal({ on_confirm });
    type_into("step-up-password", "correct horse");
    type_into("step-up-code", "123456");
    await click(USE_KEY);
    await click("approve_now");
    expect(on_confirm.mock.calls).toEqual([
      [{ password_hash: "hash", hardware_key_assertion: ASSERTION }],
    ]);
  });

  it("switches back to an empty code field", async () => {
    const on_confirm = vi.fn(async () => {});

    await render_modal({ on_confirm });
    type_into("step-up-password", "correct horse");
    type_into("step-up-code", "123456");
    await click(USE_KEY);
    await click(USE_CODE);
    expect(code_input()?.value).toBe("");
    expect(find_button("approve_now")?.disabled).toBe(true);
    type_into("step-up-code", "654321");
    await click("approve_now");
    expect(key_assertion).not.toHaveBeenCalled();
    expect(on_confirm.mock.calls).toEqual([
      [{ password_hash: "hash", totp_code: "654321" }],
    ]);
  });

  it("recovers when the key prompt is canceled", async () => {
    const on_confirm = vi.fn(async () => {});

    key_assertion.mockRejectedValueOnce(
      new DOMException("canceled", "NotAllowedError"),
    );
    await render_modal({ on_confirm });
    await click(USE_KEY);
    type_into("step-up-password", "correct horse");
    await click("approve_now");
    expect(on_confirm).not.toHaveBeenCalled();
    expect(
      document.querySelector('[data-testid="step_up_error"]'),
    ).not.toBeNull();
    expect(find_button(USE_CODE)?.disabled).toBe(false);
    await click("approve_now");
    expect(on_confirm.mock.calls).toEqual([
      [{ password_hash: "hash", hardware_key_assertion: ASSERTION }],
    ]);
  });

  it("starts with the code again after the dialog is reopened", async () => {
    await render_modal();
    await click(USE_KEY);
    await render_modal({ is_open: false });
    await render_modal();
    expect(code_input()).not.toBeNull();
    expect(find_button(USE_KEY)).toBeDefined();
  });
});

describe("StepUpModal accounts and callers without the choice", () => {
  it("hides the option when the caller does not allow it", async () => {
    await render_modal({ allow_security_key: undefined });
    expect(code_input()).not.toBeNull();
    expect(find_button(USE_KEY)).toBeUndefined();
  });

  it("hides the option when the account has no security key", async () => {
    hardware_keys.value = [];
    await render_modal();
    expect(code_input()).not.toBeNull();
    expect(find_button(USE_KEY)).toBeUndefined();
  });

  it("hides the option in the desktop app", async () => {
    desktop.value = true;
    await render_modal();
    expect(code_input()).not.toBeNull();
    expect(find_button(USE_KEY)).toBeUndefined();
  });

  it("asks a key-only account for the key without a choice", async () => {
    const on_confirm = vi.fn(async () => {});

    remember_totp_required(false);
    await render_modal({ on_confirm });
    expect(code_input()).toBeNull();
    expect(find_button(USE_KEY)).toBeUndefined();
    expect(find_button(USE_CODE)).toBeUndefined();
    type_into("step-up-password", "correct horse");
    await click("approve_now");
    expect(on_confirm.mock.calls).toEqual([
      [{ password_hash: "hash", hardware_key_assertion: ASSERTION }],
    ]);
  });
});

describe("callers of StepUpModal", () => {
  it("never offers the choice in a Guard approval", async () => {
    await render(<GuardHarness />);
    act(() => {
      void guard.request_proof();
    });
    await flush();
    expect(code_input()).not.toBeNull();
    expect(find_button("guard.step_up_use_passkey")).toBeDefined();
    expect(find_button(USE_KEY)).toBeUndefined();
  });

  it("never offers the choice when a proof replaces the credentials", async () => {
    await render_modal({ on_proof: vi.fn(async () => {}) });
    expect(code_input()).not.toBeNull();
    expect(find_button(USE_KEY)).toBeUndefined();
  });

  it("publishes a key with the password and the security key", async () => {
    const attempt = vi.fn(
      async (proof?: unknown): Promise<KeyPublishAttempt<boolean>> =>
        proof
          ? { status: "finished", value: true }
          : { status: "step_up_refused" },
    );

    await render(<KeyPublishPrompt />);
    act(() => {
      void with_key_publish_proof("external_publish", attempt);
    });
    await flush();
    await click(USE_KEY);
    type_into("step-up-password", "correct horse");
    await click("settings.key_publish_step_up_confirm");
    expect(attempt).toHaveBeenCalledTimes(2);
    expect(attempt.mock.calls[1][0]).toEqual({
      password_hash: "hash",
      hardware_key_assertion: ASSERTION,
    });
  });
});
