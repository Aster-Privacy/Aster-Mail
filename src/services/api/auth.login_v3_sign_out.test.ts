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
const sign_in_v3 = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    post,
    set_authenticated: vi.fn(),
    set_csrf: vi.fn(),
    set_dev_token: vi.fn(),
  },
}));

vi.mock("./csrf", () => ({ clear_csrf_cache: vi.fn() }));

vi.mock("@/services/crypto/device_key_store", () => ({
  get_device_wrap_key: vi.fn(async () => null),
  clear_device_wrap_key_cache: vi.fn(),
  delete_device_wrap_key: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/login_v3", async (original) => ({
  ...(await original<typeof import("@/services/crypto/login_v3")>()),
  sign_in_v3,
}));

const { forget_standard_sign_in_consent, LOGIN_V3_UNAVAILABLE, login_user } =
  await import("./auth");
const {
  clear_local_storage_keeping_login_v3_pins,
  clear_pending_login_v3,
  is_login_v3_pinned,
} = await import("@/services/crypto/login_v3");
const { secure_clear_local_storage } =
  await import("@/services/crypto/secure_storage");
const { erase_local_storage_traces } =
  await import("@/contexts/auth/local_data_registry");

const PIN_KEY = "astermail_login_v3_pin:hash";

const request = {
  user_hash: "hash",
  password_hash: "password",
  remember_me: false,
  captcha_token: "captcha",
};

describe("newer sign-in pin across sign-out", () => {
  beforeEach(() => {
    post.mockReset();
    sign_in_v3.mockReset();
    clear_pending_login_v3();
    forget_standard_sign_in_consent();
    localStorage.clear();
  });

  it("keeps the pin when the account signs out", () => {
    localStorage.setItem(PIN_KEY, "1");

    secure_clear_local_storage();

    expect(is_login_v3_pinned("hash")).toBe(true);
  });

  it("sends no older proof after sign-out when the server offers no newer sign-in", async () => {
    localStorage.setItem(PIN_KEY, "1");
    post.mockResolvedValue({ data: { user_id: "user", csrf_token: "csrf" } });

    secure_clear_local_storage();

    const response = await login_user(request as never);

    expect(sign_in_v3).not.toHaveBeenCalled();
    expect(post).not.toHaveBeenCalled();
    expect(response.data).toBeUndefined();
    expect(response.server_code).toBe(LOGIN_V3_UNAVAILABLE);
  });

  it("keeps the pin when the cache is cleared from settings", () => {
    localStorage.setItem(PIN_KEY, "1");
    localStorage.setItem("astermail_theme", "dark");

    clear_local_storage_keeping_login_v3_pins();

    expect(is_login_v3_pinned("hash")).toBe(true);
    expect(localStorage.getItem("astermail_theme")).toBeNull();
  });

  it("removes the pin when this device's data is erased", () => {
    localStorage.setItem(PIN_KEY, "1");

    erase_local_storage_traces();

    expect(is_login_v3_pinned("hash")).toBe(false);
  });
});
