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

const h = vi.hoisted(() => ({
  verify: vi.fn(),
  confirm: vi.fn(),
  session: vi.fn(),
  derive: vi.fn(),
  guard: vi.fn(),
  assertion: vi.fn(),
  hardware_keys: [] as { id: string }[],
  account_id: "a1",
  user_id: "u1",
  desktop: false,
}));

vi.mock("react-router-dom", () => ({ useNavigate: () => vi.fn() }));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    is_authenticated: true,
    is_loading: false,
    has_keys: true,
    accounts: [],
    current_account_id: h.account_id,
    switch_to_account: vi.fn(),
    set_is_adding_account: vi.fn(),
    max_account_limit: 3,
    user: { id: h.user_id, email: "ada@astermail.org", display_name: "Ada" },
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ plan_code: "free", max_accounts: 1 }),
}));

vi.mock("@/lib/primary_identity", () => ({
  use_primary_identity: (email: string) => ({ email }),
}));

vi.mock("@/services/api/devices", () => ({
  verify_device_code: h.verify,
  confirm_device_code: h.confirm,
  revoke_device: vi.fn(),
}));

vi.mock("@/services/api/auth", () => ({ get_user_info: h.session }));

vi.mock("@/services/api/step_up", () => ({
  STEP_UP_REQUIRED_CODE: "STEP_UP_REQUIRED",
  fetch_step_up_requirements: async () => ({ totp_required: false }),
  derive_step_up_credentials: h.derive,
}));

vi.mock("@/services/api/webauthn", () => ({
  list_hardware_keys: async () => ({ data: { keys: h.hardware_keys } }),
  perform_step_up_webauthn_assertion: h.assertion,
}));

vi.mock("@/services/api/passkeys", () => ({
  is_passkey_supported: () => true,
}));

vi.mock("@/native/invoke_bridge", () => ({ is_desktop: () => h.desktop }));

vi.mock("@/utils/open_link", () => ({ open_external: vi.fn() }));

vi.mock("@/services/guard/sign_action", () => ({
  build_step_up_proof: vi.fn(),
  passkey_step_up_proof: vi.fn(),
}));

vi.mock("@/components/guard/use_guard_step_up", () => ({
  use_guard_step_up: () => ({ request_proof: vi.fn(), step_up_modal: null }),
}));

vi.mock("@/services/guard/device_code_approval", () => ({
  guard_device_code_action: h.guard,
}));

vi.mock("@/lib/crypto/device_envelope", async (original) => ({
  ...(await original<typeof import("@/lib/crypto/device_envelope")>()),
  seal_vault_key_for_device: async () => new Uint8Array([1, 2, 3]),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { can_persist_session: () => true },
}));

vi.mock("@/services/crypto/session_password_access", () => ({
  session_password_needed: () => false,
  with_session_password: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_passphrase_from_memory: () => "passphrase",
  get_raw_passphrase_from_memory: () => "passphrase",
  get_vault_from_memory: () => ({ data_kek: "vault" }),
}));

vi.mock("@/lib/crypto/extension_link_keys", () => ({
  encode_extension_link_keys: vi.fn(),
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  has_stored_session_passphrase: () => true,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/settings/billing/plan_upgrade_selection", () => ({
  PlanUpgradeSelection: () => null,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/common/account_pill", () => ({
  AccountPill: () => null,
}));

vi.mock("@/components/common/plan_badge", () => ({ PlanBadge: () => null }));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { default: LinkDevice } = await import("./link_device");
const { forget_totp_required, remember_totp_required } = await import(
  "@/services/api/step_up_cache"
);

const FINGERPRINT = "9B16 AF79 0A6A E2F2 55D3";
const CANCELED = "auth.link_device_step_up_canceled";
const SUCCESS = "auth.link_device_success";
const REFUSED = {
  error: "Confirm your identity to continue.",
  code: "FORBIDDEN",
  server_code: "STEP_UP_REQUIRED",
};
const WRONG_PASSWORD = {
  error: "Invalid credentials",
  code: "UNAUTHORIZED",
  server_code: "INVALID_CREDENTIALS",
  details: { failed_factor: "password" },
};
const LINKED = { data: { device_id: "d", machine_name: "m" } };

