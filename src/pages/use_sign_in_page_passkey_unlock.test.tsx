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
import type { TotpVerifyResponse } from "@/services/api/totp";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

const PASSPHRASE = "test passphrase";
const RAW_ID = new Uint8Array([1, 2, 3]);
const PRF_OUTPUT = new Uint8Array(32).fill(9).buffer;
const USER_VERIFIED = 0x05;
const USER_PRESENT_ONLY = 0x01;

const h = vi.hoisted(() => ({
  login: vi.fn(async (..._args: unknown[]) => undefined),
  add_account: vi.fn(async (..._args: unknown[]) => ({ success: true })),
  post: vi.fn(),
  is_adding_account: false,
  stored_passphrase: null as string | null,
  vault_passphrase: "",
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    login: h.login,
    add_account: h.add_account,
    switch_to_account: vi.fn(),
    is_adding_account: h.is_adding_account,
    set_is_adding_account: vi.fn(),
    is_authenticated: false,
    is_loading: false,
    current_account_id: null,
    accounts: [],
  }),
}));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: h.post,
    clear_session_cookies: vi.fn(async () => undefined),
    set_access_token: vi.fn(),
    set_authenticated: vi.fn(),
  },
}));

vi.mock("@/services/api/auth", () => ({
  login_user: vi.fn(),
  get_user_salt: vi.fn(),
  get_user_info: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  get_session_passphrase: vi.fn(async () => h.stored_passphrase),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  hash_email: vi.fn(),
  base64_to_array: vi.fn(),
  decrypt_vault: vi.fn(
    async (_vault: string, _nonce: string, passphrase: string) => {
      if (passphrase !== h.vault_passphrase) throw new Error("decrypt failed");

      return { identity_key: "identity" };
    },
  ),
}));

vi.mock("@/services/account_hub_link", () => ({
  HubAccountError: Error,
  on_hub_accounts_changed: () => () => undefined,
  read_hub_accounts: async () => [],
  uses_account_hub: () => false,
}));

vi.mock("@/services/hub_linked_login", () => ({
  sign_in_with_hub_account: vi.fn(async () => null),
}));

vi.mock("@/native/desktop_device_auth", () => ({ is_tauri: () => false }));

const { use_sign_in_page } = await import("./use_sign_in_page");
const { MAIL_EVENTS } = await import("@/hooks/mail_events");
const { perform_passkey_login } = await import("@/services/api/passkeys");
const { seal_passphrase_with_prf } =
  await import("@/services/crypto/passkey_prf_wrap");

const auth_ready = vi.fn();

window.addEventListener(MAIL_EVENTS.AUTH_READY, auth_ready);

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let page: ReturnType<typeof use_sign_in_page> | null = null;

function Probe() {
  page = use_sign_in_page();

  return null;
}

function use_authenticator(flags: number, prf_output: ArrayBuffer | null) {
  const authenticator_data = new Uint8Array(37);
  const get_mock = vi.fn(async (_options: unknown) => ({
    id: "AQID",
    rawId: RAW_ID.buffer,
    type: "public-key",
    response: {
      authenticatorData: authenticator_data.buffer,
      clientDataJSON: new Uint8Array([5]).buffer,
      signature: new Uint8Array([6]).buffer,
      userHandle: null,
    },
    getClientExtensionResults: () =>
      prf_output ? { prf: { results: { first: prf_output } } } : {},
  }));

  authenticator_data[32] = flags;
  Object.defineProperty(navigator, "credentials", {
    configurable: true,
    value: { get: get_mock },
  });

  return get_mock;
}

async function passkey_response() {
  return perform_passkey_login({
    challenge: "AAAA",
    challenge_token: "token",
    rpId: "app.astermail.org",
    timeout: 60000,
  } as Parameters<typeof perform_passkey_login>[0]);
}

async function sign_in_with_passkey() {
  const result = await passkey_response();

  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <MemoryRouter initialEntries={["/sign-in"]}>
        <Probe />
      </MemoryRouter>,
    );
  });
  await act(async () => {
    await page!.handle_totp_success(result.data as TotpVerifyResponse);
  });
}

