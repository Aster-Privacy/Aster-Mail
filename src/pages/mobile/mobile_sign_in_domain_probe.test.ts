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

import { build_mobile_sign_in_handlers } from "./mobile_sign_in_handlers";

import { get_user_salt, login_user } from "@/services/api/auth";
import { derive_sign_in_proof } from "@/services/crypto/login_proof";

const UUID_SHAPE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const WRONG = {
  error: "wrong credentials",
  code: "UNAUTHORIZED",
  server_code: "INVALID_CREDENTIALS",
  status: 401,
};

const state = vi.hoisted(() => ({
  answers: {} as Record<string, unknown>,
  salt_answers: {} as Record<string, unknown>,
  native_platform: null as string | null,
}));

vi.mock("@/services/api/auth", () => ({
  login_user: vi.fn(
    async (request: { user_hash: string }) =>
      state.answers[request.user_hash.replace("hash:", "")],
  ),
  get_user_salt: vi.fn(
    async ({ user_hash }: { user_hash: string }) =>
      state.salt_answers[user_hash.replace("hash:", "")] ?? {
        data: { salt: user_hash },
      },
  ),
  get_user_info: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/api/client/helpers", async (load_original) => ({
  ...(await load_original<typeof import("@/services/api/client/helpers")>()),
  declared_native_platform: () => state.native_platform,
}));

vi.mock("@/services/crypto/key_manager", () => ({
  hash_email: vi.fn(async (email: string) => `hash:${email}`),
  decrypt_vault: vi.fn(async () => ({ identity_key: "identity" })),
  base64_to_array: (value: string) => value,
}));

vi.mock("@/services/crypto/login_proof", () => ({
  derive_sign_in_proof: vi.fn(async () => "proof"),
  clear_pending_login_enrollment: vi.fn(),
}));

vi.mock("@/services/crypto/prekey_service", () => ({
  check_and_replenish_prekeys: vi.fn(async () => undefined),
}));

vi.mock("@/services/sanitize", async (load_original) => ({
  ...(await load_original<typeof import("@/services/sanitize")>()),
  timing_safe_delay: async () => undefined,
}));

vi.mock("@/components/auth/turnstile_widget", () => ({
  TURNSTILE_SITE_KEY: "site-key",
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => null,
}));

function signed_in(email: string) {
  return {
    data: {
      user_id: "user-1",
      username: "ada",
      email,
      encrypted_vault: "dmF1bHQ=",
      vault_nonce: "bm9uY2U=",
    },
  };
}

function build(overrides: Record<string, unknown> = {}) {
  const spies = {
    login: vi.fn(async () => undefined),
    set_error: vi.fn(),
    set_email_domain: vi.fn(),
    set_totp_required: vi.fn(),
    refresh: vi.fn(async () => "fresh-token"),
  };
  const handlers = build_mobile_sign_in_handlers({
    navigate: vi.fn(),
    login: spies.login,
    add_account: vi.fn(async () => ({ success: true })),
    switch_to_account: vi.fn(),
    is_adding_account: false,
    set_is_adding_account: vi.fn(),
    is_authenticated: false,
    accounts: [],
    t: (key: string) => key,
    reauth_account_id: null,
    previous_account_id: null,
    username: "ada",
    password: "correct horse battery",
    set_password: vi.fn(),
    email_domain: "astermail.org",
    set_email_domain: spies.set_email_domain,
    is_domain_explicit: false,
    set_is_domain_explicit: vi.fn(),
    remember_me: true,
    set_is_loading: vi.fn(),
    error: "",
    set_error: spies.set_error,
    set_status: vi.fn(),
    captcha_token: "first-token",
    set_captcha_token: vi.fn(),
    turnstile_ref: { current: { refresh: spies.refresh, reset: vi.fn() } },
    set_totp_required: spies.set_totp_required,
    pending_login_token: "",
    set_pending_login_token: vi.fn(),
    set_available_2fa_methods: vi.fn(),
    set_active_2fa_method: vi.fn(),
    guard_gate: {
      guard_start: null,
      set_guard_user_hash: vi.fn(),
      clear_guard: vi.fn(),
    },
    ...overrides,
  } as unknown as Parameters<typeof build_mobile_sign_in_handlers>[0]);

  return { ...spies, handlers };
}

function requests() {
  return vi.mocked(login_user).mock.calls.map(([request]) => request);
}

function tried() {
  return requests().map((request) => request.user_hash.replace("hash:", ""));
}

