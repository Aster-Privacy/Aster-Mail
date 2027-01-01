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
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

interface Answer {
  error: string;
  code?: string;
  server_code?: string;
}

const login_user_mock = vi.fn(async (): Promise<Answer> => ({ error: "" }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/native/desktop_device_auth", () => ({
  is_tauri: () => false,
  forget_device_account: vi.fn(async () => undefined),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: () => null,
  update_account_device_id: vi.fn(async () => true),
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));

vi.mock("@/services/api/client/helpers", async (import_original) => ({
  ...((await import_original()) as Record<string, unknown>),
  declared_native_platform: () => null,
}));

vi.mock("@/services/api/auth", () => ({
  login_user: () => login_user_mock(),
  get_user_salt: vi.fn(async () => ({
    error: null,
    data: { salt: "c2FsdA==" },
  })),
  get_user_info: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  hash_email: vi.fn(async (email: string) => `hash:${email}`),
  derive_password_hash: vi.fn(async () => ({ hash: "derived", salt: "salt" })),
  decrypt_vault: vi.fn(async () => ({})),
  base64_to_array: () => new Uint8Array(32),
}));

vi.mock("@/services/crypto/prekey_service", () => ({
  check_and_replenish_prekeys: vi.fn(async () => undefined),
}));

vi.mock("./use_sign_in_page", () => ({
  use_sign_in_page: () => {
    const [username, set_username] = useState("bordeaux@aster.cx");
    const [password, set_password] = useState("correct horse battery");
    const [is_loading, set_is_loading] = useState(false);
    const [error, set_error] = useState("");
    const [pending_verification_hash, set_pending_verification_hash] = useState<
      string | null
    >(null);

    return {
      navigate: vi.fn(),
      location: { search: "", pathname: "/sign-in" },
      login: vi.fn(async () => undefined),
      add_account: vi.fn(async () => ({ success: true })),
      switch_to_account: vi.fn(),
      hub_accounts: [],
      hub_signing_in_id: null,
      handle_hub_account: vi.fn(),
      is_adding_account: false,
      set_is_adding_account: vi.fn(),
      is_authenticated: false,
      is_loading,
      auth_loading: false,
      accounts: [],
      t: (key: string) => key,
      is_dark: false,
      reauth_account_id: null,
      previous_account_id: null,
      has_existing_session: false,
      is_password_visible: false,
      set_is_password_visible: vi.fn(),
      username,
      set_username,
      password,
      set_password,
      email_domain: "astermail.org",
      set_email_domain: vi.fn(),
      remember_me: false,
      set_remember_me: vi.fn(),
      set_is_loading,
      error,
      set_error,
      status: "",
      set_status: vi.fn(),
      is_checkout_login: false,
      checkout_status: "",
      captcha_token: "initial-token",
      set_captcha_token: vi.fn(),
      turnstile_ref: {
        current: { refresh: vi.fn(async () => "fresh"), reset: vi.fn() },
      },
      pending_verification_hash,
      set_pending_verification_hash,
      resend_cooldown: 0,
      reset_resend_cooldown: vi.fn(),
      is_resending: false,
      totp_required: false,
      set_totp_required: vi.fn(),
      pending_login_token: "",
      set_pending_login_token: vi.fn(),
      available_2fa_methods: [],
      set_available_2fa_methods: vi.fn(),
      active_2fa_method: null,
      set_active_2fa_method: vi.fn(),
      handle_totp_success: vi.fn(),
      handle_resend_pending: vi.fn(),
      handle_guard_complete: vi.fn(),
      guard_gate: {
        guard_start: null,
        set_guard_user_hash: vi.fn(),
        clear_guard: vi.fn(),
      },
    };
  },
}));

const { default: SignInPage } = await import("./sign_in");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const native_value_setter = Object.getOwnPropertyDescriptor(
  window.HTMLInputElement.prototype,
  "value",
)!.set!;

let root: Root;
let container: HTMLDivElement;

function field(id: string): HTMLInputElement {
  return container.querySelector<HTMLInputElement>(`#${id}`)!;
}

function marked_fields(): string[] {
  return ["sign_in_username", "sign_in_password"].filter((id) =>
    field(id).classList.contains("aster_input_error"),
  );
}

async function type_into(id: string, value: string): Promise<void> {
  await act(async () => {
    native_value_setter.call(field(id), value);
    field(id).dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function press_sign_in(): Promise<void> {
  await act(async () => {
    container
      .querySelector("form")!
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
  });
}

describe("refused sign-in on a computer", () => {
  beforeEach(async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    login_user_mock.mockResolvedValue({
      error: "Invalid credentials",
      server_code: "INVALID_CREDENTIALS",
    });
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/sign-in"]}>
          <SignInPage />
        </MemoryRouter>,
      );
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("marks both boxes and selects the password", async () => {
    await press_sign_in();

    const password = field("sign_in_password");

    expect(marked_fields()).toEqual(["sign_in_username", "sign_in_password"]);
    expect(document.activeElement).toBe(password);
    expect(password.selectionStart).toBe(0);
    expect(password.selectionEnd).toBe(password.value.length);
  });

  it.each(["sign_in_username", "sign_in_password"])(
    "clears the message and the marks when you type in %s",
    async (id) => {
      await press_sign_in();
      expect(container.textContent).toContain("Invalid credentials");

      await type_into(id, "another value");

      expect(container.textContent).not.toContain("Invalid credentials");
      expect(marked_fields()).toEqual([]);
    },
  );

  it("marks no box when the connection fails", async () => {
    login_user_mock.mockResolvedValue({
      error: "connection text",
      code: "NETWORK_ERROR",
    });
    await press_sign_in();

    expect(container.textContent).toContain("connection text");
    expect(marked_fields()).toEqual([]);
  });

  it("marks only the password box when it is empty", async () => {
    await type_into("sign_in_password", "");
    await press_sign_in();

    expect(marked_fields()).toEqual(["sign_in_password"]);
  });

  it("clears an empty password message while an email check is open", async () => {
    login_user_mock.mockResolvedValue({
      error: "unverified",
      server_code: "PENDING_EMAIL_VERIFICATION",
    });
    await press_sign_in();
    await type_into("sign_in_password", "");

    expect(container.textContent).toContain(
      "errors.pending_email_verification",
    );

    await press_sign_in();

    expect(container.textContent).toContain("errors.enter_password");
    expect(marked_fields()).toEqual(["sign_in_password"]);

    await type_into("sign_in_password", "another value");

    expect(container.textContent).not.toContain("errors.enter_password");
    expect(marked_fields()).toEqual([]);
    expect(container.textContent).toContain("auth.resend_verification_email");
  });
});
