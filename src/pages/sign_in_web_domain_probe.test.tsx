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
import { MemoryRouter } from "react-router-dom";

const set_error_mock = vi.fn();
interface SentLogin {
  user_hash: string;
  sign_in_group?: string;
}

interface Answer {
  error: string | null;
  code?: string;
  status?: number;
  server_code?: string;
  resets_at?: string;
  data?: { salt: string };
}

const wrong: Answer = {
  error: "Invalid credentials",
  server_code: "INVALID_CREDENTIALS",
};
const login_user_mock = vi.fn(
  async (_request: SentLogin): Promise<Answer> => wrong,
);
const get_user_salt_mock = vi.fn(async (): Promise<Answer> => ({
  error: null,
  data: { salt: "c2FsdA==" },
}));
const page = vi.hoisted(() => ({
  username: "bordeaux",
  password: "correct horse battery",
  accounts: [] as { id: string; user: { email: string } }[],
}));
const refresh_mock = vi.fn(async () => "fresh-token");
const reset_mock = vi.fn();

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
  TurnstileWidget: () => <div data-testid="turnstile" />,
  TURNSTILE_SITE_KEY: "",
}));

vi.mock("@/services/api/client/helpers", async (import_original) => ({
  ...((await import_original()) as Record<string, unknown>),
  declared_native_platform: () => null,
}));

vi.mock("@/services/api/auth", () => ({
  login_user: (request: SentLogin) => login_user_mock(request),
  get_user_salt: (...args: unknown[]) => get_user_salt_mock(...(args as [])),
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
  use_sign_in_page: () => ({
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
    is_loading: false,
    auth_loading: false,
    accounts: page.accounts,
    t: (key: string) => key,
    is_dark: false,
    reauth_account_id: null,
    previous_account_id: null,
    has_existing_session: false,
    is_password_visible: false,
    set_is_password_visible: vi.fn(),
    username: page.username,
    set_username: vi.fn(),
    password: page.password,
    set_password: vi.fn(),
    email_domain: "astermail.org",
    set_email_domain: vi.fn(),
    remember_me: false,
    set_remember_me: vi.fn(),
    set_is_loading: vi.fn(),
    error: "",
    set_error: set_error_mock,
    status: "",
    set_status: vi.fn(),
    is_checkout_login: false,
    checkout_status: "",
    captcha_token: "initial-token",
    set_captcha_token: vi.fn(),
    turnstile_ref: { current: { refresh: refresh_mock, reset: reset_mock } },
    pending_verification_hash: null,
    set_pending_verification_hash: vi.fn(),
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
  }),
}));

const { default: SignInPage } = await import("./sign_in");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

