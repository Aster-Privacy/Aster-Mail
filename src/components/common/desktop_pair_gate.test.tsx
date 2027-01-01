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

const invoke_mock = vi.fn();
const login_mock = vi.fn();
const relogin_mock = vi.fn();
const consume_pending_mock = vi.fn();
const resume_mock = vi.fn();
const forget_mock = vi.fn();
const clear_session_mock = vi.fn();
const resolve_session_mock = vi.fn();
const update_device_id_mock = vi.fn();
const current_account_mock = vi.fn();
const locked_account_mock = vi.fn();
const settle_unlock_mock = vi.fn();
const storage_failure_mock = vi.fn();
const toast_mock = vi.fn();
const erase_pairing_mock = vi.fn();
const switch_account_mock = vi.fn();
const auth_state = {
  is_authenticated: false,
  is_loading: false,
  accounts: [] as {
    id: string;
    device_id?: string;
    kind?: string;
    user: { email: string };
  }[],
  current_account_id: "account_1" as string | null,
  switch_to_account: switch_account_mock,
};

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("framer-motion", async () => {
  const react = await import("react");

  return {
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      react.createElement(react.Fragment, null, children),
    motion: {
      div: ({
        children,
        className,
      }: {
        children: React.ReactNode;
        className?: string;
      }) => react.createElement("div", { className }, children),
    },
  };
});

vi.mock("@/components/auth/auth_styles", () => ({
  Logo: () => null,
}));

vi.mock("./full_page_loader", () => ({
  FullPageLoader: () => "boot_loader",
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => null,
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_auth_ready: vi.fn(),
}));

vi.mock("@tauri-apps/api/core", () => ({
  invoke: (...args: unknown[]) => invoke_mock(...args),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ ...auth_state, login: login_mock }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => toast_mock(...args),
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_failure: () => storage_failure_mock() ?? "none",
  get_current_account: async () => current_account_mock(),
  update_account_device_id: (...args: unknown[]) =>
    update_device_id_mock(...args),
}));

vi.mock("./desktop_code_sign_in", () => ({
  DesktopCodeSignIn: ({
    on_cancel,
    cancel_label,
    account_email,
  }: {
    on_cancel?: () => void;
    cancel_label?: string;
    account_email?: string;
  }) => (
    <>
      pair_screen
      <i data-testid="link_account">{account_email ?? "any"}</i>
      {on_cancel && <button onClick={on_cancel}>{cancel_label}</button>}
    </>
  ),
  resolve_device_login_session: (...args: unknown[]) =>
    resolve_session_mock(...args),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/mobile/app_lock", () => ({
  WebPinOverlay: ({
    account_id,
    on_sign_out,
  }: {
    account_id: string;
    on_sign_out: () => void;
  }) => (
    <button type="button" onClick={on_sign_out}>
      {`pin_overlay:${account_id}`}
    </button>
  ),
}));

vi.mock("@/services/app_lock_store", () => ({
  get_app_lock_config: () => ({ enabled: true, digits: 4 }),
}));

vi.mock("@/services/app_lock_wrap", () => ({
  settle_app_unlock: (...args: unknown[]) => settle_unlock_mock(...args),
}));

vi.mock("@/native/desktop_device_auth", () => ({
  is_tauri: () => true,
  locked_device_login_account_id: () => locked_account_mock(),
  init_desktop_device_auth: async () => undefined,
  consume_pending_device_login: () => consume_pending_mock(),
  relogin_with_retries: (...args: unknown[]) => relogin_mock(...args),
  resume_device_login_after_unlock: (...args: unknown[]) =>
    resume_mock(...args),
  forget_device_account: (...args: unknown[]) => forget_mock(...args),
  erase_device_pairing: (...args: unknown[]) => erase_pairing_mock(...args),
  resolve_current_account_device_id: async (
    account_device_id: string | null,
    last_paired: string | null,
  ) => account_device_id ?? last_paired,
  clear_device_session: (...args: unknown[]) => clear_session_mock(...args),
  clear_explicit_sign_out: () => undefined,
  take_explicit_sign_out: () => false,
}));