describe("mobile sign-in with a username and no domain", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
    state.native_platform = null;
    state.salt_answers = {};
    state.answers = {
      "ada@astermail.org": WRONG,
      "ada@aster.me": WRONG,
      "ada@aster.cx": WRONG,
    };
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    localStorage.clear();
  });

  it("moves on to the new domain and keeps the address that worked", async () => {
    state.answers["ada@aster.me"] = signed_in("ada@aster.me");
    const page = build();

    await page.handlers.handle_login();

    expect(tried()).toEqual(["ada@astermail.org", "ada@aster.me"]);
    expect(page.login).toHaveBeenCalledTimes(1);
    expect(page.set_email_domain).toHaveBeenCalledWith("aster.me");
    expect(requests().map((request) => request.captcha_token)).toEqual([
      "first-token",
      "fresh-token",
    ]);
    expect(
      vi.mocked(derive_sign_in_proof).mock.calls.map((call) => call[1]),
    ).toEqual(["hash:ada@astermail.org", "hash:ada@aster.me"]);
  });

  it("sends one group with every request and stops at three addresses", async () => {
    const page = build();

    await page.handlers.handle_login();

    const groups = requests().map((request) => request.sign_in_group);

    expect(tried()).toEqual([
      "ada@astermail.org",
      "ada@aster.me",
      "ada@aster.cx",
    ]);
    expect(groups[0]).toMatch(UUID_SHAPE);
    expect(new Set(groups).size).toBe(1);
    expect(page.set_error).toHaveBeenLastCalledWith("wrong credentials");
  });

  it("marks both boxes when the details are refused", async () => {
    const set_refused_field = vi.fn();

    await build({ set_refused_field }).handlers.handle_login();

    expect(set_refused_field.mock.calls).toEqual([[null], ["both"]]);
  });

  it("marks no box when the server cannot answer", async () => {
    const set_refused_field = vi.fn();

    state.answers["ada@astermail.org"] = { error: "offline", code: "NETWORK" };
    await build({ set_refused_field }).handlers.handle_login();

    expect(set_refused_field.mock.calls).toEqual([[null]]);
  });

  it("marks only the password box when it is empty", async () => {
    const set_refused_field = vi.fn();

    await build({ set_refused_field, password: "" }).handlers.handle_login();

    expect(set_refused_field.mock.calls).toEqual([["password"]]);
    expect(tried()).toEqual([]);
  });

  it("starts with the address this device already has", async () => {
    state.answers["ada@aster.cx"] = signed_in("ada@aster.cx");
    const page = build({
      accounts: [{ id: "a", user: { email: "ada@aster.cx" } }],
    });

    await page.handlers.handle_login();

    expect(tried()).toEqual(["ada@aster.cx"]);
  });

  it.each([
    ["a typed address", { username: "ada@aster.cx" }, "ada@aster.cx"],
    [
      "a chosen domain",
      { is_domain_explicit: true, email_domain: "aster.me" },
      "ada@aster.me",
    ],
  ])("tries only %s", async (_label, overrides, address) => {
    await build(overrides).handlers.handle_login();

    expect(tried()).toEqual([address]);
    expect(requests()[0].sign_in_group).toBeUndefined();
  });

  it("tries one address while the new domain is off", async () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");

    await build().handlers.handle_login();

    expect(tried()).toEqual(["ada@astermail.org"]);
    expect(requests()[0].sign_in_group).toBeUndefined();
  });

  it("tries one address inside a native client", async () => {
    state.native_platform = "android";

    await build().handlers.handle_login();

    expect(tried()).toEqual(["ada@astermail.org"]);
    expect(requests()[0].sign_in_group).toBeUndefined();
  });

  it.each([
    [
      "a rate limit",
      { error: "slow down", code: "RATE_LIMIT_EXCEEDED", status: 429 },
      "slow down",
    ],
    [
      "a server error",
      { error: "server error", code: "SERVER_ERROR", status: 503 },
      "server error",
    ],
    ["a lost connection", { error: "offline", code: "NETWORK" }, "offline"],
  ])("stops at %s and shows its message", async (_label, answer, message) => {
    state.answers["ada@astermail.org"] = answer;
    const page = build();

    await page.handlers.handle_login();

    expect(tried()).toEqual(["ada@astermail.org"]);
    expect(page.set_error).toHaveBeenLastCalledWith(message);
  });

  it("offers a new link for the address that still needs its email link", async () => {
    const set_pending_verification_hash = vi.fn();

    state.answers["ada@aster.me"] = {
      error: "pending",
      code: "FORBIDDEN",
      server_code: "PENDING_EMAIL_VERIFICATION",
      status: 403,
    };
    const page = build({ set_pending_verification_hash });

    await page.handlers.handle_login();

    expect(tried()).toEqual(["ada@astermail.org", "ada@aster.me"]);
    expect(page.set_error).toHaveBeenLastCalledWith(
      "errors.pending_email_verification",
    );
    expect(set_pending_verification_hash.mock.calls).toEqual([
      [null],
      ["hash:ada@aster.me"],
    ]);
  });

  it("stops when a later salt request fails", async () => {
    state.salt_answers["ada@aster.me"] = { error: "slow down", status: 429 };
    const page = build();

    await page.handlers.handle_login();

    expect(get_user_salt).toHaveBeenCalledTimes(2);
    expect(tried()).toEqual(["ada@astermail.org"]);
    expect(page.set_error).toHaveBeenLastCalledWith("slow down");
  });

  it("stops at the address that asks for a second factor", async () => {
    state.answers["ada@aster.me"] = {
      data: {
        totp_required: true,
        pending_login_token: "pending",
        available_methods: ["totp"],
      },
    };
    const page = build();

    await page.handlers.handle_login();

    expect(tried()).toEqual(["ada@astermail.org", "ada@aster.me"]);
    expect(page.set_totp_required).toHaveBeenCalledWith(true);
    expect(page.login).not.toHaveBeenCalled();
  });
});