describe("SignInPage domain probing in the browser", () => {
  beforeEach(() => {
    page.username = "bordeaux";
    page.password = "correct horse battery";
    page.accounts = [];
    set_error_mock.mockClear();
    login_user_mock.mockClear();
    get_user_salt_mock.mockClear();
    refresh_mock.mockClear();
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
  });

  async function render_page() {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root!.render(
        <MemoryRouter initialEntries={["/sign-in"]}>
          <SignInPage />
        </MemoryRouter>,
      );
    });
  }

  async function press_sign_in() {
    const form = container!.querySelector("form");

    expect(form).not.toBeNull();

    await act(async () => {
      form!.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );
      await new Promise((resolve) => setTimeout(resolve, 1500));
    });
  }

  function sent_logins() {
    return login_user_mock.mock.calls.map((call) => call[0]);
  }

  it("still tries the second domain so the account is found", async () => {
    await render_page();
    await press_sign_in();

    expect(sent_logins().map((login) => login.user_hash)).toEqual([
      "hash:bordeaux@astermail.org",
      "hash:bordeaux@aster.cx",
    ]);
    expect(set_error_mock).toHaveBeenCalledWith("Invalid credentials");
    expect(set_error_mock).not.toHaveBeenCalledWith(
      "errors.sign_in_domain_unsupported",
    );
  });

  it("sends one group for every login in a press and a new one for the next press", async () => {
    page.password = "caf\u00e9 bordeaux";
    await render_page();
    await press_sign_in();

    const first_press = sent_logins().map((login) => login.sign_in_group);

    login_user_mock.mockClear();
    await press_sign_in();

    const second_press = sent_logins().map((login) => login.sign_in_group);

    expect(first_press).toHaveLength(4);
    expect(new Set(first_press).size).toBe(1);
    expect(first_press[0]).toMatch(/^[0-9a-f-]{36}$/);
    expect(second_press).toHaveLength(4);
    expect(new Set(second_press).size).toBe(1);
    expect(second_press[0]).not.toBe(first_press[0]);
  }, 15000);

  it("lets a one-character address sign in", async () => {
    page.username = "x@aster.cx";
    await render_page();
    await press_sign_in();

    expect(sent_logins().map((login) => login.user_hash)).toEqual([
      "hash:x@aster.cx",
    ]);
    expect(set_error_mock).not.toHaveBeenCalledWith("errors.invalid_username");
  });

  it("sends no group when one address is tried", async () => {
    page.username = "bordeaux@aster.cx";
    await render_page();
    await press_sign_in();

    expect(sent_logins()).toHaveLength(1);
    expect(sent_logins()[0].sign_in_group).toBeUndefined();
  });

  it("tries the address already used on this device first and keeps the others", async () => {
    page.accounts = [{ id: "1", user: { email: "bordeaux@aster.cx" } }];
    await render_page();
    await press_sign_in();

    expect(sent_logins().map((login) => login.user_hash)).toEqual([
      "hash:bordeaux@aster.cx",
      "hash:bordeaux@astermail.org",
    ]);
  });

  it("shows the wait text when a later login answers with a reset time", async () => {
    login_user_mock.mockResolvedValueOnce(wrong).mockResolvedValueOnce({
      error: "raw text",
      code: "RATE_LIMIT_EXCEEDED",
      status: 429,
      server_code: "RATE_LIMIT_EXCEEDED",
      resets_at: new Date(Date.now() + 600000).toISOString(),
    });
    await render_page();
    await press_sign_in();

    expect(login_user_mock).toHaveBeenCalledTimes(2);
    expect(set_error_mock).toHaveBeenLastCalledWith("errors.ip_blocked");
  });

  it("stops at a wait answer without a reset time", async () => {
    login_user_mock.mockResolvedValueOnce({
      error: "raw text",
      code: "RATE_LIMIT_EXCEEDED",
      status: 429,
    });
    await render_page();
    await press_sign_in();

    expect(login_user_mock).toHaveBeenCalledTimes(1);
    expect(set_error_mock).toHaveBeenLastCalledWith("errors.rate_limited");
  });

  it("shows the wait text when the second address cannot be looked up yet", async () => {
    get_user_salt_mock
      .mockResolvedValueOnce({ error: null, data: { salt: "c2FsdA==" } })
      .mockResolvedValueOnce({
        error: "raw text",
        code: "RATE_LIMIT_EXCEEDED",
        status: 429,
        resets_at: new Date(Date.now() + 600000).toISOString(),
      });
    await render_page();
    await press_sign_in();

    expect(login_user_mock).toHaveBeenCalledTimes(1);
    expect(set_error_mock).toHaveBeenLastCalledWith("errors.ip_blocked");
  });

  it.each([
    { error: "connection text", code: "NETWORK_ERROR" },
    { error: "server text", code: "SERVER_ERROR", status: 503 },
  ])("stops and shows the failure itself for $code", async (failure) => {
    login_user_mock.mockResolvedValueOnce(failure);
    await render_page();
    await press_sign_in();

    expect(login_user_mock).toHaveBeenCalledTimes(1);
    expect(set_error_mock).toHaveBeenLastCalledWith(failure.error);
  });
});