describe("opening the mailbox with a passkey", () => {
  const original_credentials = Object.getOwnPropertyDescriptor(
    navigator,
    "credentials",
  );

  beforeEach(async () => {
    h.login.mockClear();
    h.add_account.mockClear();
    auth_ready.mockClear();
    h.is_adding_account = false;
    h.stored_passphrase = null;
    h.vault_passphrase = PASSPHRASE;
    const wrap = await seal_passphrase_with_prf(PRF_OUTPUT, PASSPHRASE, RAW_ID);

    h.post.mockReset();
    h.post.mockResolvedValue({
      data: {
        user_id: "user-1",
        username: "user",
        email: "user@astermail.org",
        csrf_token: "csrf",
        encrypted_vault: "dmF1bHQ=",
        vault_nonce: "bm9uY2U=",
        prf_encrypted_passphrase: wrap!.encrypted,
        prf_nonce: wrap!.nonce,
      },
    });
  });

  afterEach(async () => {
    const signed_in =
      h.login.mock.calls.length + h.add_account.mock.calls.length > 0;

    act(() => root?.unmount());
    container?.remove();
    root = null;
    container = null;
    page = null;
    if (original_credentials) {
      Object.defineProperty(navigator, "credentials", original_credentials);
    } else {
      Reflect.deleteProperty(navigator, "credentials");
    }
    if (signed_in) {
      await vi.waitFor(() => expect(auth_ready).toHaveBeenCalledTimes(1), {
        timeout: 5000,
      });
    }
  });

  it("opens the vault with prf output and signs in with the opened passphrase", async () => {
    const get_mock = use_authenticator(USER_VERIFIED, PRF_OUTPUT);

    await sign_in_with_passkey();

    const request = get_mock.mock.calls[0][0] as {
      publicKey: PublicKeyCredentialRequestOptions;
    };

    expect(request.publicKey.userVerification).toBe("required");
    expect(page!.error).toBe("");
    expect(h.login).toHaveBeenCalledTimes(1);
    expect(h.login.mock.calls[0][2]).toBe(PASSPHRASE);
  });

  it("adds an account with the opened passphrase", async () => {
    h.is_adding_account = true;
    use_authenticator(USER_VERIFIED, PRF_OUTPUT);

    await sign_in_with_passkey();

    expect(h.add_account).toHaveBeenCalledTimes(1);
    expect(h.add_account.mock.calls[0][2]).toBe(PASSPHRASE);
  });

  it("signs in with the stored passphrase when that opens the vault", async () => {
    h.stored_passphrase = PASSPHRASE;
    use_authenticator(USER_VERIFIED, null);

    await sign_in_with_passkey();

    expect(h.login).toHaveBeenCalledTimes(1);
    expect(h.login.mock.calls[0][2]).toBe(PASSPHRASE);
  });

  it("keeps prf output out of the request sent to the server", async () => {
    use_authenticator(USER_VERIFIED, PRF_OUTPUT);

    await passkey_response();

    expect(JSON.stringify(h.post.mock.calls)).not.toContain("prf");
  });

  it.each([
    ["the user was not verified", USER_PRESENT_ONLY, PRF_OUTPUT],
    ["there is no prf result", USER_VERIFIED, null],
    ["the prf output differs", USER_VERIFIED, new Uint8Array(32).buffer],
  ])("asks for the password when %s", async (_name, flags, output) => {
    use_authenticator(flags, output);

    await sign_in_with_passkey();

    expect(page!.error).toBe("passkeys.vault_needs_password");
    expect(h.login).not.toHaveBeenCalled();
  });

  it("asks for the password when the wrap holds an older passphrase", async () => {
    h.vault_passphrase = "newer passphrase";
    use_authenticator(USER_VERIFIED, PRF_OUTPUT);

    await sign_in_with_passkey();

    expect(page!.error).toBe("passkeys.vault_needs_password");
    expect(h.login).not.toHaveBeenCalled();
  });
});
