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
const request_device_code_mock = vi.fn();
const poll_device_code_status_mock = vi.fn();
const complete_device_pairing_mock = vi.fn();
const show_toast_mock = vi.fn();
const open_external_mock = vi.fn();
const prepare_pairing_mock = vi.fn();
const adopt_pairing_mock = vi.fn();
import { clear_link_codes, link_secret_for } from "@/native/device_link_codes";

vi.mock("@/native/desktop_guard_keys", () => ({
  prepare_pairing_action_pk: (...args: unknown[]) =>
    prepare_pairing_mock(...args),
  adopt_pairing_guard_device: (...args: unknown[]) =>
    adopt_pairing_mock(...args),
}));

vi.mock("@/utils/open_link", () => ({
  open_external: (url: string) => open_external_mock(url),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, values?: { email?: string }) =>
      values?.email ? `${key}:${values.email}` : key,
    language: "en",
  }),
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
        "data-testid": test_id,
      }: {
        children: React.ReactNode;
        className?: string;
        "data-testid"?: string;
      }) =>
        react.createElement(
          "div",
          { className, "data-testid": test_id },
          children,
        ),
    },
  };
});

vi.mock("@tauri-apps/api/core", () => ({
  invoke: (...args: unknown[]) => invoke_mock(...args),
}));

vi.mock("@/native/desktop_device_auth", () => ({
  LINK_PROOF_MISMATCH: "device_link_proof_mismatch",
  request_device_code: (...args: unknown[]) =>
    request_device_code_mock(...args),
  poll_device_code_status: (...args: unknown[]) =>
    poll_device_code_status_mock(...args),
  complete_device_pairing: (...args: unknown[]) =>
    complete_device_pairing_mock(...args),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast_mock(...args),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  decrypt_vault: vi.fn(),
}));

vi.mock("@/services/api/auth", () => ({
  get_user_info: vi.fn(),
}));

const { DesktopCodeSignIn } = await import("./desktop_code_sign_in");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render_sign_in(on_cancel?: () => void, account_email?: string) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <DesktopCodeSignIn
        account_email={account_email}
        on_cancel={on_cancel}
        on_signed_in={async () => {}}
      />,
    );
  });
  await advance(100);
}

async function unmount_sign_in() {
  if (root) await act(async () => root!.unmount());
  container?.remove();
  root = null;
  container = null;
}

