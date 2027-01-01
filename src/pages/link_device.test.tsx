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

import { fingerprint_of_encoded_device_keys } from "@/lib/crypto/device_fingerprint";

const h = vi.hoisted(() => ({
  verify: vi.fn(),
  confirm: vi.fn(),
  revoke: vi.fn(),
  seal: vi.fn(),
  guard: vi.fn(),
  order: [] as string[],
  proof: { type: "password", password_hash: "ph", totp_code: null } as {
    type: "password";
    password_hash: string;
    totp_code: null;
  } | null,
  request_proof: vi.fn(),
  accounts: [] as { id: string; kind?: string; user: { email: string } }[],
  navigate: vi.fn(),
  switch_to_account: vi.fn(),
  session: { is_authenticated: true, is_loading: false, has_keys: true },
  raw: "passphrase" as string | null,
  session_needed: false,
  session_prompts: 0,
  session_bytes: [] as Uint8Array[],
}));

function encode(length: number, value: number): string {
  return btoa(String.fromCharCode(...new Uint8Array(length).fill(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

vi.mock("react-router-dom", () => ({ useNavigate: () => h.navigate }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    ...h.session,
    accounts: h.accounts,
    current_account_id: "a1",
    switch_to_account: h.switch_to_account,
    set_is_adding_account: vi.fn(),
    max_account_limit: 3,
    user: { id: "u1", email: "ada@astermail.org", display_name: "Ada" },
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ plan_code: "free", max_accounts: 1 }),
}));

vi.mock("@/lib/primary_identity", () => ({
  use_primary_identity: (email: string) => ({ email }),
}));

vi.mock("@/services/api/devices", () => ({
  verify_device_code: h.verify,
  confirm_device_code: h.confirm,
  revoke_device: h.revoke,
}));

vi.mock("@/components/guard/use_guard_step_up", () => ({
  use_guard_step_up: () => ({
    request_proof: h.request_proof,
    step_up_modal: null,
  }),
}));

vi.mock("@/components/settings/step_up_modal", () => ({
  StepUpModal: () => null,
}));

vi.mock("@/services/api/step_up", () => ({
  STEP_UP_REQUIRED_CODE: "STEP_UP_REQUIRED",
}));

vi.mock("@/services/guard/device_code_approval", () => ({
  guard_device_code_action: h.guard,
}));

vi.mock("@/lib/crypto/device_envelope", async (original) => ({
  ...(await original<typeof import("@/lib/crypto/device_envelope")>()),
  seal_vault_key_for_device: h.seal,
}));

vi.mock("@/services/api/client", () => ({
  api_client: { can_persist_session: () => true },
}));

vi.mock("@/services/crypto/session_password_access", () => ({
  session_password_needed: () => h.session_needed && h.raw === null,
  with_session_password: async (
    run: () => Promise<unknown>,
    options: { interactive: boolean },
  ) => {
    if (!h.session_needed || h.raw !== null) return run();
    if (!options.interactive) return null;
    h.session_prompts += 1;
    const bytes = new TextEncoder().encode("passphrase");

    h.session_bytes.push(bytes);
    h.raw = new TextDecoder().decode(bytes);
    try {
      return await run();
    } finally {
      h.raw = null;
      bytes.fill(0);
    }
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_passphrase_from_memory: () => h.raw,
  get_raw_passphrase_from_memory: () => h.raw,
  get_vault_from_memory: () => ({ data_kek: "vault" }),
}));

vi.mock("@/lib/crypto/extension_link_keys", () => ({
  encode_extension_link_keys: (vault: { data_kek: string }) =>
    new TextEncoder().encode(`alias-keys:${vault.data_kek}`),
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  has_stored_session_passphrase: () => true,
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/settings/billing/plan_upgrade_selection", () => ({
  PlanUpgradeSelection: ({ subheading }: { subheading: string }) => (
    <p>{subheading}</p>
  ),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/common/account_pill", () => ({
  AccountPill: ({ label, on_click }: { label: string; on_click: () => void }) => (
    <button type="button" onClick={on_click}>
      {label}
    </button>
  ),
}));

vi.mock("@/components/common/plan_badge", () => ({ PlanBadge: () => null }));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { default: LinkDevice } = await import("./link_device");

let container: HTMLDivElement;
let root: Root;

function button(label: string): HTMLButtonElement | undefined {
  return [...container.querySelectorAll("button")].find(
    (candidate) => candidate.textContent === label,
  );
}

const FINGERPRINT = "9B16 AF79 0A6A E2F2 55D3";
const OTHER_FINGERPRINT = "0000 1111 2222 3333 4444";
const COMMITMENT_KEY = "aster_link_device_commitment";

function valid_keys() {
  return {
    ed25519_pk: encode(32, 1),
    mlkem_pk: encode(1184, 2),
    envelope_versions: [2],
    x25519_pk: encode(32, 3),
    machine_name: "desk",
  };
}

const ACTION_PK = encode(33, 4);
const ACTION_FINGERPRINT = fingerprint_of_encoded_device_keys({
  ...valid_keys(),
  action_pk: ACTION_PK,
}) as string;

async function type_into(input: Element | null, value: string): Promise<void> {
  if (!(input instanceof HTMLInputElement)) throw new Error("input missing");

  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  await act(async () => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function render_page(): Promise<void> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(<LinkDevice />);
  });
}

async function enter_code(): Promise<void> {
  await type_into(container.querySelector("input"), "ABCD2345");
  await act(async () => {
    button("auth.link_device_verify_button")?.click();
  });
}

async function enter_fingerprint(value: string): Promise<void> {
  await type_into(
    container.querySelector('[data-testid="device_fingerprint_input"]'),
    value,
  );
}

async function approve(): Promise<void> {
  await act(async () => {
    button("auth.link_device_confirm_button")?.click();
  });
}

async function press_enter_in_fingerprint(): Promise<void> {
  const input = container.querySelector(
    '[data-testid="device_fingerprint_input"]',
  );

  if (!(input instanceof HTMLInputElement)) throw new Error("input missing");

  await act(async () => {
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
  });
}

function fingerprint_value(): string | undefined {
  const input = container.querySelector(
    '[data-testid="device_fingerprint_input"]',
  );

  return input instanceof HTMLInputElement ? input.value : undefined;
}

function store_commitment(fingerprint: string, stored_at = Date.now()): void {
  window.sessionStorage.setItem(
    COMMITMENT_KEY,
    JSON.stringify({ fingerprint, stored_at }),
  );
}

function approver_failed_hint(): Element | null {
  return container.querySelector('[data-testid="link_proof_approver_failed"]');
}

describe("link device approval", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/link-device");
    h.accounts = [];
    h.navigate.mockReset();
    h.switch_to_account.mockReset();
    h.switch_to_account.mockResolvedValue(undefined);
    h.session = { is_authenticated: true, is_loading: false, has_keys: true };
    h.raw = "passphrase";
    h.session_needed = false;
    h.session_prompts = 0;
    h.session_bytes = [];
    h.verify.mockReset();
    h.confirm.mockReset();
    h.revoke.mockReset();
    h.revoke.mockResolvedValue({});
    h.seal.mockReset();
    h.guard.mockReset();
    h.guard.mockResolvedValue({ kind: "off" });
    h.order = [];
    h.proof = { type: "password", password_hash: "ph", totp_code: null };
    h.request_proof.mockReset();
    h.request_proof.mockImplementation(async () => {
      h.order.push("proof");

      return h.proof;
    });
    h.verify.mockResolvedValue({ data: valid_keys() });
    h.seal.mockResolvedValue(new Uint8Array([1, 2, 3]));
    h.confirm.mockResolvedValue({
      data: { device_id: "d", machine_name: "m" },
    });
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    { error: "Upgrade", server_code: "DEVICE_UPDATE_REQUIRED" },
    { data: { ...valid_keys(), envelope_versions: [1] } },
  ])("requests an update before linking an old device", async (response) => {
    h.verify.mockResolvedValue(response);
    await render_page();
    await enter_code();
    expect(container.textContent).toContain("auth.link_device_update_required");
    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
  });

  it("states the grant and never shows the fingerprint of the returned keys", async () => {
    await render_page();
    await enter_code();

    expect(
      container.querySelector('[data-testid="link_device_grant"]')?.textContent,
    ).toBe("auth.link_device_grant_notice");
    expect(container.textContent).toContain(
      "auth.link_device_own_device_warning",
    );
    expect(container.textContent).toContain(
      "auth.link_device_fingerprint_enter",
    );
    expect(container.textContent).toContain("auth.link_device_update_desktop");
    expect(container.textContent).not.toContain(FINGERPRINT);
    expect(container.innerHTML).not.toContain("55D3");
    expect(fingerprint_value()).toBe("");
  });

  it("does not link until the whole fingerprint is typed", async () => {
    await render_page();
    await enter_code();

    await approve();
    await press_enter_in_fingerprint();

    await enter_fingerprint("9B16 AF79 0A6A E2F2");

    expect(
      container.querySelector('[data-testid="device_fingerprint_error"]'),
    ).toBeNull();

    await enter_fingerprint("55D3");
    await approve();
    await press_enter_in_fingerprint();

    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
  });

  it("keeps Link device clickable and asks for the fingerprint when it is empty", async () => {
    await render_page();
    await enter_code();

    expect(button("auth.link_device_confirm_button")?.disabled).toBe(false);
    expect(container.textContent).not.toContain(
      "auth.link_device_fingerprint_incomplete",
    );

    await approve();

    const alert = container.querySelector(
      '[data-testid="device_fingerprint_missing"]',
    );

    expect(alert?.getAttribute("role")).toBe("alert");
    expect(alert?.textContent).toBe("auth.link_device_fingerprint_incomplete");
    expect(document.activeElement).toBe(
      container.querySelector('[data-testid="device_fingerprint_input"]'),
    );
    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
  });

  it("asks for the rest of a partly typed fingerprint when you press Enter", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint("9B16 AF79");
    await press_enter_in_fingerprint();

    expect(container.textContent).toContain(
      "auth.link_device_fingerprint_incomplete",
    );

    await enter_fingerprint(FINGERPRINT);

    expect(container.textContent).not.toContain(
      "auth.link_device_fingerprint_incomplete",
    );

    await approve();

    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("keeps the device when you open the account chooser and keep this account", async () => {
    h.accounts = [
      { id: "a1", user: { email: "ada@astermail.org" } },
      { id: "a2", user: { email: "bea@astermail.org" } },
    ];
    await render_page();
    await act(async () => {
      button("auth.link_device_use_this_account")?.click();
    });
    await enter_code();
    await enter_fingerprint("9B16");
    await act(async () => {
      button("auth.link_device_change_account")?.click();
    });

    expect(container.textContent).toContain("auth.link_device_choose_account");

    await act(async () => {
      button("auth.link_device_use_this_account")?.click();
    });

    expect(button("auth.link_device_confirm_button")).toBeDefined();
    expect(fingerprint_value()).toBe("9B16");

    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.verify).toHaveBeenCalledTimes(1);
    expect(h.confirm.mock.calls[0][0]).toBe("ABCD2345");
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("keeps the linking code when you switch to another account", async () => {
    h.accounts = [
      { id: "a1", user: { email: "ada@astermail.org" } },
      { id: "a2", user: { email: "bea@astermail.org" } },
    ];
    await render_page();
    await act(async () => {
      button("auth.link_device_use_this_account")?.click();
    });
    await enter_code();
    await act(async () => {
      button("auth.link_device_change_account")?.click();
    });
    await act(async () => {
      [...container.querySelectorAll("button")]
        .find((b) => b.textContent?.includes("bea@astermail.org"))
        ?.click();
    });
    await act(async () => root.unmount());
    container.remove();

    await render_page();
    await act(async () => {
      button("auth.link_device_use_this_account")?.click();
    });

    const code = container.querySelector("input");

    expect(code instanceof HTMLInputElement ? code.value : "").toBe(
      "ABCD-2345",
    );
  });

  it("stops the switching spinner when the switch stays on this page", async () => {
    h.accounts = [
      { id: "a1", user: { email: "ada@astermail.org" } },
      { id: "a2", user: { email: "bea@astermail.org" } },
    ];
    await render_page();

    const other_row = () =>
      [...container.querySelectorAll("button")].find((b) =>
        b.textContent?.includes("bea@astermail.org"),
      );

    await act(async () => {
      other_row()?.click();
    });

    expect(h.switch_to_account).toHaveBeenCalledWith("a2");
    expect(other_row()?.disabled).toBe(false);
    expect(button("auth.link_device_use_this_account")?.disabled).toBe(false);

    await act(async () => {
      button("auth.link_device_use_this_account")?.click();
    });

    expect(button("auth.link_device_verify_button")).toBeDefined();
    expect(h.navigate).not.toHaveBeenCalled();
  });

  it("returns to the link page after a switch to another account", async () => {
    window.history.replaceState(null, "", "/link-device?x=1");
    store_commitment(FINGERPRINT);
    h.accounts = [
      { id: "a1", user: { email: "ada@astermail.org" } },
      { id: "a2", user: { email: "bea@astermail.org" } },
    ];
    await render_page();
    await act(async () => {
      [...container.querySelectorAll("button")]
        .find((b) => b.textContent?.includes("bea@astermail.org"))
        ?.click();
    });

    expect(window.sessionStorage.getItem("aster_post_switch_path")).toBe(
      "/link-device?x=1#v=9B16AF790A6AE2F255D3",
    );
  });

  it("explains a wrong fingerprint and does not seal", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint(OTHER_FINGERPRINT);

    expect(
      container.querySelector('[data-testid="device_fingerprint_error"]')
        ?.textContent,
    ).toBe("auth.link_device_fingerprint_mismatch");

    await approve();
    await press_enter_in_fingerprint();

    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();

    await enter_fingerprint(FINGERPRINT);

    expect(
      container.querySelector('[data-testid="device_fingerprint_error"]'),
    ).toBeNull();
    expect(button("auth.link_device_confirm_button")?.disabled).toBe(false);
  });

  it("accepts a pasted fingerprint in lowercase with dashes", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint(" 9b16-af79-0a6a-e2f2-55d3\n");

    expect(fingerprint_value()).toBe(FINGERPRINT);
    expect(button("auth.link_device_confirm_button")?.disabled).toBe(false);

    await approve();

    expect(h.seal).toHaveBeenCalledTimes(1);
    expect(h.confirm).toHaveBeenCalledWith("ABCD2345", expect.any(String));
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("groups the fingerprint while you type it", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint("9b16af");

    expect(fingerprint_value()).toBe("9B16 AF");
  });

  it("links when you press Enter on the matching fingerprint", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint("9b16af790a6ae2f255d3");
    await press_enter_in_fingerprint();

    expect(h.seal).toHaveBeenCalledTimes(1);
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("asks for the password once when linking with the session secret scoped", async () => {
    h.raw = null;
    h.session_needed = true;
    const sealed: string[] = [];
    let sealed_bytes: Uint8Array | null = null;

    h.seal.mockImplementation(async (secret: Uint8Array) => {
      sealed.push(new TextDecoder().decode(secret));
      sealed_bytes = secret;

      return new Uint8Array([1, 2, 3]);
    });
    await render_page();
    await enter_code();
    await enter_fingerprint("9b16af790a6ae2f255d3");
    await press_enter_in_fingerprint();

    expect(h.session_prompts).toBe(1);
    expect(sealed).toEqual(["passphrase"]);
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(h.session_bytes[0].every((value) => value === 0)).toBe(true);
    expect(
      (sealed_bytes as Uint8Array | null)?.every((value) => value === 0),
    ).toBe(true);
    expect(h.raw).toBeNull();
  });

  it("links without asking when the session secret is not scoped", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint("9b16af790a6ae2f255d3");
    await press_enter_in_fingerprint();

    expect(h.session_prompts).toBe(0);
    expect(h.seal).toHaveBeenCalledTimes(1);
    expect(h.confirm).toHaveBeenCalledTimes(1);
  });

  it("blocks approval when the link names a different device", async () => {
    window.history.replaceState(
      null,
      "",
      "/link-device#v=00001111222233334444",
    );
    await render_page();

    expect(window.location.hash).toBe("");

    await enter_code();

    expect(
      container.querySelector('[data-testid="device_fingerprint_link_error"]')
        ?.textContent,
    ).toBe("auth.link_device_fingerprint_link_mismatch");
    expect(container.textContent).not.toContain(OTHER_FINGERPRINT);

    await enter_fingerprint(FINGERPRINT);


    await approve();
    await press_enter_in_fingerprint();

    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
  });

  it("still asks for the whole fingerprint when the link matches", async () => {
    window.history.replaceState(
      null,
      "",
      "/link-device#v=9b16af790a6ae2f255d3",
    );
    await render_page();
    await enter_code();

    expect(container.textContent).not.toContain(FINGERPRINT);
    expect(container.innerHTML).not.toContain("9B16");
    expect(fingerprint_value()).toBe("");
    expect(
      container.querySelector('[data-testid="device_fingerprint_link_error"]'),
    ).toBeNull();

    await approve();
    await enter_fingerprint("55D3");
    await approve();
    await press_enter_in_fingerprint();

    expect(h.seal).not.toHaveBeenCalled();

    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.seal).toHaveBeenCalledTimes(1);
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(window.sessionStorage.getItem(COMMITMENT_KEY)).toBeNull();
  });

  it("ignores a link value that is too old", async () => {
    store_commitment(OTHER_FINGERPRINT, Date.now() - 31 * 60 * 1000);
    await render_page();
    await enter_code();

    expect(
      container.querySelector('[data-testid="device_fingerprint_link_error"]'),
    ).toBeNull();

    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.confirm).toHaveBeenCalledTimes(1);
  });

  it("drops the link value when you start over", async () => {
    store_commitment(OTHER_FINGERPRINT);
    await render_page();
    await enter_code();
    await act(async () => {
      button("auth.link_device_cancel")?.click();
    });

    expect(window.sessionStorage.getItem(COMMITMENT_KEY)).toBeNull();

    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.confirm).toHaveBeenCalledTimes(1);
  });

  it("does not offer approval when the keys cannot be fingerprinted", async () => {
    h.verify.mockResolvedValue({
      data: { ...valid_keys(), mlkem_pk: encode(64, 2) },
    });
    await render_page();
    await enter_code();

    expect(button("auth.link_device_confirm_button")).toBeUndefined();
    expect(
      container.querySelector('[data-testid="device_fingerprint_input"]'),
    ).toBeNull();
    expect(container.textContent).toContain("auth.link_device_failed");
    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
  });

  it("returns to the linking code when the code expired", async () => {
    h.confirm.mockResolvedValueOnce({
      error: "Code expired",
      code: "NOT_FOUND",
    });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(container.textContent).toContain("auth.link_device_expired_code");
    expect(
      container.querySelector('[data-testid="device_fingerprint_input"]'),
    ).toBeNull();
    expect(button("auth.link_device_verify_button")).toBeDefined();

    await enter_code();

    expect(fingerprint_value()).toBe("");

    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.confirm).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("offers to revoke the old link when the device was linked with older keys", async () => {
    h.confirm.mockResolvedValueOnce({
      error: "This device is already linked with different keys.",
      code: "CONFLICT",
      server_code: "GUARD_DEVICE_ALREADY_LINKED",
      details: { device_id: "old-device" },
    });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(container.textContent).toContain("guard.link_device_replace_old");
    expect(container.textContent).not.toContain("auth.link_device_failed");
    expect(h.revoke).not.toHaveBeenCalled();

    await act(async () => {
      button("guard.link_device_replace_button")?.click();
    });

    expect(h.revoke).toHaveBeenCalledWith("old-device");
    expect(h.confirm).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("does not retry the link when removing the old link is held", async () => {
    h.confirm.mockResolvedValueOnce({
      error: "conflict",
      code: "CONFLICT",
      server_code: "GUARD_DEVICE_ALREADY_LINKED",
      details: { device_id: "old-device" },
    });
    h.revoke.mockResolvedValueOnce({ held: { apply_after: null } });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();
    await act(async () => {
      button("guard.link_device_replace_button")?.click();
    });

    expect(h.revoke).toHaveBeenCalledTimes(1);
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("guard.link_device_replace_held");
    expect(button("guard.link_device_replace_button")).toBeUndefined();
    expect(button("auth.link_device_confirm_button")).toBeDefined();
  });

  it("tells you to revoke the old link when the server only refuses it", async () => {
    h.confirm.mockResolvedValueOnce({
      error: "Not allowed",
      code: "FORBIDDEN",
      server_code: "GUARD_NOT_ALLOWED",
    });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(container.textContent).toContain("guard.link_device_not_allowed");
    expect(button("guard.link_device_replace_button")).toBeUndefined();
    expect(h.revoke).not.toHaveBeenCalled();
  });

  it("lets you pick this account, then link", async () => {
    h.accounts = [
      { id: "a1", user: { email: "ada@astermail.org" } },
      { id: "a2", user: { email: "bea@astermail.org" } },
    ];
    await render_page();

    expect(container.textContent).toContain("auth.link_device_choose_account");
    expect(container.textContent).toContain("bea@astermail.org");
    expect(button("auth.link_device_verify_button")).toBeUndefined();

    await act(async () => {
      button("auth.link_device_use_this_account")?.click();
    });
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("signs the approval when the account requires it", async () => {
    const action = { nonce: "n", signature: "s", proof: null };

    h.verify.mockResolvedValue({
      data: { ...valid_keys(), action_pk: ACTION_PK, keys_digest: "kd" },
    });
    h.guard.mockResolvedValue({ kind: "signed", action });
    await render_page();
    await enter_code();
    await enter_fingerprint(ACTION_FINGERPRINT);
    await approve();

    expect(h.guard).toHaveBeenCalledWith(
      "u1",
      expect.objectContaining({ action_pk: ACTION_PK, keys_digest: "kd" }),
      h.request_proof,
    );
    expect(h.confirm).toHaveBeenCalledWith(
      "ABCD2345",
      expect.any(String),
      action,
    );
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("confirms without an approval when the account does not require it", async () => {
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(h.confirm.mock.calls[0]).toHaveLength(2);
  });

  function capture_sealed(): string[] {
    const sealed: string[] = [];

    h.seal.mockImplementation(async (secret: Uint8Array) => {
      sealed.push(new TextDecoder().decode(secret));

      return new Uint8Array([1, 2, 3]);
    });

    return sealed;
  }

  it("seals the passphrase for an app", async () => {
    const sealed = capture_sealed();

    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(sealed).toEqual(["passphrase"]);
    expect(h.seal.mock.calls[0]?.[0]).toEqual(new Uint8Array(10));
  });

  it("seals only the alias keys for the browser extension", async () => {
    const sealed = capture_sealed();

    h.verify.mockResolvedValue({
      data: { ...valid_keys(), device_type: "extension" },
    });
    await render_page();
    await enter_code();

    expect(container.textContent).toContain("auth.link_device_extension");
    expect(
      container.querySelector('[data-testid="link_device_grant"]')?.textContent,
    ).toBe("auth.link_device_extension_grant_notice");

    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(sealed).toEqual(["alias-keys:vault"]);
    expect(h.confirm).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("shows a code that matches the sealed proof when the code was typed", async () => {
    await render_page();
    await enter_code();

    expect(container.querySelector('[data-testid="link_proof_code"]')).toBe(
      null,
    );

    await enter_fingerprint(FINGERPRINT);
    await approve();

    const proof = h.seal.mock.calls[0]?.[3];
    const shown = container.querySelector(
      '[data-testid="link_proof_code"]',
    )?.textContent;

    expect(shown).toMatch(/^([A-HJ-NP-Z2-9]{4}-){3}[A-HJ-NP-Z2-9]{4}$/);
    expect(proof).toEqual({
      link_code: "ABCD2345",
      source: { kind: "code", code: shown },
    });
    expect(JSON.stringify(h.confirm.mock.calls)).not.toContain(shown);
    expect(container.textContent).toContain("auth.link_proof_approver_hint");
    expect(container.textContent).not.toContain(
      "auth.link_device_success_description",
    );
  });

  it("uses the link secret without showing a code when the device opened the page", async () => {
    const link_secret = "A".repeat(43);

    window.history.replaceState(
      null,
      "",
      `/link-device#v=9B16AF790A6AE2F255D3&s=${link_secret}`,
    );
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.seal.mock.calls[0]?.[3]).toEqual({
      link_code: "ABCD2345",
      source: { kind: "secret", secret: new Uint8Array(32) },
    });
    expect(JSON.stringify(h.confirm.mock.calls)).not.toContain(link_secret);
    expect(container.querySelector('[data-testid="link_proof_code"]')).toBe(
      null,
    );
    expect(
      container.querySelector('[data-testid="link_proof_automatic"]')
        ?.textContent,
    ).toBe("auth.link_proof_automatic");
    expect(sessionStorage.getItem("aster_link_device_secret")).toBeNull();
  });

  it.each(["extension", "bridge", "mobile", "", undefined])(
    "shows the code whatever device type is reported: %s",
    async (device_type) => {
      h.verify.mockResolvedValue({ data: { ...valid_keys(), device_type } });
      await render_page();
      await enter_code();
      await enter_fingerprint(FINGERPRINT);
      await approve();

      const shown = container.querySelector(
        '[data-testid="link_proof_code"]',
      )?.textContent;

      expect(shown).toMatch(/^([A-HJ-NP-Z2-9]{4}-){3}[A-HJ-NP-Z2-9]{4}$/);
      expect(h.seal.mock.calls[0]?.[3]).toEqual({
        link_code: "ABCD2345",
        source: { kind: "code", code: shown },
      });
      expect(container.textContent).toContain("auth.link_proof_approver_hint");
    },
  );

  it.each([undefined, [], [1]])(
    "never links without a code when the offered versions are %j",
    async (envelope_versions) => {
      h.verify.mockResolvedValue({
        data: { ...valid_keys(), envelope_versions },
      });
      await render_page();
      await enter_code();

      expect(container.textContent).toContain(
        "auth.link_device_update_required",
      );
      expect(approver_failed_hint()).not.toBeNull();
      expect(h.seal).not.toHaveBeenCalled();
      expect(h.confirm).not.toHaveBeenCalled();
    },
  );

  it("says to get a new code when the approval fails", async () => {
    h.confirm.mockResolvedValueOnce({ error: "unavailable" });
    await render_page();
    await enter_code();

    expect(approver_failed_hint()).toBeNull();

    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(approver_failed_hint()?.textContent).toBe(
      "auth.link_proof_approver_failed",
    );
  });

  it("says to get a new code when the approval returns to the linking code", async () => {
    h.confirm.mockResolvedValueOnce({ error: "expired", code: "NOT_FOUND" });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(button("auth.link_device_verify_button")).toBeDefined();
    expect(approver_failed_hint()).not.toBeNull();
  });

  it("says to get a new code when the approval needs an upgrade", async () => {
    h.confirm.mockResolvedValueOnce({ error: "plan_upgrade_required" });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(container.textContent).toContain("auth.link_proof_approver_failed");
  });

  it.each([
    ["needs_approver", "guard.link_device_needs_approver"],
    ["keys_mismatch", "guard.link_device_keys_changed"],
  ])("stops before sealing on %s", async (kind, message) => {
    h.guard.mockResolvedValue({ kind });
    await render_page();
    await enter_code();
    await enter_fingerprint(FINGERPRINT);
    await approve();

    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
    expect(container.textContent).toContain(message);
    expect(container.textContent).not.toContain("auth.link_device_success");
  });

  function guard_with_step_up(): void {
    h.verify.mockResolvedValue({
      data: { ...valid_keys(), action_pk: ACTION_PK, keys_digest: "kd" },
    });
    h.guard.mockImplementation(
      async (
        _user: string,
        _keys: unknown,
        request_proof: () => Promise<unknown>,
      ) => {
        const proof = await request_proof();

        if (!proof) return { kind: "canceled" };

        return {
          kind: "signed",
          action: { nonce: "n", signature: "s", proof },
        };
      },
    );
    h.confirm.mockImplementation(async () => {
      h.order.push("confirm");

      return { data: { device_id: "d", machine_name: "m" } };
    });
  }

  it("asks for a step-up before confirming and sends the proof", async () => {
    guard_with_step_up();
    await render_page();
    await enter_code();
    await enter_fingerprint(ACTION_FINGERPRINT);
    await approve();

    expect(h.order).toEqual(["proof", "confirm"]);
    expect(h.confirm.mock.calls[0][2]).toEqual(
      expect.objectContaining({ proof: h.proof }),
    );
    expect(container.textContent).toContain("auth.link_device_success");
  });

  it("sends nothing when the step-up is canceled", async () => {
    guard_with_step_up();
    h.proof = null;
    await render_page();
    await enter_code();
    await enter_fingerprint(ACTION_FINGERPRINT);
    await approve();

    expect(h.request_proof).toHaveBeenCalledTimes(1);
    expect(h.seal).not.toHaveBeenCalled();
    expect(h.confirm).not.toHaveBeenCalled();
    expect(container.textContent).not.toContain("auth.link_device_failed");
    expect(button("auth.link_device_confirm_button")).toBeDefined();
    expect(container.textContent).toContain(
      "auth.link_device_step_up_canceled",
    );
  });

  it("explains a refused step-up", async () => {
    guard_with_step_up();
    h.confirm.mockResolvedValue({
      error: "Confirm your identity to continue.",
      status: 403,
      server_code: "STEP_UP_REQUIRED",
    });
    await render_page();
    await enter_code();
    await enter_fingerprint(ACTION_FINGERPRINT);
    await approve();

    expect(container.textContent).toContain("guard.link_device_step_up_failed");
    expect(container.textContent).not.toContain("auth.link_device_success");
  });
});

describe("link device while signed in", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/link-device?source=bridge");
    h.accounts = [];
    h.navigate.mockReset();
    h.session = { is_authenticated: true, is_loading: false, has_keys: true };
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    window.history.replaceState(null, "", "/");
  });

  it("shows code entry and never sends you to sign in", async () => {
    await render_page();

    expect(container.querySelector("input")).not.toBeNull();
    expect(button("auth.link_device_verify_button")).toBeDefined();
    expect(h.navigate).not.toHaveBeenCalled();
  });

  it("waits for the session to load before deciding", async () => {
    h.session = { is_authenticated: false, is_loading: true, has_keys: false };
    await render_page();

    expect(h.navigate).not.toHaveBeenCalled();
    expect(button("auth.sign_in")).toBeUndefined();
  });

  it("keeps the page as the next stop when you are signed out", async () => {
    h.session = { is_authenticated: false, is_loading: false, has_keys: false };
    await render_page();

    expect(h.navigate).toHaveBeenCalledWith(
      `/sign-in?next=${encodeURIComponent("/link-device?source=bridge")}`,
      { replace: true },
    );
  });

  it("returns to the page after you unlock your keys", async () => {
    h.session = { is_authenticated: true, is_loading: false, has_keys: false };
    await render_page();

    await act(async () => {
      button("auth.sign_in")?.click();
    });

    expect(h.navigate).toHaveBeenCalledWith(
      `/sign-in?next=${encodeURIComponent("/link-device?source=bridge")}`,
    );
  });
});