let container: HTMLDivElement;
let root: Root;

function encode(length: number, value: number): string {
  return btoa(String.fromCharCode(...new Uint8Array(length).fill(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function password_input(): HTMLInputElement | null {
  return document.querySelector("#step-up-password");
}

function find_button(
  scope: ParentNode,
  label: string,
): HTMLButtonElement | undefined {
  return [...scope.querySelectorAll("button")].find(
    (candidate) => candidate.textContent === label,
  );
}

function prompt_button(label: string): HTMLButtonElement {
  let scope: HTMLElement | null = password_input();

  while (scope) {
    const found = find_button(scope, label);

    if (found) return found;
    scope = scope.parentElement;
  }

  throw new Error(`prompt button missing: ${label}`);
}

async function flush(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function type_into(input: Element | null, value: string): Promise<void> {
  if (!(input instanceof HTMLInputElement)) throw new Error("input missing");

  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  await act(async () => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function render_page(): Promise<void> {
  await act(async () => {
    root.render(<LinkDevice />);
  });
}

async function approve_device(): Promise<void> {
  await render_page();
  await type_into(container.querySelector("input"), "ABCD2345");
  await act(async () => {
    find_button(container, "auth.link_device_verify_button")?.click();
  });
  await type_into(
    container.querySelector('[data-testid="device_fingerprint_input"]'),
    FINGERPRINT,
  );
  await act(async () => {
    find_button(container, "auth.link_device_confirm_button")?.click();
  });
  await flush();
}

async function submit_password(value: string): Promise<void> {
  await type_into(password_input(), value);
  await act(async () => {
    prompt_button("auth.link_device_confirm_button").click();
  });
  await flush();
}

describe("link device when the server asks for a confirmation", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/link-device");
    forget_totp_required();
    remember_totp_required(false);
    h.account_id = "a1";
    h.user_id = "u1";
    h.desktop = false;
    h.hardware_keys = [];
    h.assertion.mockReset();
    h.guard.mockReset();
    h.guard.mockResolvedValue({ kind: "off" });
    h.verify.mockReset();
    h.verify.mockResolvedValue({
      data: {
        ed25519_pk: encode(32, 1),
        mlkem_pk: encode(1184, 2),
        envelope_versions: [2],
        x25519_pk: encode(32, 3),
        machine_name: "desk",
      },
    });
    h.derive.mockReset();
    h.derive.mockImplementation(async (password: string) => ({
      password_hash: `hash:${password}`,
    }));
    h.confirm.mockReset();
    h.confirm.mockResolvedValue(LINKED);
    h.session.mockReset();
    h.session.mockImplementation(async () => ({
      data: { user_id: h.user_id },
    }));
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    window.history.replaceState(null, "", "/");
  });

  it("links without a prompt when the server does not ask", async () => {
    await approve_device();

    expect(password_input()).toBeNull();
    expect(h.derive).not.toHaveBeenCalled();
    expect(h.confirm.mock.calls).toEqual([["ABCD2345", "AQID"]]);
    expect(container.textContent).toContain(SUCCESS);
  });

  it("asks for the password after a refusal and then links", async () => {
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();

    expect(password_input()).not.toBeNull();
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).not.toContain(SUCCESS);

    await submit_password("correct horse");

    expect(h.confirm).toHaveBeenCalledTimes(2);
    expect(h.confirm.mock.calls[1]).toEqual([
      "ABCD2345",
      "AQID",
      undefined,
      { password_hash: "hash:correct horse" },
    ]);
    expect(container.textContent).toContain(SUCCESS);
  });

  it("sends a wrong password once and lets you try again", async () => {
    h.confirm
      .mockResolvedValueOnce(REFUSED)
      .mockResolvedValueOnce(WRONG_PASSWORD);
    await approve_device();
    await submit_password("wrong");

    expect(h.confirm).toHaveBeenCalledTimes(2);
    expect(
      document.querySelector('[data-testid="step_up_error"]')?.textContent,
    ).toBe("guard.step_up_password_wrong");
    expect(container.textContent).not.toContain(SUCCESS);

    await submit_password("correct horse");

    expect(h.confirm).toHaveBeenCalledTimes(3);
    expect(container.textContent).toContain(SUCCESS);
  });

  it("sends nothing more when you cancel", async () => {
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();
    await type_into(password_input(), "correct horse");
    await act(async () => {
      prompt_button("common.cancel").click();
    });
    await flush();

    expect(h.derive).not.toHaveBeenCalled();
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain(CANCELED);
  });

  it("closes the prompt when the account changes", async () => {
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();
    h.account_id = "a2";
    h.user_id = "u2";
    await render_page();
    await flush();

    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain(CANCELED);
  });

  it("sends nothing when the account changes after you submit the password", async () => {
    let release: (value: { password_hash: string }) => void = () => undefined;

    h.derive.mockImplementation(
      () =>
        new Promise((resolve) => {
          release = resolve;
        }),
    );
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();
    await submit_password("correct horse");
    expect(h.derive).toHaveBeenCalledTimes(1);

    h.account_id = "a2";
    h.user_id = "u2";
    await render_page();
    await act(async () => release({ password_hash: "old account" }));
    await flush();

    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain(CANCELED);
    expect(container.textContent).not.toContain(SUCCESS);
  });

  it("sends nothing when another tab changed the account", async () => {
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();
    h.session.mockResolvedValue({ data: { user_id: "u2" } });
    await submit_password("correct horse");

    expect(h.session).toHaveBeenCalledTimes(1);
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(password_input()).toBeNull();
    expect(container.textContent).toContain(CANCELED);
    expect(container.textContent).not.toContain(SUCCESS);
  });

  it("sends nothing when the signed-in account can't be checked", async () => {
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();
    h.session.mockResolvedValue({ error: "offline", code: "NETWORK_ERROR" });
    await submit_password("correct horse");

    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(password_input()).toBeNull();
    expect(container.textContent).not.toContain(SUCCESS);
    expect(container.textContent).toContain("errors.connection_failed");
  });

  it("returns to the code when it expires during the prompt", async () => {
    h.confirm
      .mockResolvedValueOnce(REFUSED)
      .mockResolvedValueOnce({ error: "Code expired", code: "NOT_FOUND" });
    await approve_device();
    await submit_password("correct horse");

    expect(h.confirm).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain("auth.link_device_expired_code");
    expect(
      find_button(container, "auth.link_device_verify_button"),
    ).toBeDefined();
  });

  it("adds the security key in the browser", async () => {
    const assertion = { raw_id: "key", response: {}, challenge_token: "c" };

    h.hardware_keys = [{ id: "k1" }];
    h.assertion.mockResolvedValue(assertion);
    h.confirm.mockResolvedValueOnce(REFUSED);
    await approve_device();
    await submit_password("correct horse");

    expect(h.confirm.mock.calls[1][3]).toEqual({
      password_hash: "hash:correct horse",
      hardware_key_assertion: assertion,
    });
    expect(container.textContent).toContain(SUCCESS);
  });

  it("explains when the desktop app needs a security key it can't use", async () => {
    h.desktop = true;
    h.hardware_keys = [{ id: "k1" }];
    h.confirm
      .mockResolvedValueOnce(REFUSED)
      .mockResolvedValueOnce({
        error: "Security key required",
        server_code: "SECURITY_KEY_REQUIRED",
      });
    await approve_device();
    await submit_password("correct horse");

    expect(h.assertion).not.toHaveBeenCalled();
    expect(h.confirm).toHaveBeenCalledTimes(2);
    expect(
      document.querySelector('[data-testid="step_up_error"]')?.textContent,
    ).toBe("common.step_up_key_needs_browser");
  });

  it("does not prompt again when a signed approval is refused", async () => {
    h.guard.mockResolvedValue({ kind: "signed", action: { id: "action" } });
    h.confirm.mockResolvedValue(REFUSED);
    await approve_device();

    expect(password_input()).toBeNull();
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("guard.link_device_step_up_failed");
  });
});