function seed_codes(
  entries: { code: string; device_key: string; expires_in_ms: number }[],
) {
  localStorage.setItem(
    "aster_device_link_codes",
    JSON.stringify(
      entries.map((entry) => ({
        code: entry.code,
        device_key: entry.device_key,
        expires_at: Date.now() + entry.expires_in_ms,
      })),
    ),
  );
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

function find(test_id: string): HTMLElement | null {
  return container!.querySelector(`[data-testid="${test_id}"]`);
}

function press(label: string): Promise<void> {
  const target = Array.from(container!.querySelectorAll("button")).find(
    (button) => button.textContent === label,
  );

  return act(async () => target!.click());
}

function encode(length: number, value: number): string {
  return btoa(String.fromCharCode(...new Uint8Array(length).fill(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function use_real_device_keys(): void {
  invoke_mock.mockResolvedValue({
    ed25519_pk: encode(32, 1),
    mlkem_pk: encode(1184, 2),
    x25519_pk: encode(32, 3),
    machine_name: "desk",
    device_id: null,
  });
}

async function skip_proof(): Promise<void> {
  await act(async () => find("link_proof_skip")!.click());
  await act(async () => find("link_proof_skip_confirm")!.click());
  await advance(100);
}

async function type_proof(value: string): Promise<void> {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  await act(async () => {
    setter?.call(find("link_proof_input"), value);
    find("link_proof_input")!.dispatchEvent(
      new Event("input", { bubbles: true }),
    );
  });
}

const MISMATCH = {
  login_response: null,
  passphrase: null,
  device_id: "dev-1",
  error: "device_link_proof_mismatch",
};
const PAIRED = {
  login_response: { user_id: "u-1" },
  passphrase: "pass",
  device_id: "dev-1",
  error: null,
};

describe("desktop code sign-in", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    clear_link_codes();
    localStorage.clear();
    invoke_mock.mockReset();
    request_device_code_mock.mockReset();
    poll_device_code_status_mock.mockReset();
    complete_device_pairing_mock.mockReset();
    show_toast_mock.mockReset();
    prepare_pairing_mock.mockReset();
    adopt_pairing_mock.mockReset();
    prepare_pairing_mock.mockResolvedValue(null);
    adopt_pairing_mock.mockResolvedValue(true);
    invoke_mock.mockResolvedValue({
      ed25519_pk: "pk",
      mlkem_pk: "mpk",
      x25519_pk: "xpk",
      machine_name: "desk",
      device_id: null,
    });
    request_device_code_mock.mockResolvedValue({
      code: "ABCD-EFGH",
      expires_in: 600,
    });
    poll_device_code_status_mock.mockResolvedValue({ status: "pending" });
  });

  afterEach(async () => {
    if (root) await act(async () => root!.unmount());
    container?.remove();
    root = null;
    container = null;
    vi.useRealTimers();
  });

  it.each([false, true])(
    "stops polling a denied sign-in after activation wait %s",
    async (held) => {
      if (held) {
        poll_device_code_status_mock.mockResolvedValueOnce({
          status: "activation_pending",
        });
      }
      poll_device_code_status_mock.mockResolvedValue({ status: "denied" });
      await render_sign_in();
      await advance(3_000);
      await advance(60_000);

      expect(container!.textContent).toContain("guard.sign_in_denied");
      expect(container!.textContent).toContain("auth.device_code_get_new");
      expect(poll_device_code_status_mock).toHaveBeenCalledTimes(held ? 2 : 1);
      expect(complete_device_pairing_mock).not.toHaveBeenCalled();
      expect(localStorage.getItem("aster_device_link_codes")).toBeNull();
    },
  );

  it("ignores approval that arrives after switching back to an account", async () => {
    const cancel = vi.fn();
    let approve = () => {};

    poll_device_code_status_mock.mockImplementation(
      () =>
        new Promise((resolve) => {
          approve = () =>
            resolve({
              status: "confirmed",
              device_id: "dev-1",
              sealed_envelope: "env",
            });
        }),
    );
    await render_sign_in(cancel);
    await advance(3_000);
    const back = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "auth.link_device_cancel",
    );

    await act(async () => {
      back!.click();
      approve();
    });
    await advance(10_000);
    expect(cancel).toHaveBeenCalledOnce();
    expect(complete_device_pairing_mock).not.toHaveBeenCalled();
    expect(localStorage.getItem("aster_device_link_codes")).toBeNull();
  });

  it("keeps the code on screen for its whole lifetime", async () => {
    await render_sign_in();
    await advance(590_000);

    expect(container!.textContent).toContain("auth.device_code_title");
    expect(container!.textContent).not.toContain("auth.device_code_expired");
    expect(poll_device_code_status_mock.mock.calls.length).toBeGreaterThan(60);
  });

  it.each([
    ["user@example.test", "auth.device_code_for_account:user@example.test"],
    [undefined, "auth.device_code_any_account"],
  ])("says which account the code signs in for %s", async (email, text) => {
    await render_sign_in(undefined, email);

    expect(
      container!.querySelector('[data-testid="device_code_account"]')
        ?.textContent,
    ).toBe(text);
  });

  it("never offers to create an account", async () => {
    await render_sign_in();

    expect(container!.textContent).toContain("auth.device_code_title");
    expect(container!.textContent).not.toContain("auth.create_account");
  });

  it("shows the verification code of its own keys and sends it with the browser link", async () => {
    use_real_device_keys();
    open_external_mock.mockClear();

    await render_sign_in();

    expect(
      container!.querySelector('[data-testid="device_fingerprint"]')
        ?.textContent,
    ).toContain("9B16 AF79 0A6A E2F2 55D3");
    expect(container!.textContent).not.toContain(
      "auth.device_code_verify_toggle",
    );

    const open = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "auth.device_code_open_browser",
    );

    await act(async () => {
      open!.click();
    });

    const link_secret = link_secret_for("ABCD-EFGH")!;

    expect(localStorage.getItem("aster_device_link_codes")).not.toContain(
      link_secret,
    );
    expect(link_secret).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(open_external_mock).toHaveBeenCalledWith(
      `https://app.astermail.org/link-device#v=9B16AF790A6AE2F255D3&s=${link_secret}`,
    );
    expect(JSON.stringify(request_device_code_mock.mock.calls)).not.toContain(
      link_secret,
    );

    const copy_fingerprint = container!.querySelector(
      '[data-testid="device_fingerprint_copy"]',
    ) as HTMLButtonElement;

    expect(copy_fingerprint.getAttribute("aria-label")).toBe(
      "auth.device_fingerprint_copy",
    );

    await act(async () => {
      copy_fingerprint.click();
    });
    await advance(100);

    expect(invoke_mock).toHaveBeenCalledWith(
      "plugin:clipboard-manager|write_text",
      { text: "9B16 AF79 0A6A E2F2 55D3" },
    );
    expect(show_toast_mock).toHaveBeenCalledWith(
      "common.copied_to_clipboard",
      "success",
    );
  });

  it("keeps polling after a failed status request", async () => {
    poll_device_code_status_mock
      .mockRejectedValueOnce(new Error("device_code_status_unavailable"))
      .mockRejectedValueOnce(new Error("device_code_status_unavailable"));

    await render_sign_in();
    await advance(20_000);

    expect(container!.textContent).toContain("auth.device_code_title");
    expect(poll_device_code_status_mock.mock.calls.length).toBeGreaterThan(2);
  });

  it("expires when the code runs out and stops polling", async () => {
    await render_sign_in();
    await advance(601_000);

    expect(container!.textContent).toContain("auth.device_code_expired");

    const calls_at_expiry = poll_device_code_status_mock.mock.calls.length;

    await advance(60_000);

    expect(poll_device_code_status_mock.mock.calls.length).toBe(
      calls_at_expiry,
    );
  });

  it("expires when the server reports the code as expired", async () => {
    poll_device_code_status_mock.mockResolvedValue({ status: "expired" });

    await render_sign_in();
    await advance(4_000);

    expect(container!.textContent).toContain("auth.device_code_expired");
  });

  it("requests a fresh code after expiry", async () => {
    poll_device_code_status_mock.mockResolvedValueOnce({ status: "expired" });

    await render_sign_in();
    await advance(4_000);

    const get_new = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "auth.device_code_get_new",
    );

    await act(async () => {
      get_new!.click();
    });
    await advance(100);

    expect(request_device_code_mock).toHaveBeenCalledTimes(2);
    expect(container!.textContent).toContain("auth.device_code_title");
  });

  it("copies the code with a toast and leaves the button label alone", async () => {
    await render_sign_in();

    const copy = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "auth.device_code_copy",
    );

    await act(async () => {
      copy!.click();
    });
    await advance(100);

    expect(invoke_mock).toHaveBeenCalledWith(
      "plugin:clipboard-manager|write_text",
      { text: "ABCDEFGH" },
    );
    expect(show_toast_mock).toHaveBeenCalledWith(
      "common.copied_to_clipboard",
      "success",
    );
    expect(copy!.textContent).toBe("auth.device_code_copy");
  });

  it("shows the same code again after the window reloads", async () => {
    await render_sign_in();
    await advance(30_000);
    await unmount_sign_in();

    request_device_code_mock.mockResolvedValue({
      code: "WXYZ-2345",
      expires_in: 600,
    });
    await render_sign_in();
    await advance(4_000);

    expect(request_device_code_mock).toHaveBeenCalledTimes(1);
    expect(container!.textContent).toContain("ABCDEFGH");
    expect(poll_device_code_status_mock).toHaveBeenLastCalledWith("ABCD-EFGH");
  });

  it("links when an older code that is still valid gets confirmed", async () => {
    seed_codes([
      { code: "OLDC-ODE1", device_key: "pk", expires_in_ms: 60_000 },
    ]);
    complete_device_pairing_mock.mockResolvedValue({
      error: "stop_here",
      login_response: null,
      passphrase: null,
      device_id: "dev-1",
    });
    poll_device_code_status_mock.mockImplementation(async (code: string) =>
      code === "OLDC-ODE1"
        ? { status: "confirmed", device_id: "dev-1", sealed_envelope: "env" }
        : { status: "pending" },
    );

    await render_sign_in();
    await advance(4_000);

    expect(request_device_code_mock).toHaveBeenCalledTimes(1);
    expect(poll_device_code_status_mock).toHaveBeenCalledWith("OLDC-ODE1");
    expect(complete_device_pairing_mock).not.toHaveBeenCalled();
    await skip_proof();
    expect(complete_device_pairing_mock).toHaveBeenCalledWith("dev-1", "env", {
      kind: "skipped",
    });
    expect(localStorage.getItem("aster_device_link_codes")).toBeNull();
  });

  it("ignores codes that belong to other device keys", async () => {
    seed_codes([
      { code: "OTHE-RKEY", device_key: "other", expires_in_ms: 500_000 },
    ]);

    await render_sign_in();
    await advance(4_000);

    expect(request_device_code_mock).toHaveBeenCalledTimes(1);
    expect(poll_device_code_status_mock).not.toHaveBeenCalledWith("OTHE-RKEY");
  });

  it("reports a keychain failure without asking the server for a code", async () => {
    invoke_mock.mockRejectedValue(
      "keychain_unavailable: the keychain could not be read",
    );

    await render_sign_in();

    expect(request_device_code_mock).not.toHaveBeenCalled();
    expect(container!.textContent).toContain("auth.link_keys_locked_title");
    expect(container!.textContent).toContain("common.try_again");
  });

  it("reports a rejected code request separately from key failures", async () => {
    request_device_code_mock.mockRejectedValue(
      Object.assign(new Error("code_generation_failed"), {
        code: "code_generation_failed",
        status: 400,
      }),
    );

    await render_sign_in();

    expect(container!.textContent).toContain("auth.link_code_failed_title");
    expect(container!.textContent).not.toContain("auth.link_keys");
  });

  it("asks the keys again when the user retries", async () => {
    invoke_mock.mockRejectedValueOnce("keychain_store_failed: unavailable");

    await render_sign_in();
    expect(container!.textContent).toContain("auth.link_keys_no_keyring_title");

    const retry = Array.from(container!.querySelectorAll("button")).find(
      (button) => button.textContent === "common.try_again",
    );

    await act(async () => retry!.click());
    await advance(100);

    expect(invoke_mock).toHaveBeenCalledTimes(2);
    expect(container!.textContent).toContain("auth.device_code_title");
  });

  it("drops a code that the server reports as expired", async () => {
    seed_codes([
      { code: "GONE-CODE", device_key: "pk", expires_in_ms: 60_000 },
    ]);
    poll_device_code_status_mock.mockImplementation(async (code: string) =>
      code === "GONE-CODE" ? { status: "expired" } : { status: "pending" },
    );

    await render_sign_in();
    await advance(10_000);

    expect(container!.textContent).toContain("auth.device_code_title");
    expect(
      poll_device_code_status_mock.mock.calls.filter(
        ([code]) => code === "GONE-CODE",
      ),
    ).toHaveLength(1);
    expect(localStorage.getItem("aster_device_link_codes")).not.toContain(
      "GONE-CODE",
    );
  });

  it("shows a verification code that covers the action key it sent", async () => {
    use_real_device_keys();
    prepare_pairing_mock.mockResolvedValue(encode(33, 4));

    await render_sign_in();

    expect(
      container!.querySelector('[data-testid="device_fingerprint"]')
        ?.textContent,
    ).toContain("66ED 3B45 08A0 8B87 6C46");
    expect(localStorage.getItem("aster_device_link_codes")).toContain(
      encode(33, 4),
    );
  });

  it("sends the action key with a new code request", async () => {
    prepare_pairing_mock.mockResolvedValue("action-pk");

    await render_sign_in();

    expect(request_device_code_mock).toHaveBeenCalledWith(
      expect.objectContaining({ ed25519_pk: "pk", action_pk: "action-pk" }),
    );
  });

  it("requests a code without an action key when none is ready", async () => {
    await render_sign_in();

    expect(request_device_code_mock.mock.calls[0][0]).not.toHaveProperty(
      "action_pk",
    );
  });

  it("waits for an approved device to turn on, then signs in", async () => {
    let calls = 0;

    poll_device_code_status_mock.mockImplementation(async () => {
      calls += 1;
      if (calls === 1) {
        return {
          status: "activation_pending",
          activates_at: "2026-11-16T10:00:00Z",
        };
      }
      if (calls === 2) return { status: "activation_pending" };

      return { status: "confirmed", device_id: "dev-1", sealed_envelope: "env" };
    });
    complete_device_pairing_mock.mockResolvedValue({
      login_response: { user_id: "u-1" },
      passphrase: "pass",
      device_id: "dev-1",
      error: null,
    });

    await render_sign_in();
    await advance(3_000);

    expect(calls).toBe(1);
    expect(
      container!.querySelector('[data-testid="device_activation_pending"]'),
    ).not.toBeNull();
    expect(container!.textContent).toContain("guard.mail_app_activates_at");

    await advance(30_000);
    expect(calls).toBe(2);
    expect(complete_device_pairing_mock).not.toHaveBeenCalled();
    expect(container!.textContent).not.toContain("auth.device_code_expired");

    await advance(600_000);
    expect(calls).toBe(3);
    expect(complete_device_pairing_mock).toHaveBeenCalledWith("dev-1", "env", {
      kind: "secret",
      link_code: "ABCD-EFGH",
      secret: expect.stringMatching(/^[A-Za-z0-9_-]{43}$/),
    });
    expect(adopt_pairing_mock).toHaveBeenCalledWith("pk", "u-1", "dev-1");
  });

  describe("confirmation code", () => {
    beforeEach(() => {
      poll_device_code_status_mock.mockResolvedValue({
        status: "confirmed",
        device_id: "dev-1",
        sealed_envelope: "env",
      });
      complete_device_pairing_mock.mockImplementation(
        async (_device: string, _envelope: string, verification) =>
          verification.kind === "code" &&
          verification.code === "ABCDEFGHJKLMNPQR"
            ? PAIRED
            : MISMATCH,
      );
    });

    it("signs in without asking when the link secret matches", async () => {
      complete_device_pairing_mock.mockResolvedValue(PAIRED);
      await render_sign_in();
      await advance(3_000);

      expect(complete_device_pairing_mock).toHaveBeenCalledOnce();
      expect(complete_device_pairing_mock.mock.calls[0][2].kind).toBe("secret");
      expect(find("link_proof_input")).toBeNull();
      expect(adopt_pairing_mock).toHaveBeenCalledWith("pk", "u-1", "dev-1");
    });

    it("asks for the code when the link secret does not match, then signs in", async () => {
      await render_sign_in();
      await advance(3_000);

      expect(find("link_proof_input")).not.toBeNull();
      expect(find("link_proof_mismatch")).toBeNull();
      expect(adopt_pairing_mock).not.toHaveBeenCalled();

      await type_proof("abcdefghjklmnpqr");
      await press("common.continue");
      await advance(100);

      expect(complete_device_pairing_mock).toHaveBeenLastCalledWith(
        "dev-1",
        "env",
        { kind: "code", link_code: "ABCD-EFGH", code: "ABCDEFGHJKLMNPQR" },
      );
      expect(adopt_pairing_mock).toHaveBeenCalledWith("pk", "u-1", "dev-1");
    });

    it("refuses a wrong code, offers no way around it and allows another try", async () => {
      await render_sign_in();
      await advance(3_000);
      await type_proof("WWWW-WWWW-WWWW-WWWW");
      await press("common.continue");
      await advance(100);

      expect(find("link_proof_mismatch")).not.toBeNull();
      expect(find("link_proof_skip")).toBeNull();
      expect(adopt_pairing_mock).not.toHaveBeenCalled();
      expect(
        complete_device_pairing_mock.mock.calls.some(
          (call) => call[2].kind === "skipped",
        ),
      ).toBe(false);

      await type_proof("ABCD-EFGH-JKLM-NPQR");
      await press("common.continue");
      await advance(100);

      expect(adopt_pairing_mock).toHaveBeenCalledWith("pk", "u-1", "dev-1");
    });

    it("starts over with a new code and a new link secret", async () => {
      await render_sign_in();
      const first = link_secret_for("ABCD-EFGH");

      await advance(3_000);
      poll_device_code_status_mock.mockResolvedValue({ status: "pending" });
      request_device_code_mock.mockResolvedValue({
        code: "WXYZ-2345",
        expires_in: 600,
      });
      await press("auth.device_code_get_new");
      await advance(3_000);

      const second = localStorage.getItem("aster_device_link_codes");

      expect(container!.textContent).toContain("auth.device_code_title");
      expect(second).toContain("WXYZ-2345");
      expect(second).not.toContain("ABCD-EFGH");
      expect(first).toMatch(/^[A-Za-z0-9_-]{43}$/);
      expect(link_secret_for("ABCD-EFGH")).toBeNull();
      expect(link_secret_for("WXYZ-2345")).toMatch(/^[A-Za-z0-9_-]{43}$/);
      expect(link_secret_for("WXYZ-2345")).not.toBe(first);
      expect(complete_device_pairing_mock).toHaveBeenCalledOnce();
    });

    it.each([false, true])("asks for a new code instead of skipping after its own link was opened, reloaded %s", async (is_reloaded) => {
      use_real_device_keys();
      await render_sign_in();
      await press("auth.device_code_open_browser");
      await unmount_sign_in();
      if (is_reloaded) {
        const stored = localStorage.getItem("aster_device_link_codes")!;

        clear_link_codes();
        localStorage.setItem("aster_device_link_codes", stored);
      }
      await render_sign_in();
      await advance(3_000);

      expect(find("link_proof_input")).not.toBeNull();
      expect(find("link_proof_skip")).toBeNull();
      expect(find("link_proof_opened_hint")).not.toBeNull();

      poll_device_code_status_mock.mockResolvedValue({ status: "pending" });
      request_device_code_mock.mockResolvedValue({
        code: "WXYZ-2345",
        expires_in: 600,
      });
      await press("auth.device_code_get_new");
      await advance(3_000);
      poll_device_code_status_mock.mockResolvedValue({
        status: "confirmed",
        device_id: "dev-1",
        sealed_envelope: "env",
      });
      await advance(3_000);
      complete_device_pairing_mock.mockResolvedValue(PAIRED);
      await skip_proof();

      expect(complete_device_pairing_mock).toHaveBeenLastCalledWith(
        "dev-1",
        "env",
        { kind: "skipped" },
      );
      expect(adopt_pairing_mock).toHaveBeenCalledWith(expect.any(String), "u-1", "dev-1");
    });

    it.each([false, true])("keeps refusing to skip after a wrong code, reloaded %s", async (is_reloaded) => {
      await render_sign_in();
      await advance(3_000);
      await type_proof("WWWW-WWWW-WWWW-WWWW");
      await press("common.continue");
      await advance(100);
      await unmount_sign_in();
      if (is_reloaded) {
        const stored = localStorage.getItem("aster_device_link_codes")!;

        clear_link_codes();
        localStorage.setItem("aster_device_link_codes", stored);
      }
      await render_sign_in();
      await advance(3_000);

      expect(find("link_proof_input")).not.toBeNull();
      expect(find("link_proof_skip")).toBeNull();

      poll_device_code_status_mock.mockResolvedValue({ status: "pending" });
      request_device_code_mock.mockResolvedValue({
        code: "WXYZ-2345",
        expires_in: 600,
      });
      await press("auth.device_code_get_new");
      await advance(3_000);
      poll_device_code_status_mock.mockResolvedValue({
        status: "confirmed",
        device_id: "dev-1",
        sealed_envelope: "env",
      });
      await advance(3_000);

      expect(find("link_proof_skip")).not.toBeNull();
    });

    it("does not submit a partial code", async () => {
      await render_sign_in();
      await advance(3_000);
      await type_proof("ABCD-EFGH");
      await press("common.continue");
      await advance(100);

      expect(complete_device_pairing_mock).toHaveBeenCalledOnce();
    });

    it("links without a code only after an explicit second choice", async () => {
      await render_sign_in();
      await advance(3_000);
      complete_device_pairing_mock.mockResolvedValue(PAIRED);

      await press("auth.link_proof_none");

      expect(find("link_proof_skip_warning")?.textContent).toBe(
        "auth.link_proof_skip_description",
      );
      expect(complete_device_pairing_mock).toHaveBeenCalledOnce();

      await press("common.go_back");

      expect(find("link_proof_input")).not.toBeNull();

      await skip_proof();

      expect(complete_device_pairing_mock).toHaveBeenLastCalledWith(
        "dev-1",
        "env",
        { kind: "skipped" },
      );
      expect(adopt_pairing_mock).toHaveBeenCalledWith("pk", "u-1", "dev-1");
    });
  });
});
