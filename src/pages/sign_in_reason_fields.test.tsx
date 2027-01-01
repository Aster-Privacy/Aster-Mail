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
import { act, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

const page = vi.hoisted(() => ({
  error: "",
  pending_hash: null as string | null,
  resend_cooldown: 0,
  handle_resend_pending: vi.fn(),
}));

const page_state = vi.hoisted(() => () => ({
  navigate: vi.fn(),
  location: { search: "", pathname: "/sign-in" },
  safe_area_insets: {},
  reduce_motion: true,
  login: vi.fn(),
  add_account: vi.fn(),
  switch_to_account: vi.fn(),
  hub_accounts: [],
  hub_signing_in_id: null,
  handle_hub_account: vi.fn(),
  is_adding_account: false,
  set_is_adding_account: vi.fn(),
  is_authenticated: false,
  is_loading: false,
  set_is_loading: vi.fn(),
  auth_loading: false,
  accounts: [],
  t: (key: string) => key,
  reauth_account_id: null,
  previous_account_id: null,
  has_existing_session: false,
  is_password_visible: false,
  set_is_password_visible: vi.fn(),
  username: "",
  set_username: vi.fn(),
  password: "",
  set_password: vi.fn(),
  email_domain: "astermail.org",
  set_email_domain: vi.fn(),
  is_domain_explicit: false,
  set_is_domain_explicit: vi.fn(),
  remember_me: false,
  set_remember_me: vi.fn(),
  error: page.error,
  set_error: vi.fn(),
  status: "",
  set_status: vi.fn(),
  is_checkout_login: false,
  checkout_status: "",
  captcha_token: "",
  set_captcha_token: vi.fn(),
  turnstile_ref: { current: null },
  pending_verification_hash: page.pending_hash,
  set_pending_verification_hash: vi.fn(),
  resend_cooldown: page.resend_cooldown,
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
  handle_resend_pending: page.handle_resend_pending,
  handle_guard_complete: vi.fn(),
  guard_gate: {
    guard_start: null,
    set_guard_user_hash: vi.fn(),
    clear_guard: vi.fn(),
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TurnstileWidget: () => null,
  TURNSTILE_SITE_KEY: "",
}));

vi.mock("./use_sign_in_page", () => ({ use_sign_in_page: page_state }));

vi.mock("./mobile/use_mobile_sign_in", () => ({
  use_mobile_sign_in: page_state,
}));

const { default: SignInPage } = await import("./sign_in");
const { default: MobileSignInPage } = await import("./mobile/mobile_sign_in");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function marked_fields(): string[] {
  return ["sign_in_username", "sign_in_password"].filter((id) => {
    const field = container.querySelector(`#${id}`);

    expect(field).not.toBeNull();

    return field!.classList.contains("aster_input_error");
  });
}

const pages: [string, ComponentType][] = [
  ["computer", SignInPage],
  ["phone", MobileSignInPage],
];

describe.each(pages)("sign-in boxes on a %s", (_label, Page) => {
  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    page.error = "";
    page.pending_hash = null;
    page.resend_cooldown = 0;
    page.handle_resend_pending.mockClear();
  });

  function button_named(text: string): HTMLButtonElement | undefined {
    return Array.from(container.querySelectorAll("button")).find((button) =>
      button.textContent?.includes(text),
    );
  }

  it("offers to resend the email link an account still needs", async () => {
    page.pending_hash = "hash-1";
    await render_with_error("errors.pending_email_verification");
    await act(async () => {
      button_named("auth.resend_verification_email")!.click();
    });

    expect(page.handle_resend_pending).toHaveBeenCalledTimes(1);
  });

  it("counts down before the link can be sent again", async () => {
    page.pending_hash = "hash-1";
    page.resend_cooldown = 60;
    await render_with_error("errors.pending_email_verification");

    expect(button_named("auth.resend_in_seconds")?.disabled).toBe(true);
  });

  it("offers no resend for other errors", async () => {
    await render_with_error("errors.network");

    expect(button_named("auth.resend_verification_email")).toBeUndefined();
  });

  async function render_with_error(error: string): Promise<void> {
    page.error = error;
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={["/sign-in"]}>
          <Page />
        </MemoryRouter>,
      );
    });
  }

  it.each([
    "common.session_expired_sign_in",
    "common.signed_out_inactivity",
    "common.device_revoked",
  ])("shows %s without marking a box", async (message) => {
    await render_with_error(message);

    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      message,
    );
    expect(marked_fields()).toEqual([]);
  });

  it("leaves the boxes alone when no box caused the error", async () => {
    await render_with_error("errors.network");

    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "errors.network",
    );
    expect(marked_fields()).toEqual([]);
  });
});
