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
import { describe, it, expect, vi, beforeEach } from "vitest";

const post = vi.fn();
const set_authenticated = vi.fn();
const set_csrf = vi.fn();
const set_dev_token = vi.fn();
const sign_in_v3 = vi.fn();

vi.mock("./client", () => ({
  api_client: { post, set_authenticated, set_csrf, set_dev_token },
}));

vi.mock("./csrf", () => ({ clear_csrf_cache: vi.fn() }));

vi.mock("@/services/crypto/login_v3", async (original) => ({
  ...(await original<typeof import("@/services/crypto/login_v3")>()),
  sign_in_v3,
}));

const {
  forget_standard_sign_in_consent,
  LOGIN_V3_REQUIRED,
  LOGIN_V3_UNAVAILABLE,
  login_user,
} = await import("./auth");
const { set_pending_login_v3, clear_pending_login_v3, is_login_v3_pinned } =
  await import("@/services/crypto/login_v3");
const { get_active_translations } = await import("@/lib/i18n/translations");

const PIN_KEY = "astermail_login_v3_pin:hash";

const request = {
  user_hash: "hash",
  password_hash: "password",
  remember_me: false,
  captcha_token: "captcha",
};

const session = {
  user_id: "user",
  username: "user",
  email: "user@astermail.org",
  csrf_token: "csrf",
  encrypted_vault: "vault",
  vault_nonce: "nonce",
};

describe("login_user with the newer sign-in", () => {
  beforeEach(() => {
    post.mockReset();
    sign_in_v3.mockReset();
    set_authenticated.mockReset();
    set_csrf.mockReset();
    set_dev_token.mockReset();
    clear_pending_login_v3();
    forget_standard_sign_in_consent();
    localStorage.clear();
  });

  it("uses the current sign-in when nothing is pending", async () => {
    post.mockResolvedValue({ data: session });

    await login_user(request as never);

    expect(sign_in_v3).not.toHaveBeenCalled();
    expect(post).toHaveBeenCalledWith("/core/v1/auth/login", {
      ...request,
      device_label: expect.any(String),
    });
  });

  it("uses the newer sign-in when the account is enrolled", async () => {
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValue({ data: session });

    const response = await login_user(request as never);

    expect(sign_in_v3).toHaveBeenCalledWith(request, "proof");
    expect(post).not.toHaveBeenCalled();
    expect(response.data).toMatchObject({ user_id: "user" });
    expect(set_csrf).toHaveBeenCalledWith("csrf");
    expect(set_authenticated).toHaveBeenCalledWith(true);
  });

  it("asks before using the current sign-in for an enrolled account", async () => {
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValue(null);
    post.mockResolvedValue({ data: session });

    const response = await login_user(request as never);

    expect(post).not.toHaveBeenCalled();
    expect(response.data).toBeUndefined();
    expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
    expect(response.error).toBe(
      get_active_translations().auth.sign_in_enhanced_unavailable,
    );
    expect(set_authenticated).not.toHaveBeenCalled();
  });

  it("never falls back for an account this device holds to the newer sign-in", async () => {
    post.mockResolvedValue({ data: session });

    for (let attempt = 0; attempt < 2; attempt++) {
      set_pending_login_v3("hash", "proof", true);
      sign_in_v3.mockResolvedValue(null);

      const response = await login_user(request as never);

      expect(response.data).toBeUndefined();
      expect(response.server_code).toBe(LOGIN_V3_REQUIRED);
      expect(response.error).toBe(
        get_active_translations().auth.sign_in_enhanced_required,
      );
    }

    expect(post).not.toHaveBeenCalled();
    expect(set_authenticated).not.toHaveBeenCalled();
  });

  it("uses the current sign-in with the same request when asked again", async () => {
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValue(null);
    post.mockResolvedValue({ data: session });

    await login_user(request as never);
    set_pending_login_v3("hash", "proof");
    const response = await login_user(request as never);

    expect(post).toHaveBeenCalledTimes(1);
    expect(post).toHaveBeenCalledWith("/core/v1/auth/login", {
      ...request,
      device_label: expect.any(String),
    });
    expect(response.data).toMatchObject({ user_id: "user" });
    expect(set_authenticated).toHaveBeenCalledWith(true);
  });

  it("does not use the current sign-in for a pinned account with nothing pending", async () => {
    localStorage.setItem(PIN_KEY, "1");
    post.mockResolvedValue({ data: session });

    const response = await login_user(request as never);

    expect(sign_in_v3).not.toHaveBeenCalled();
    expect(post).not.toHaveBeenCalled();
    expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
    expect(response.error).toBe(
      get_active_translations().auth.sign_in_older_method_requested,
    );
    expect(is_login_v3_pinned("hash")).toBe(true);
  });

  it("keeps the pin when the newer sign-in is unavailable", async () => {
    localStorage.setItem(PIN_KEY, "1");
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValue(null);

    const response = await login_user(request as never);

    expect(post).not.toHaveBeenCalled();
    expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
    expect(is_login_v3_pinned("hash")).toBe(true);
  });

  it("does not carry the second attempt over to another account", async () => {
    localStorage.setItem(PIN_KEY, "1");
    localStorage.setItem("astermail_login_v3_pin:other", "1");
    post.mockResolvedValue({ data: session });

    await login_user(request as never);
    const response = await login_user({
      ...request,
      user_hash: "other",
    } as never);

    expect(post).not.toHaveBeenCalled();
    expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
  });

  it("asks again once the second attempt window has passed", async () => {
    vi.useFakeTimers();
    try {
      localStorage.setItem(PIN_KEY, "1");
      post.mockResolvedValue({ data: session });

      await login_user(request as never);
      vi.advanceTimersByTime(5 * 60 * 1000 + 1);
      const response = await login_user(request as never);

      expect(post).not.toHaveBeenCalled();
      expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
    } finally {
      vi.useRealTimers();
    }
  });

  it("asks again after a successful newer sign-in", async () => {
    localStorage.setItem(PIN_KEY, "1");
    post.mockResolvedValue({ data: session });

    await login_user(request as never);
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValueOnce({ data: session });
    await login_user(request as never);
    const response = await login_user(request as never);

    expect(post).not.toHaveBeenCalled();
    expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
  });

  it("returns a rejection without retrying on the current sign-in", async () => {
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValue({
      error: "Invalid credentials",
      status: 401,
      server_code: "INVALID_CREDENTIALS",
    });

    const response = await login_user(request as never);

    expect(post).not.toHaveBeenCalled();
    expect(response.server_code).toBe("INVALID_CREDENTIALS");
    expect(set_authenticated).not.toHaveBeenCalled();
  });

  it("keeps the session signed out while a second factor is pending", async () => {
    set_pending_login_v3("hash", "proof");
    sign_in_v3.mockResolvedValue({
      data: { totp_required: true, pending_login_token: "pending" },
    });

    await login_user(request as never);

    expect(set_authenticated).not.toHaveBeenCalled();
  });

  it("does not reuse a pending sign-in for another account", async () => {
    set_pending_login_v3("other", "proof");
    post.mockResolvedValue({ data: session });

    await login_user(request as never);
    await login_user({ ...request, user_hash: "other" } as never);

    expect(sign_in_v3).not.toHaveBeenCalled();
    expect(post).toHaveBeenCalledTimes(2);
  });
});
