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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { DeleteAccountModal } from "@/components/modals/delete_account_modal";
import { VanguardSection } from "@/components/settings/security/vanguard_section";

const h = vi.hoisted(() => ({
  desktop: false,
  key_works: true,
  has_key: true,
  totp: false,
  account: "user-1",
  during_prompt: null as null | (() => void | Promise<void>),
  key_rejected: false,
  sent: [] as Record<string, unknown>[],
  logout: vi.fn(async () => undefined),
  deleted: vi.fn(),
}));

vi.mock("@/native/invoke_bridge", () => ({ is_desktop: () => h.desktop }));
vi.mock("@/lib/i18n/translations", () => ({
  get_active_translations: () => ({
    common: { step_up_key_needs_browser: "use a browser" },
    guard: { step_up_key_failed: "key failed" },
    errors: { authentication_failed_webauthn: "key failed" },
  }),
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/lib/confirm_phrase", () => ({
  matches_account_deletion_phrase: (text: string) => text === "DELETE",
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    user: { id: "user-1", email: "ada@example.com" },
    logout: h.logout,
  }),
  use_auth_safe: () => ({ current_account_id: "user-1" }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: { plan_code: "nova" },
    is_loading: false,
  }),
}));
vi.mock("@/components/settings/security/app_lock_section", () => ({
  AppLockSection: () => null,
}));
vi.mock("@/components/common/plan_locked", () => ({
  PlanUpgradeButton: () => null,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/services/app_lock_unlock", () => ({ remove_app_lock: vi.fn() }));
vi.mock("@/services/app_lock_store", () => ({ clear_session_unlock: vi.fn() }));
vi.mock("@/services/vanguard_store", async (original) => ({
  ...(await original<object>()),
  is_vanguard_enabled: () => true,
  set_vanguard_enabled: vi.fn(),
  load_vanguard_state: async () => ({ enabled: true, eligible: true }),
}));
vi.mock("@/services/lockdown_store", async (original) => ({
  ...(await original<object>()),
  is_lockdown_enabled: () => true,
  set_lockdown_enabled: vi.fn(),
  init_lockdown_from_server: async () => true,
}));
vi.mock("@/services/api/totp", () => ({
  classify_totp_error: () => null,
  get_totp_status: async () => ({ data: { enabled: h.totp } }),
}));
vi.mock("@/services/api/auth", () => ({
  get_user_salt: async () => ({ data: { salt: "AAAA", kdf_version: 1 } }),
}));
vi.mock("@/services/api/step_up", () => ({
  fetch_step_up_requirements: async () => ({
    salt: new Uint8Array(3),
    totp_required: h.totp,
    kdf_version: 1,
  }),
}));
vi.mock("@/services/crypto/login_proof", () => ({
  derive_current_account_proof: async () => "proof",
  read_kdf_version: () => 1,
  unpin_accounts: vi.fn(),
  user_hash_pin_key: (value: string) => value,
  user_id_pin_key: (value: string) => value,
}));
vi.mock("@/services/crypto/key_manager", () => ({
  hash_email: async () => "hash",
  base64_to_array: () => new Uint8Array(3),
}));
vi.mock("@/services/api/passkey_window", async (original) => ({
  ...(await original<object>()),
  get_passkey_credential: async () => {
    await h.during_prompt?.();
    if (!h.key_works) throw new DOMException("no", "NotAllowedError");

    return {
      rawId: new Uint8Array([1]).buffer,
      response: {
        authenticatorData: new Uint8Array([2]).buffer,
        clientDataJSON: new Uint8Array([3]).buffer,
        signature: new Uint8Array([4]).buffer,
      },
    };
  },
}));
vi.mock("@/services/api/client", () => ({
  api_client: {
    get_expected_user_id: () => h.account,
    get: async () => ({ data: {} }),
    post: async () => ({
      data: {
        challenge: "AAAA",
        rpId: "example.com",
        allowCredentials: [],
        timeout: 1000,
        userVerification: "preferred",
        challenge_token: "token",
      },
    }),
    delete: async (
      url: string,
      { data }: { data: Record<string, unknown> },
    ) => {
      h.sent.push(data);
      if (h.has_key && !h.totp && !data.hardware_key_assertion) {
        return {
          error: "confirm with your security key",
          code: "VALIDATION_ERROR",
          server_code: "SECURITY_KEY_REQUIRED",
        };
      }

      if (h.key_rejected && data.hardware_key_assertion) {
        return {
          error: "invalid code",
          code: "UNAUTHORIZED",
          server_code: url.includes("lockdown")
            ? "INVALID_CREDENTIALS"
            : "INVALID_TWO_FACTOR_CODE",
        };
      }

      return { data: { success: true, enabled: false } };
    },
  },
}));

let host: HTMLDivElement;
let root: Root;

beforeEach(() => {
  Object.assign(h, {
    desktop: false,
    key_works: true,
    has_key: true,
    totp: false,
    account: "user-1",
    during_prompt: null,
    key_rejected: false,
    sent: [],
  });
  h.logout.mockClear();
  h.deleted.mockClear();
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  document.body.replaceChildren();
});

async function settle() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
}

async function type(selector: string, text: string) {
  const input = document.querySelector<HTMLInputElement>(selector)!;

  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, text);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function press(label: string) {
  const button = [...document.querySelectorAll("button")]
    .filter((candidate) => candidate.textContent?.trim() === label)
    .pop()!;

  await act(async () => button.click());
  await settle();
}

async function delete_account() {
  await act(async () =>
    root.render(
      <DeleteAccountModal is_open on_close={vi.fn()} on_deleted={h.deleted} />,
    ),
  );
  await settle();
  await type("#delete-password", "secret");
  if (h.totp) await type("#delete-totp", "123456");
  await type("#delete-confirmation", "DELETE");
  await press("settings.delete_account_button");
}

async function turn_off_lockdown() {
  await act(async () => root.render(<VanguardSection />));
  await settle();
  await act(async () =>
    document
      .querySelector<HTMLElement>('[aria-label="settings.lockdown_enable"]')!
      .click(),
  );
  await settle();
  await type('input[name="password"]', "secret");
  await press("settings.lockdown_disable");
}

const actions = { delete_account, turn_off_lockdown };
const names = Object.keys(actions) as (keyof typeof actions)[];

it.each(names)("%s confirms with the key when asked", async (name) => {
  await actions[name]();

  expect(h.sent).toHaveLength(2);
  expect(h.sent[0].hardware_key_assertion).toBeUndefined();
  expect(h.sent[1]).toMatchObject({
    password_hash: "proof",
    hardware_key_assertion: { challenge_token: "token" },
  });
  if (name === "delete_account") expect(h.deleted).toHaveBeenCalledOnce();
});

it.each(names)(
  "%s sends one request when no key is asked for",
  async (name) => {
    h.has_key = false;
    await actions[name]();

    expect(h.sent).toHaveLength(1);
  },
);

it.each(names)("%s stops when the key fails", async (name) => {
  h.key_works = false;
  await actions[name]();

  expect(h.sent).toHaveLength(1);
  expect(h.deleted).not.toHaveBeenCalled();
  expect(document.body.textContent).not.toContain("invalid_credentials");
  expect(document.body.textContent).not.toContain("invalid_2fa_code");
});

it.each(names)("%s points to the browser in the desktop app", async (name) => {
  h.desktop = true;
  await actions[name]();

  expect(h.sent).toHaveLength(1);
  expect(document.body.textContent).toContain("use a browser");
});

it.each(names)(
  "%s sends nothing more after the account changes",
  async (name) => {
    h.during_prompt = () => {
      h.account = "user-2";
    };
    await actions[name]();

    expect(h.sent).toHaveLength(1);
    expect(h.logout).not.toHaveBeenCalled();
    expect(h.deleted).not.toHaveBeenCalled();
  },
);

it.each(names)("%s explains a key the server rejects", async (name) => {
  h.key_rejected = true;
  await actions[name]();

  expect(h.sent).toHaveLength(2);
  expect(h.deleted).not.toHaveBeenCalled();
  expect(document.body.textContent).toContain("key failed");
  expect(document.body.textContent).not.toContain("invalid_2fa_code");
  expect(document.body.textContent).not.toContain("invalid_credentials");
});

it("turn_off_lockdown stays open while the key prompt is open", async () => {
  let finish = () => {};

  h.key_works = false;
  h.during_prompt = () =>
    new Promise<void>((resolve) => {
      finish = resolve;
    });
  await turn_off_lockdown();
  await act(async () => {
    document.querySelector<HTMLElement>('[aria-label="common.close"]')?.click();
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  await settle();
  finish();
  await settle();

  expect(h.sent).toHaveLength(1);
  expect(document.body.textContent).toContain("key failed");
});

it("delete_account sends the code without asking for the key", async () => {
  h.totp = true;
  await delete_account();

  expect(h.sent).toHaveLength(1);
  expect(h.sent[0].totp_code).toBe("123456");
});