const { DesktopPairGate } = await import("./desktop_pair_gate");
const { clear_account_choice_request, request_account_choice } =
  await import("@/lib/account_choice_request");

function saved(id: string, device_id?: string, kind?: string) {
  return { id, device_id, kind, user: { email: `${id}@example.test` } };
}

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

const resumed_login = {
  login_response: { user_id: "account_1" },
  passphrase: "unlocked passphrase",
  device_id: "device_1",
};

const resolved_session = {
  user: { id: "account_1", username: "user", email: "user@example.test" },
  vault: {},
  passphrase: "unlocked passphrase",
  encrypted_vault: "vault",
  vault_nonce: "nonce",
  device_id: "device_1",
};

async function render_gate() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<DesktopPairGate>mail_app</DesktopPairGate>);
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

describe("desktop pair gate with a PIN locked device", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    auth_state.is_authenticated = false;
    auth_state.is_loading = false;
    auth_state.accounts = [];
    auth_state.current_account_id = "account_1";
    clear_account_choice_request();
    switch_account_mock.mockResolvedValue(undefined);
    invoke_mock.mockResolvedValue({ device_id: "device_1" });
    consume_pending_mock.mockReturnValue(null);
    relogin_mock.mockResolvedValue("locked");
    forget_mock.mockResolvedValue(undefined);
    clear_session_mock.mockResolvedValue(undefined);
    update_device_id_mock.mockResolvedValue(undefined);
    login_mock.mockResolvedValue(undefined);
    resolve_session_mock.mockResolvedValue(resolved_session);
    current_account_mock.mockReturnValue({
      id: "account_1",
      device_id: "device_1",
    });
    locked_account_mock.mockReturnValue("account_1");
  });

  afterEach(async () => {
    if (root) await act(async () => root!.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("signs in with the unlocked passphrase instead of asking to link again", async () => {
    resume_mock.mockResolvedValue(resumed_login);

    await render_gate();

    expect(resume_mock).toHaveBeenCalledWith(
      "account_1",
      undefined,
      expect.any(Function),
    );
    expect(resolve_session_mock).toHaveBeenCalledWith(
      resumed_login.login_response,
      "unlocked passphrase",
      "device_1",
    );
    expect(login_mock).toHaveBeenCalledTimes(1);
    expect(update_device_id_mock).toHaveBeenCalledWith("account_1", "device_1");
    expect(forget_mock).not.toHaveBeenCalled();
    expect(clear_session_mock).not.toHaveBeenCalled();
    expect(container!.textContent).not.toContain("pair_screen");
  });

  it("keeps the pairing when the unlock does not finish", async () => {
    resume_mock.mockResolvedValue(null);

    await render_gate();

    expect(login_mock).not.toHaveBeenCalled();
    expect(forget_mock).not.toHaveBeenCalled();
    expect(clear_session_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("pair_screen");
  });

  it("offers a retry when signing in fails after the unlock", async () => {
    resume_mock.mockResolvedValue(resumed_login);
    login_mock.mockRejectedValue(new Error("offline"));

    await render_gate();

    expect(forget_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("common.retry");
    expect(container!.textContent).not.toContain("pair_screen");
  });

  it("unlocks with the signed in account when the account list cannot be read", async () => {
    current_account_mock.mockReturnValue(null);
    resume_mock.mockResolvedValue(resumed_login);

    await render_gate();

    expect(resume_mock).toHaveBeenCalledWith(
      "account_1",
      undefined,
      expect.any(Function),
    );
    expect(login_mock).toHaveBeenCalledTimes(1);
    expect(container!.textContent).not.toContain("pair_screen");
  });

  it("shows the PIN prompt itself while the device waits for an unlock", async () => {
    current_account_mock.mockReturnValue(null);
    let finish: (value: unknown) => void = () => undefined;

    resume_mock.mockImplementation(
      (account_id: string, _source: unknown, on_needed: (id: string) => void) =>
        new Promise((resolve) => {
          on_needed(account_id);
          finish = resolve;
        }),
    );
    settle_unlock_mock.mockImplementation(() => finish(null));

    await render_gate();

    const overlay = container!.querySelector("button");

    expect(container!.textContent).toContain("pin_overlay:account_1");
    expect(container!.textContent).not.toContain("pair_screen");

    await act(async () => {
      overlay!.click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(settle_unlock_mock).toHaveBeenCalledWith("account_1", false);
    expect(login_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("pair_screen");
  });

  it.each(["rejected", "unavailable"])(
    "offers a saved account when linking is %s",
    async (outcome) => {
      auth_state.accounts = [
        saved("account_1", "device_1"),
        saved("shared", "device_shared", "shared"),
        saved("unlinked"),
        saved("account_2", "device_2"),
      ];
      relogin_mock.mockResolvedValue(outcome);
      await render_gate();

      const other = Array.from(container!.querySelectorAll("button")).find(
        (button) =>
          button.textContent === "auth.link_device_use_another_account",
      );

      expect(other).toBeDefined();
      expect(switch_account_mock).not.toHaveBeenCalled();
      await act(async () => other!.click());
      expect(switch_account_mock).toHaveBeenCalledWith("account_2");
      expect(erase_pairing_mock).not.toHaveBeenCalled();
      expect(login_mock).not.toHaveBeenCalled();
    },
  );

  it("still forgets a pairing the server rejects", async () => {
    relogin_mock.mockResolvedValue("rejected");

    await render_gate();

    expect(resume_mock).not.toHaveBeenCalled();
    expect(forget_mock).toHaveBeenCalledWith("device_1");
    expect(container!.textContent).toContain("pair_screen");
  });

  it("does not sign in to another account while saved accounts cannot be read", async () => {
    current_account_mock.mockReturnValue(null);
    storage_failure_mock.mockReturnValue("unavailable");
    relogin_mock.mockResolvedValue("signed_in");
    consume_pending_mock
      .mockReturnValueOnce(null)
      .mockReturnValue(resumed_login);

    await render_gate();

    expect(login_mock).not.toHaveBeenCalled();
    expect(forget_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain(
      "errors.saved_accounts_unavailable",
    );
    expect(container!.textContent).toContain("common.retry");
    expect(container!.textContent).not.toContain("pair_screen");
  });

  it("lets you sign in from the saved accounts screen", async () => {
    current_account_mock.mockReturnValue(null);
    storage_failure_mock.mockReturnValue("unavailable");
    relogin_mock.mockResolvedValue("rejected");

    await render_gate();

    const sign_in = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "auth.sign_in",
    );

    await act(async () => {
      sign_in!.click();
    });

    expect(forget_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("pair_screen");
  });

  it("says the session expired when a saved account is rejected", async () => {
    relogin_mock.mockResolvedValue("rejected");

    await render_gate();

    expect(toast_mock).toHaveBeenCalledWith(
      "common.session_expired_sign_in",
      "info",
      expect.any(Number),
      expect.objectContaining({ label: "common.get_help" }),
    );
  });

  it("keeps the pairing of a switched account that is already signed in", async () => {
    auth_state.is_authenticated = true;
    relogin_mock.mockResolvedValue("rejected");

    await render_gate();

    expect(forget_mock).not.toHaveBeenCalled();
    expect(toast_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("mail_app");
  });

  it("keeps the pairing when the account finishes signing in after the device check", async () => {
    auth_state.is_loading = true;
    consume_pending_mock.mockReturnValue(resumed_login);
    resolve_session_mock.mockRejectedValue(new Error("vault unreadable"));

    await render_gate();

    expect(forget_mock).not.toHaveBeenCalled();

    auth_state.is_loading = false;
    auth_state.is_authenticated = true;
    await act(async () => {
      root!.render(<DesktopPairGate>mail_app</DesktopPairGate>);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(forget_mock).not.toHaveBeenCalled();
    expect(toast_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("mail_app");
  });

  it("forgets the pairing when the account does not sign in after the device check", async () => {
    auth_state.is_loading = true;
    relogin_mock.mockResolvedValue("rejected");

    await render_gate();

    expect(forget_mock).not.toHaveBeenCalled();

    auth_state.is_loading = false;
    await act(async () => {
      root!.render(<DesktopPairGate>mail_app</DesktopPairGate>);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(forget_mock).toHaveBeenCalledWith("device_1");
    expect(toast_mock).toHaveBeenCalledWith(
      "common.session_expired_sign_in",
      "info",
      expect.any(Number),
      expect.objectContaining({ label: "common.get_help" }),
    );
    expect(container!.textContent).toContain("pair_screen");
  });

  it("keeps a saved account when the keyring is locked at launch", async () => {
    invoke_mock.mockRejectedValue(
      new Error("keychain_unavailable: the system keychain could not be read"),
    );

    await render_gate();

    expect(relogin_mock).not.toHaveBeenCalled();
    expect(forget_mock).not.toHaveBeenCalled();
    expect(clear_session_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain(
      "auth.link_keys_locked_description",
    );
    expect(container!.textContent).toContain("common.retry");
    expect(container!.textContent).not.toContain("pair_screen");
  });

  it("links again from the locked keyring screen only when you ask", async () => {
    invoke_mock.mockRejectedValue(
      new Error("keychain_unavailable: the device key is missing"),
    );
    erase_pairing_mock.mockResolvedValue(undefined);

    await render_gate();

    expect(erase_pairing_mock).not.toHaveBeenCalled();

    const link_again = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "auth.link_device_again",
    );

    await act(async () => {
      link_again!.click();
    });

    expect(erase_pairing_mock).toHaveBeenCalledTimes(1);
    expect(container!.textContent).toContain("pair_screen");
  });

  it("asks to link when the device keys fail for another reason", async () => {
    invoke_mock.mockRejectedValue(new Error("identity unreadable"));

    await render_gate();

    expect(forget_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("pair_screen");
  });
});

describe("desktop pair gate while the device check is still running", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    auth_state.is_authenticated = false;
    auth_state.is_loading = false;
    invoke_mock.mockResolvedValue({ device_id: "device_1" });
    consume_pending_mock.mockReturnValue(null);
    relogin_mock.mockReturnValue(new Promise(() => {}));
    current_account_mock.mockReturnValue({
      id: "account_1",
      device_id: "device_1",
    });
  });

  afterEach(async () => {
    if (root) await act(async () => root!.unmount());
    container?.remove();
    root = null;
    container = null;
  });

  it("shows the signed in app without waiting for the device check", async () => {
    auth_state.is_authenticated = true;

    await render_gate();

    expect(relogin_mock).toHaveBeenCalled();
    expect(container!.textContent).toBe("mail_app");
  });

  it("shows the loading screen instead of a blank window", async () => {
    await render_gate();

    expect(relogin_mock).toHaveBeenCalled();
    expect(container!.textContent).toBe("boot_loader");
  });

  it("shows the loading screen while the session is still restoring", async () => {
    auth_state.is_loading = true;

    await render_gate();

    expect(container!.textContent).toBe("boot_loader");
  });
});

describe("desktop pair gate after signing out of an account", () => {
  const options = () =>
    Array.from(
      container!.querySelectorAll<HTMLButtonElement>(
        '[data-testid="account_chooser_option"]',
      ),
    );
  const link_account = () =>
    container!.querySelector('[data-testid="link_account"]')?.textContent;
  const click = (button: Element | null | undefined) =>
    act(async () => {
      (button as HTMLButtonElement).click();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

  beforeEach(() => {
    vi.clearAllMocks();
    auth_state.is_authenticated = false;
    auth_state.is_loading = false;
    auth_state.current_account_id = "account_1";
    auth_state.accounts = [saved("account_1", "device_1")];
    storage_failure_mock.mockReturnValue("none");
    switch_account_mock.mockResolvedValue(undefined);
    invoke_mock.mockResolvedValue({ device_id: "device_1" });
    consume_pending_mock.mockReturnValue(null);
    relogin_mock.mockResolvedValue("rejected");
    forget_mock.mockResolvedValue(undefined);
    resolve_session_mock.mockResolvedValue(resolved_session);
    login_mock.mockResolvedValue(undefined);
    update_device_id_mock.mockResolvedValue(undefined);
    current_account_mock.mockReturnValue({
      id: "account_1",
      device_id: "device_1",
    });
    request_account_choice();
  });

  afterEach(async () => {
    if (root) await act(async () => root!.unmount());
    container?.remove();
    root = null;
    container = null;
    clear_account_choice_request();
  });

  it("shows the remaining account instead of the link screen", async () => {
    await render_gate();

    expect(container!.textContent).not.toContain("pair_screen");
    expect(options()).toHaveLength(1);
    expect(options()[0].textContent).toContain("account_1@example.test");
    expect(login_mock).not.toHaveBeenCalled();
  });

  it("signs in to the remaining account when its device login works", async () => {
    relogin_mock.mockResolvedValue("signed_in");
    consume_pending_mock
      .mockReturnValueOnce(null)
      .mockReturnValue(resumed_login);

    await render_gate();

    expect(login_mock).toHaveBeenCalledTimes(1);
    expect(options()).toHaveLength(0);
    expect(container!.textContent).not.toContain("pair_screen");
  });

  it("shows the picker when the remaining account has no device link", async () => {
    auth_state.accounts = [saved("account_1")];
    current_account_mock.mockReturnValue({ id: "account_1" });
    invoke_mock.mockResolvedValue({ device_id: null });

    await render_gate();

    expect(relogin_mock).not.toHaveBeenCalled();
    expect(options()).toHaveLength(1);
  });

  it("shows the picker when the unlock of the remaining account is declined", async () => {
    relogin_mock.mockResolvedValue("locked");
    resume_mock.mockResolvedValue(null);

    await render_gate();

    expect(options()).toHaveLength(1);
    expect(forget_mock).not.toHaveBeenCalled();
  });

  it("names the refused account on the link screen and goes back to the picker", async () => {
    auth_state.accounts = [
      saved("account_1", "device_1"),
      saved("account_2", "device_2"),
    ];

    await render_gate();
    await click(options()[0]);

    expect(switch_account_mock).not.toHaveBeenCalled();
    expect(link_account()).toBe("account_1@example.test");

    await click(container!.querySelector("button"));

    expect(options()).toHaveLength(2);
  });

  it("switches to another linked account and links an unlinked one", async () => {
    auth_state.accounts = [
      saved("account_1", "device_1"),
      saved("account_2", "device_2"),
      saved("account_3"),
      saved("shared", "device_shared", "shared"),
    ];

    await render_gate();
    expect(options()).toHaveLength(3);

    await click(options()[2]);
    expect(link_account()).toBe("account_3@example.test");
    expect(switch_account_mock).not.toHaveBeenCalled();

    await click(container!.querySelector("button"));
    await click(options()[1]);
    expect(switch_account_mock).toHaveBeenCalledWith("account_2");
  });

  it("names no account when linking one that is not saved here", async () => {
    await render_gate();
    await click(
      container!.querySelector('[data-testid="account_chooser_add"]'),
    );

    expect(link_account()).toBe("any");
  });

  it("goes to the link screen when no account is left", async () => {
    auth_state.accounts = [];
    auth_state.current_account_id = null;
    current_account_mock.mockReturnValue(null);
    invoke_mock.mockResolvedValue({ device_id: null });

    await render_gate();

    expect(options()).toHaveLength(0);
    expect(link_account()).toBe("any");
  });

  it("names the saved account whose session expired", async () => {
    clear_account_choice_request();

    await render_gate();

    expect(options()).toHaveLength(0);
    expect(link_account()).toBe("account_1@example.test");
  });
});
