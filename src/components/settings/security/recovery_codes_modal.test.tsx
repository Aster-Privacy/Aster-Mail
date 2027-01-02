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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  RecoveryCodesModal,
  type RecoveryCodesModalMode,
} from "./recovery_codes_modal";

import { api_client } from "@/services/api/client";
import {
  get_codes_status,
  save_recovery_backup,
  verify_codes_step_up,
} from "@/services/api/recovery";
import { step_up_key_assertion_if_enrolled } from "@/services/api/webauthn";
import {
  get_vault_account_epoch,
  get_vault_from_memory,
  store_vault_in_memory,
} from "@/services/crypto/memory_key_store";
import { read_latest_vault } from "@/services/crypto/vault_cas_write";
import { reset_sync_format_readiness_cache } from "@/services/api/sync_format_readiness";
import {
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
} from "@/services/crypto/recovery_backup_floor";
import { has_unconfirmed_recovery_codes } from "@/services/crypto/recovery_unconfirmed_codes";
import { store_encrypted_vault } from "@/contexts/auth/session_passphrase";
import { show_toast } from "@/components/toast/simple_toast";
import {
  hash_recovery_code,
  decrypt_recovery_key_with_code,
  decrypt_vault_backup,
  derive_code_verifier,
} from "@/services/crypto/recovery_key";
import {
  clear_pending_login_enrollment,
  derive_sign_in_proof,
} from "@/services/crypto/login_proof";
import {
  archived_code_move_enabled,
  release_archived_key_set_unlock,
  rewrap_archived_key_sets,
  unlock_archived_key_sets,
} from "@/services/crypto/archived_key_set_rewrap";

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
  },
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-1" } }),
}));

vi.mock("@/services/api/webauthn", () => ({
  step_up_key_assertion_if_enrolled: vi.fn(),
}));

vi.mock("@/services/api/recovery", () => ({
  get_codes_status: vi.fn(),
  save_recovery_backup: vi.fn(),
  verify_codes_step_up: vi.fn(),
}));

vi.mock("@/services/crypto/archived_key_set_rewrap", () => ({
  archived_code_move_enabled: vi.fn(() => false),
  release_archived_key_set_unlock: vi.fn(),
  unlock_archived_key_sets: vi.fn(async () => ({
    status: "ready",
    keys: new Map(),
    kept: [],
  })),
  rewrap_archived_key_sets: vi.fn(async () => ({
    archived_key_set_rewraps: [],
    archived_key_sets_kept: [],
  })),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  MASTER_KEY_VAULT_FORMAT: 2,
  get_vault_account_epoch: vi.fn(() => 1),
  get_vault_from_memory: vi.fn(),
  get_passphrase_from_memory: vi.fn(() => "correct horse battery staple"),
  get_vault_owner_id: vi.fn(() => "user-1"),
  store_vault_in_memory: vi.fn(),
}));

vi.mock("@/services/crypto/vault_cas_write", async () => {
  const store = await import("@/services/crypto/memory_key_store");
  const actual = await vi.importActual<
    typeof import("@/services/crypto/vault_cas_write")
  >("@/services/crypto/vault_cas_write");

  return {
    latest_vault_format: actual.latest_vault_format,
    read_latest_vault: vi.fn(async () => {
      const vault = store.get_vault_from_memory();

      return vault ? { vault, vault_sha256: "sha" } : null;
    }),
    is_vault_conflict: (response: { status?: number; code?: string }) =>
      response.status === 409 || response.code === "CONFLICT",
    MAX_VAULT_CONFLICT_RETRIES: 3,
  };
});

vi.mock("@/services/crypto/key_manager_pgp_vault", async (import_original) => ({
  ...((await import_original()) as object),
  encrypt_vault: vi.fn(async () => ({
    encrypted_vault: "encrypted-vault",
    vault_nonce: "vault-nonce",
  })),
  prepare_vault_write: vi.fn(
    async (_vault: unknown, _password: string, first: number) => ({
      write: async (
        send: (
          sealed: { encrypted_vault: string; vault_nonce: string },
          field: { vault_kdf_iterations?: number },
        ) => Promise<unknown>,
      ) => {
        const sealed = {
          encrypted_vault: "encrypted-vault",
          vault_nonce: "vault-nonce",
        };
        const field = first === 600000 ? { vault_kdf_iterations: first } : {};

        return {
          response: await send(sealed, field),
          sealed,
          iterations: first,
        };
      },
    }),
  ),
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  store_encrypted_vault: vi.fn(),
}));

vi.mock("@/services/crypto/recovery_pdf", () => ({
  generate_recovery_pdf: vi.fn(),
  download_recovery_text: vi.fn(),
  preload_recovery_logo: vi.fn(),
  print_recovery_codes: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "user-1", email: "test@astermail.org" } }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/ui/modal", () => ({
  Modal: ({ is_open, children }: { is_open: boolean; children?: unknown }) =>
    is_open ? <div data-testid="modal">{children as never}</div> : null,
  ModalHeader: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalTitle: ({ children }: { children?: unknown }) => (
    <h2>{children as never}</h2>
  ),
  ModalDescription: ({ children }: { children?: unknown }) => (
    <p>{children as never}</p>
  ),
  ModalBody: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalFooter: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({
    children,
    disabled,
    onClick,
  }: {
    children?: unknown;
    disabled?: boolean;
    onClick?: () => void;
  }) => (
    <button disabled={disabled} onClick={onClick}>
      {children as never}
    </button>
  ),
  Checkbox: ({
    checked,
    onChange,
  }: {
    checked?: boolean;
    onChange?: (event: { target: { checked: boolean } }) => void;
  }) => (
    <input
      checked={checked ?? false}
      type="checkbox"
      onChange={(event) => onChange?.(event)}
    />
  ),
}));

const mocked_get = vi.mocked(api_client.get);
const mocked_save = vi.mocked(save_recovery_backup);
const mocked_archived_move = vi.mocked(rewrap_archived_key_sets);
const mocked_archived_unlock = vi.mocked(unlock_archived_key_sets);
const mocked_archived_enabled = vi.mocked(archived_code_move_enabled);
const mocked_archived_release = vi.mocked(release_archived_key_set_unlock);
const mocked_codes_status = vi.mocked(get_codes_status);
const mocked_toast = vi.mocked(show_toast);
const mocked_step_up = vi.mocked(verify_codes_step_up);
const mocked_key_assertion = vi.mocked(step_up_key_assertion_if_enrolled);
const mocked_vault = vi.mocked(get_vault_from_memory);
const mocked_store_vault = vi.mocked(store_vault_in_memory);
const on_close = vi.fn();
const on_saved = vi.fn();

const OLDER_CODES = ["ASTER-AAAA-BBBB-CCCC", "ASTER-EEEE-FFFF-GGGG"];
const REQUIRED_ACTION = "settings.recovery_codes_required_action";

const vault_fixture = {
  identity_key: "identity-key-material",
  signed_prekey: "signed-prekey",
  signed_prekey_private: "signed-prekey-private",
  recovery_codes: [],
  data_kek: "data-kek-material",
  vault_format: 3,
};

let container: HTMLDivElement;
let root: Root;

function render_modal(
  props: {
    has_codes?: boolean;
    is_required?: boolean;
    mode?: RecoveryCodesModalMode;
  } = {},
) {
  act(() => {
    root.render(
      <RecoveryCodesModal
        is_open
        has_codes={props.has_codes ?? false}
        is_required={props.is_required}
        mode={props.mode ?? "regenerate"}
        on_close={on_close}
        on_saved={on_saved}
      />,
    );
  });
}

function has_button(label: string): boolean {
  return Array.from(container.querySelectorAll("button")).some((button) =>
    button.textContent?.includes(label),
  );
}

function shown_codes(): string[] {
  return Array.from(container.querySelectorAll('[data-testid="recovery-code"]')).map(
    (el) => el.textContent?.trim() ?? "",
  );
}

async function click(label: string) {
  await act(async () => {
    find_button(label).click();
  });
}

async function open_required_codes(): Promise<string[]> {
  mocked_vault.mockReturnValue({
    ...vault_fixture,
    recovery_codes: OLDER_CODES,
  } as never);
  render_modal({ has_codes: true, is_required: true });
  await click("common.continue");

  return shown_codes();
}

async function confirm_codes_saved() {
  const checkbox = container.querySelector(
    'input[type="checkbox"]',
  ) as HTMLInputElement;

  await act(async () => {
    checkbox.click();
  });
  await click("common.continue");
}

async function wait_until(predicate: () => boolean, timeout = 15000) {
  const start = Date.now();

  while (!predicate()) {
    if (Date.now() - start > timeout) {
      throw new Error(`timed out waiting; content: ${container.textContent}`);
    }

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 25));
    });
  }
}

function set_input(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;

  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function find_button(label: string): HTMLButtonElement {
  const match = Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent?.includes(label),
  );

  if (!match) throw new Error(`button not found: ${label}`);

  return match;
}

async function wait_for_password_step() {
  await wait_until(
    () => container.querySelector("#codes-current-password") !== null,
  );
}

async function submit_password(label: string, value = "correct horse") {
  const password_input = container.querySelector(
    "#codes-current-password",
  ) as HTMLInputElement;

  expect(password_input).toBeTruthy();
  set_input(password_input, value);

  await act(async () => {
    find_button(label).click();
  });
}

describe("RecoveryCodesModal", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    vi.mocked(get_vault_account_epoch).mockReturnValue(1);
    mocked_get.mockReset();
    mocked_save.mockReset();
    reset_sync_format_readiness_cache();
    globalThis.localStorage?.clear();
    mocked_codes_status
      .mockReset()
      .mockResolvedValue({ data: { verifier_salts: [null, null] } } as never);
    vi.mocked(read_latest_vault).mockClear();
    mocked_step_up.mockReset();
    mocked_key_assertion.mockReset().mockResolvedValue(undefined);
    mocked_vault.mockReset();
    mocked_store_vault.mockClear();
    mocked_archived_move.mockClear();
    mocked_archived_unlock.mockClear();
    mocked_archived_release.mockClear();
    mocked_toast.mockClear();
    mocked_archived_enabled.mockReset().mockReturnValue(false);
    on_close.mockReset();
    on_saved.mockReset();
    mocked_vault.mockReturnValue(vault_fixture as never);
    mocked_get.mockResolvedValue({
      data: {
        salt: btoa("0123456789abcdef0123456789abcdef"),
        totp_required: false,
      },
    } as never);
    mocked_step_up.mockResolvedValue({
      data: {
        step_up_token: "step-up-token",
        expires_at: new Date().toISOString(),
        codes: [],
      },
    } as never);
    mocked_save.mockResolvedValue({ data: { success: true } } as never);
  });

  afterEach(async () => {
    vi.useRealTimers();
    await wait_until(() => container.querySelector("input:disabled") === null);
    act(() => root.unmount());
    container.remove();
  });

  it("asks to confirm before replacing an existing set", () => {
    render_modal({ has_codes: true, mode: "regenerate" });
    expect(container.textContent).toContain(
      "settings.recovery_codes_regenerate_warning",
    );
  });

  it("goes straight to the step-up when no codes exist", () => {
    render_modal({ has_codes: false, mode: "regenerate" });
    expect(container.textContent).toContain(
      "settings.recovery_codes_confirm_title",
    );
    expect(container.textContent).not.toContain(
      "settings.recovery_codes_regenerate_warning",
    );
  });

  it("keeps the current codes when the new backup would not open", async () => {
    vi.useRealTimers();
    vi.stubEnv("VITE_REFUSE_UNGENERATED_RECOVERY_BACKUP", "1");

    try {
      mocked_get.mockImplementation(
        async (url: string) =>
          (url.includes("sync-format-readiness")
            ? { data: { recovery_backup_v2_ready: false } }
            : {
                data: {
                  salt: btoa("0123456789abcdef0123456789abcdef"),
                  totp_required: false,
                },
              }) as never,
      );
      render_modal();

      await submit_password("settings.recovery_codes_regenerate");
      await wait_until(
        () =>
          mocked_save.mock.calls.length > 0 ||
          (container.textContent ?? "").includes(
            "settings.recovery_codes_save_failed",
          ),
      );

      expect(mocked_save).not.toHaveBeenCalled();
      expect(mocked_store_vault).not.toHaveBeenCalled();
      expect(on_saved).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("clears the password when the same profile starts another session", () => {
    render_modal();
    const selector = "#codes-current-password";

    set_input(container.querySelector(selector) as HTMLInputElement, "sample");
    expect((container.querySelector(selector) as HTMLInputElement).value).toBe(
      "sample",
    );
    vi.mocked(get_vault_account_epoch).mockReturnValue(2);
    render_modal();
    expect((container.querySelector(selector) as HTMLInputElement).value).toBe(
      "",
    );
  });

  it.each(["verification", "save"])(
    "discards the dialog result when the session changes during %s",
    async (stage) => {
      vi.useRealTimers();
      if (stage === "verification") {
        mocked_step_up.mockImplementationOnce(async () => {
          vi.mocked(get_vault_account_epoch).mockReturnValue(2);

          return {
            data: { step_up_token: "step-up-token", codes: [] },
          } as never;
        });
      } else {
        mocked_save.mockImplementationOnce(async () => {
          vi.mocked(get_vault_account_epoch).mockReturnValue(2);

          return { data: { success: true } } as never;
        });
      }
      render_modal();

      await submit_password("settings.recovery_codes_regenerate");
      await wait_until(() => get_vault_account_epoch() === 2);
      await wait_until(
        () => !container.querySelector("#codes-current-password:disabled"),
      );

      expect(mocked_save).toHaveBeenCalledTimes(stage === "save" ? 1 : 0);
      expect(mocked_store_vault).not.toHaveBeenCalled();
      expect(
        container.querySelector('[data-testid="recovery-code"]'),
      ).toBeNull();
    },
  );

  it("generates codes whose shares and backup restore the vault", async () => {
    vi.useRealTimers();
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_save.mock.calls.length === 1);
    await wait_until(
      () => container.querySelectorAll('[data-testid="recovery-code"]').length === 10,
    );

    expect(mocked_step_up).toHaveBeenCalledWith(
      expect.any(String),
      undefined,
      undefined,
    );

    const [encrypted_backup, backup_nonce, backup_salt, shares, options] =
      mocked_save.mock.calls[0];

    expect(shares).toHaveLength(10);
    expect(options).toMatchObject({
      step_up_token: "step-up-token",
      encrypted_vault: "encrypted-vault",
      vault_nonce: "vault-nonce",
      expected_vault_sha256: "sha",
    });
    expect(api_client.put).not.toHaveBeenCalled();

    const shown_codes = Array.from(
      container.querySelectorAll('[data-testid="recovery-code"]'),
    ).map((el) => el.textContent?.trim() ?? "");

    for (const code of shown_codes) {
      expect(code).toMatch(/^ASTER-/);
    }

    const first_code = shown_codes[0];
    const first_hash = await hash_recovery_code(first_code);
    const share_verifiers = await Promise.all(
      shares.map((share) =>
        derive_code_verifier(first_hash, share.verifier_salt as string),
      ),
    );
    const matching_share = shares.find(
      (share, index) => share.code_verifier === share_verifiers[index],
    );

    expect(matching_share).toBeTruthy();
    expect(matching_share!.code_hash).toBe(first_hash);

    const recovery_key = await decrypt_recovery_key_with_code(
      {
        encrypted_key: matching_share!.encrypted_recovery_key,
        nonce: matching_share!.recovery_key_nonce,
        salt: matching_share!.code_salt,
      },
      first_code,
    );

    const restored_vault = await decrypt_vault_backup(
      {
        encrypted_data: encrypted_backup,
        nonce: backup_nonce,
        salt: backup_salt,
      },
      recovery_key,
    );

    expect(restored_vault).toMatchObject({
      ...vault_fixture,
      recovery_codes: shown_codes,
    });
  });

  it("rebuilds the backup and vault from the server after a conflict", async () => {
    vi.useRealTimers();
    mocked_save
      .mockResolvedValueOnce({
        error: "conflict",
        status: 409,
        code: "CONFLICT",
      } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(
      () => container.querySelectorAll('[data-testid="recovery-code"]').length === 10,
    );

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(vi.mocked(read_latest_vault)).toHaveBeenCalledTimes(2);

    const first_shares = mocked_save.mock.calls[0][3];
    const second_shares = mocked_save.mock.calls[1][3];

    const shown = shown_codes();

    for (const shares of [first_shares, second_shares]) {
      expect(shares.map((share) => share.code_verifier)).toEqual(
        await Promise.all(
          shown.map(async (code, index) =>
            derive_code_verifier(
              await hash_recovery_code(code),
              shares[index].verifier_salt as string,
            ),
          ),
        ),
      );
    }
    expect(mocked_save.mock.calls[1][4]).toMatchObject({
      encrypted_vault: "encrypted-vault",
      expected_vault_sha256: "sha",
    });
  });

  it("stops after repeated conflicts and shows nothing as saved", async () => {
    vi.useRealTimers();
    mocked_save.mockResolvedValue({
      error: "conflict",
      status: 409,
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_save_failed",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(4);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("does not save when the step-up fails", async () => {
    vi.useRealTimers();
    mocked_step_up.mockResolvedValue({
      error: "settings.incorrect_password_error",
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate", "wrong");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.incorrect_password_error",
      ),
    );

    expect(mocked_save).not.toHaveBeenCalled();
  });

  it("asks for a 2FA code when the account requires it", async () => {
    vi.useRealTimers();
    mocked_get.mockResolvedValue({
      data: {
        salt: btoa("0123456789abcdef0123456789abcdef"),
        totp_required: true,
      },
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(
      () => container.querySelector("#codes-totp-code") !== null,
    );

    expect(mocked_step_up).not.toHaveBeenCalled();

    const totp_input = container.querySelector(
      "#codes-totp-code",
    ) as HTMLInputElement;

    set_input(totp_input, "123456");

    await act(async () => {
      find_button("settings.recovery_codes_regenerate").click();
    });
    await wait_until(() => mocked_save.mock.calls.length === 1);

    expect(mocked_step_up).toHaveBeenCalledWith(
      expect.any(String),
      "123456",
      undefined,
    );
    expect(mocked_key_assertion).toHaveBeenCalledWith(true);
  });

  it("confirms with the security key when the account has no authenticator app", async () => {
    vi.useRealTimers();
    const assertion = {
      raw_id: "key-id",
      response: {
        authenticator_data: "auth-data",
        client_data_json: "client-data",
        signature: "signature",
      },
      challenge_token: "challenge",
    };

    mocked_key_assertion.mockResolvedValue(assertion);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_save.mock.calls.length === 1);

    expect(mocked_key_assertion).toHaveBeenCalledWith(false);
    expect(mocked_step_up).toHaveBeenCalledWith(
      expect.any(String),
      undefined,
      assertion,
    );
  });

  it("stops before the step-up when the security key check fails", async () => {
    vi.useRealTimers();
    mocked_key_assertion.mockRejectedValue(new Error("cancelled"));
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_key_assertion.mock.calls.length === 1);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });

    expect(mocked_step_up).not.toHaveBeenCalled();
    expect(mocked_save).not.toHaveBeenCalled();
  });

  it("shows stored codes with used ones struck through", async () => {
    vi.useRealTimers();

    const stored = ["ASTER-AAAA-BBBB-CCCC-DDDD", "ASTER-EEEE-FFFF-GGGG-HHHH"];

    mocked_vault.mockReturnValue({
      ...vault_fixture,
      recovery_codes: stored,
    } as never);
    mocked_step_up.mockResolvedValue({
      data: {
        step_up_token: "step-up-token",
        expires_at: new Date().toISOString(),
        codes: [
          {
            code_hash: await hash_recovery_code(stored[1]),
            status: "used",
            used_at: new Date().toISOString(),
          },
        ],
      },
    } as never);
    render_modal({ has_codes: true, mode: "show" });

    await submit_password("settings.recovery_codes_show");
    await wait_until(
      () => container.querySelectorAll('[data-testid="recovery-code"]').length === 2,
    );

    const rendered = Array.from(container.querySelectorAll('[data-testid="recovery-code"]'));

    expect(mocked_save).not.toHaveBeenCalled();
    expect(rendered[0].className).not.toContain("line-through");
    expect(rendered[1].className).toContain("line-through");
  });

  it("reports when stored codes are not on this device", async () => {
    vi.useRealTimers();
    render_modal({ has_codes: true, mode: "show" });

    await submit_password("settings.recovery_codes_show");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_unavailable",
      ),
    );

    expect(mocked_save).not.toHaveBeenCalled();
  });
  it("shows the new codes of a required replacement before any request", async () => {
    vi.useRealTimers();

    const codes = await open_required_codes();

    expect(codes).toHaveLength(10);

    for (const code of codes) {
      expect(code).toMatch(/^ASTER(-[A-Z0-9]{4}){4}$/);
    }

    expect(mocked_get).not.toHaveBeenCalled();
    expect(mocked_step_up).not.toHaveBeenCalled();
    expect(mocked_save).not.toHaveBeenCalled();
    expect(has_button("common.cancel")).toBe(false);
    expect(has_button("common.not_now")).toBe(false);
    expect(has_button("common.done")).toBe(false);
    expect(find_button("common.continue").disabled).toBe(true);
    expect(on_close).not.toHaveBeenCalled();
  });

  it("lets you put off the first step of a required replacement", () => {
    mocked_vault.mockReturnValue({
      ...vault_fixture,
      recovery_codes: OLDER_CODES,
    } as never);
    render_modal({ has_codes: true, is_required: true });

    expect(container.textContent).toContain(
      "common.recovery_codes_refresh_title",
    );
    expect(container.querySelectorAll("button")).toHaveLength(2);
    expect(has_button("common.not_now")).toBe(true);
    expect(has_button("common.continue")).toBe(true);
  });

  it("warns before you leave a required replacement with unconfirmed codes", async () => {
    vi.useRealTimers();
    mocked_save.mockResolvedValue({
      error: "client upgrade required",
      status: 409,
      server_code: "CLIENT_UPGRADE_REQUIRED",
    } as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => has_button("common.not_now"));
    await click("common.not_now");

    expect(container.textContent).toContain(
      "settings.recovery_codes_unconfirmed_notice",
    );
    expect(on_close).not.toHaveBeenCalled();

    await click("common.done");

    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("warns on return after leaving before the password step", async () => {
    vi.useRealTimers();

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    const leave = new Event("beforeunload", { cancelable: true });
    window.dispatchEvent(leave);

    expect(leave.defaultPrevented).toBe(true);
    expect(has_unconfirmed_recovery_codes("user-1")).toBe(true);

    act(() => root.unmount());
    root = createRoot(container);
    render_modal({ has_codes: true, is_required: true });

    expect(container.textContent).toContain(
      "settings.recovery_codes_unconfirmed_notice",
    );
  });

  it("forgets unconfirmed codes once they are saved", async () => {
    vi.useRealTimers();

    await open_required_codes();

    expect(has_unconfirmed_recovery_codes("user-1")).toBe(true);

    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(has_unconfirmed_recovery_codes("user-1")).toBe(false);
  });

  it("saves the displayed codes once the password is confirmed", async () => {
    vi.useRealTimers();

    const codes = await open_required_codes();

    await confirm_codes_saved();
    await wait_for_password_step();

    expect(mocked_save).not.toHaveBeenCalled();
    expect(has_button("common.cancel")).toBe(false);

    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(on_saved).toHaveBeenCalledTimes(1);

    const [encrypted_backup, backup_nonce, backup_salt, shares, options] =
      mocked_save.mock.calls[0];

    expect(options).toMatchObject({ step_up_token: "step-up-token" });
    expect(shares).toHaveLength(10);

    expect(shares.map((share) => share.code_hash)).toEqual(
      await Promise.all(codes.map((code) => hash_recovery_code(code))),
    );

    const expected_verifiers = await Promise.all(
      codes.map(async (code, index) =>
        derive_code_verifier(
          await hash_recovery_code(code),
          shares[index].verifier_salt as string,
        ),
      ),
    );

    expect(shares.map((share) => share.code_verifier)).toEqual(
      expected_verifiers,
    );

    const matching_share = shares[0];
    const recovery_key = await decrypt_recovery_key_with_code(
      {
        encrypted_key: matching_share!.encrypted_recovery_key,
        nonce: matching_share!.recovery_key_nonce,
        salt: matching_share!.code_salt,
      },
      codes[0],
    );
    const restored_vault = await decrypt_vault_backup(
      {
        encrypted_data: encrypted_backup,
        nonce: backup_nonce,
        salt: backup_salt,
      },
      recovery_key,
    );

    expect(restored_vault).toMatchObject({
      ...vault_fixture,
      recovery_codes: codes,
    });
    expect(mocked_store_vault).toHaveBeenCalledWith(
      expect.objectContaining({ recovery_codes: codes }),
      expect.any(String),
      "user-1",
    );
  });

  it("asks for the password before replacing codes even when salted verifiers exist", async () => {
    vi.useRealTimers();

    const salt = btoa("0123456789abcdef");

    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [salt, salt], backup_generation: 4 },
    } as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();

    expect(mocked_save).not.toHaveBeenCalled();

    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_step_up).toHaveBeenCalledTimes(1);
    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(mocked_save.mock.calls[0][4]).toMatchObject({
      step_up_token: "step-up-token",
    });
    expect(mocked_save.mock.calls[0][4]).not.toHaveProperty(
      "current_code_proof",
    );
  });

  it("retries a refused backup at a strictly higher generation", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
      } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(read_recovery_backup_floor("user-1")).toBe(6);
  });

  it("keeps the rotation step-up through one backup refusal", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
      } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(
      () => container.querySelectorAll('[data-testid="recovery-code"]').length === 10,
    );

    expect(mocked_step_up).toHaveBeenCalledTimes(1);
    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_save.mock.calls[0][4]).toMatchObject({
      step_up_token: "step-up-token",
    });
    expect(mocked_save.mock.calls[1][4]).toMatchObject({
      step_up_token: "step-up-token",
    });
    expect(mocked_save.mock.calls[1][3]).toHaveLength(10);
    expect(container.querySelector("#codes-current-password")).toBeNull();
    expect(mocked_store_vault).toHaveBeenCalledTimes(1);
    expect(read_recovery_backup_floor("user-1")).toBe(6);
  });

  it("stops after a second backup refusal without retrying again", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
      } as never)
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        body: {
          code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
          backup_generation: 6,
        },
      } as never)
      .mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_save_failed",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("sends the archived key set move with the new codes", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_archived_move.mockResolvedValueOnce({
      archived_key_set_rewraps: [
        { inactive_vault_id: "set-a", recovery_shares: [] },
      ],
      archived_key_sets_kept: [],
    });
    mocked_save.mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    const options = mocked_save.mock.calls[0][4];

    expect(options?.archived_key_set_rewraps).toEqual([
      { inactive_vault_id: "set-a", recovery_shares: [] },
    ]);
    expect(options?.archived_key_sets_kept).toEqual([]);
    expect(mocked_archived_release).toHaveBeenCalled();
  });

  it("with the archived move switched off, sends no archived fields and opens no archived sets", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_save.mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    const options = mocked_save.mock.calls[0][4] as Record<string, unknown>;

    expect(mocked_archived_unlock).not.toHaveBeenCalled();
    expect(mocked_archived_move).not.toHaveBeenCalled();
    expect("archived_key_set_rewraps" in (options ?? {})).toBe(false);
    expect("archived_key_sets_kept" in (options ?? {})).toBe(false);
  });

  it("opens archived sets once across a vault conflict retry", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_save
      .mockResolvedValueOnce({
        error: "conflict",
        status: 409,
        code: "CONFLICT",
      } as never)
      .mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_archived_unlock).toHaveBeenCalledTimes(1);
    expect(mocked_archived_move).toHaveBeenCalledTimes(2);
  });

  it("stops the renewal when archived sets hit the attempt limit", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_archived_unlock.mockResolvedValueOnce({ status: "rate_limited" });
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_archived_rate_limited",
      ),
    );

    expect(mocked_save).not.toHaveBeenCalled();
    expect(mocked_store_vault).not.toHaveBeenCalled();
  });

  it("completes the renewal when an archived set stays under its old codes", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_archived_unlock.mockResolvedValueOnce({
      status: "ready",
      keys: new Map(),
      kept: ["set-b"],
    });
    mocked_archived_move.mockResolvedValueOnce({
      archived_key_set_rewraps: [],
      archived_key_sets_kept: ["set-b"],
    });
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    const options = mocked_save.mock.calls[0][4] as Record<string, unknown>;

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(options.archived_key_sets_kept).toEqual(["set-b"]);
    expect(container.textContent ?? "").not.toContain(
      "settings.recovery_codes_archived_kept",
    );
    expect(mocked_toast).toHaveBeenCalledWith(
      "settings.recovery_codes_archived_kept",
      "warning",
    );
  });

  it("shows no kept notice when every archived set moves", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    expect(mocked_toast).not.toHaveBeenCalledWith(
      "settings.recovery_codes_archived_kept",
      "warning",
    );
  });

  it("stops with a retryable error when archived sets cannot be read", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_archived_unlock.mockResolvedValueOnce({ status: "failed" });
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_save_failed",
      ),
    );

    expect(mocked_save).not.toHaveBeenCalled();
    expect(mocked_store_vault).not.toHaveBeenCalled();
  });

  it("tells the archived unlock which codes are already used", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_step_up.mockResolvedValue({
      data: {
        step_up_token: "step-up-token",
        expires_at: new Date().toISOString(),
        codes: [
          { code_hash: "used-hash", status: "used" },
          { code_hash: "active-hash", status: "active" },
        ],
      },
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    const used = mocked_archived_unlock.mock.calls[0][1] as ReadonlySet<string>;

    expect([...used]).toEqual(["used-hash"]);
  });

  it("rebuilds the archived key set move once when the server reports pending sets", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_save
      .mockResolvedValueOnce({
        error: "pending",
        status: 409,
        server_code: "archived_key_sets_pending",
      } as never)
      .mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_store_vault.mock.calls.length > 0);

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_archived_move).toHaveBeenCalledTimes(2);
    expect(mocked_archived_unlock).toHaveBeenCalledTimes(2);
  });

  it("stops after a second pending refusal and shows nothing as saved", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_archived_enabled.mockReturnValue(true);
    mocked_save.mockResolvedValue({
      error: "pending",
      status: 409,
      server_code: "archived_key_sets_pending",
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_archived_pending",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("says the backup is ahead when a second refusal reports a floor out of reach", async () => {
    vi.useRealTimers();
    raise_recovery_backup_floor("user-1", 3000);
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 2990 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
        details: { backup_generation: 3005 },
      } as never)
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        details: { backup_generation: 100 },
      } as never)
      .mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_backup_ahead",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(read_recovery_backup_floor("user-1")).toBe(3000);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("shows a save error when a second refusal reports a floor within reach", async () => {
    vi.useRealTimers();
    raise_recovery_backup_floor("user-1", 3000);
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 2990 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
        details: { backup_generation: 3005 },
      } as never)
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        details: { backup_generation: 2990 },
      } as never)
      .mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_save_failed",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(container.textContent ?? "").not.toContain(
      "settings.recovery_codes_backup_ahead",
    );
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(read_recovery_backup_floor("user-1")).toBe(3000);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("does not say the backup is ahead when the server floor is out of range", async () => {
    vi.useRealTimers();
    raise_recovery_backup_floor("user-1", 3000);
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 2990 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "outdated",
        status: 409,
        server_code: "RECOVERY_BACKUP_OUTDATED",
        details: { backup_generation: 3005 },
      } as never)
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        details: { backup_generation: Number.MAX_SAFE_INTEGER },
      } as never)
      .mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_save_failed",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(container.textContent ?? "").not.toContain(
      "settings.recovery_codes_backup_ahead",
    );
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(read_recovery_backup_floor("user-1")).toBe(3000);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("reads a too-far floor from details and says the backup is ahead", async () => {
    vi.useRealTimers();
    raise_recovery_backup_floor("user-1", 3000);
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 1500 },
    } as never);
    mocked_save.mockResolvedValue({
      error: "too far",
      status: 409,
      server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
      details: { backup_generation: 1500 },
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_backup_ahead",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(mocked_save.mock.calls[0][4]).not.toHaveProperty(
      "previous_backup_generation",
    );
    expect(read_recovery_backup_floor("user-1")).toBe(3000);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("shows a save error when the server floor leaves no usable generation", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: {
        verifier_salts: [null, null],
        backup_generation: Number.MAX_SAFE_INTEGER - 1,
      },
    } as never);
    mocked_save.mockResolvedValue({ data: { success: true } } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_save_failed",
      ),
    );

    expect(mocked_save).not.toHaveBeenCalled();
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(
      (container.querySelector("#codes-current-password") as HTMLInputElement)
        .disabled,
    ).toBe(false);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("rebases a refused backup on the floor the server reports", async () => {
    vi.useRealTimers();
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 4 },
    } as never);
    mocked_save
      .mockResolvedValueOnce({
        error: "too far",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        body: {
          code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
          backup_generation: 2000,
        },
      } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_save.mock.calls[0][4]).not.toHaveProperty(
      "previous_backup_generation",
    );
    expect(mocked_save.mock.calls[1][4]).not.toHaveProperty(
      "previous_backup_generation",
    );
    expect(read_recovery_backup_floor("user-1")).toBe(2001);
  });

  it("stops when this device is far ahead of the server floor", async () => {
    vi.useRealTimers();
    raise_recovery_backup_floor("user-1", 3000);
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 1 },
    } as never);
    mocked_save.mockResolvedValue({
      error: "too far",
      status: 409,
      server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
      body: {
        code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        backup_generation: 5,
      },
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_backup_ahead",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(read_recovery_backup_floor("user-1")).toBe(3000);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("stops when a step refusal carries no server floor", async () => {
    vi.useRealTimers();
    raise_recovery_backup_floor("user-1", 3000);
    mocked_get.mockImplementation((async (url: string) =>
      url.includes("sync-format-readiness")
        ? { data: { recovery_backup_v2_ready: true } }
        : {
            data: {
              salt: btoa("0123456789abcdef0123456789abcdef"),
              totp_required: false,
            },
          }) as never);
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [null, null], backup_generation: 0 },
    } as never);
    mocked_save.mockResolvedValue({
      error: "too far",
      status: 409,
      server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
      body: { code: "RECOVERY_BACKUP_GENERATION_TOO_FAR" },
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.recovery_codes_backup_ahead",
      ),
    );

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(read_recovery_backup_floor("user-1")).toBe(3000);
    expect(container.querySelectorAll('[data-testid="recovery-code"]')).toHaveLength(0);
  });

  it("builds the new shares with the share options the server reports", async () => {
    vi.useRealTimers();
    const salt = btoa("verifier-salt-16");

    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [salt, salt], code_hash_optional: true },
    } as never);
    render_modal();

    await submit_password("settings.recovery_codes_regenerate");
    await wait_until(() => mocked_save.mock.calls.length === 1);

    const shares = mocked_save.mock.calls[0][3];

    expect(shares).toHaveLength(10);

    for (const share of shares) {
      expect(share.code_hash).toBe("");
      expect(share.verifier_salt).toBe(salt);
    }
  });

  it("asks for the password again when the server needs a fresh step-up", async () => {
    vi.useRealTimers();
    mocked_save
      .mockResolvedValueOnce({
        error: "step up",
        status: 403,
        server_code: "STEP_UP_REQUIRED",
      } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => mocked_save.mock.calls.length === 1);
    await wait_for_password_step();

    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(container.textContent ?? "").not.toContain("step up");
    expect(has_button("common.not_now")).toBe(false);

    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).toHaveBeenCalledTimes(2);
    expect(mocked_step_up).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["a network error", { error: "network down" }],
    ["a server error", { error: "server down", status: 500 }],
    [
      "a validation error",
      { error: "bad input", status: 400, server_code: "INVALID_INPUT" },
    ],
    [
      "a refusal that is not a step-up",
      { error: "forbidden", status: 403, server_code: "FORBIDDEN" },
    ],
  ])("shows %s instead of asking for the password again", async (_, reply) => {
    vi.useRealTimers();
    mocked_codes_status.mockResolvedValue({
      data: { verifier_salts: [btoa("0123456789abcdef"), null] },
    } as never);
    mocked_save.mockResolvedValue(reply as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => (container.textContent ?? "").includes(reply.error));

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(has_button("common.not_now")).toBe(true);
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(on_close).not.toHaveBeenCalled();
  });

  it("changes nothing when a required replacement stops at the password", async () => {
    vi.useRealTimers();
    mocked_step_up.mockResolvedValue({
      error: "settings.incorrect_password_error",
    } as never);

    const codes = await open_required_codes();

    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION, "wrong");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.incorrect_password_error",
      ),
    );

    expect(mocked_save).not.toHaveBeenCalled();
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(has_button("common.not_now")).toBe(false);

    await submit_password(REQUIRED_ACTION, "wrong");
    await wait_until(() => mocked_step_up.mock.calls.length === 2);
    await submit_password(REQUIRED_ACTION, "wrong");
    await wait_until(() => has_button("common.not_now"));

    await click("common.back");

    expect(shown_codes()).toEqual(codes);

    await click("common.continue");
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION, "wrong");
    await wait_until(() => mocked_step_up.mock.calls.length === 4);
    await click("common.not_now");

    await click("common.done");

    expect(on_close).toHaveBeenCalledTimes(1);
    expect(on_saved).not.toHaveBeenCalled();
    expect(mocked_save).not.toHaveBeenCalled();
    expect(mocked_store_vault).not.toHaveBeenCalled();
  });

  it("retries a required replacement with the codes already shown", async () => {
    vi.useRealTimers();
    mocked_save
      .mockResolvedValueOnce({ error: "unavailable", status: 503 } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);

    const codes = await open_required_codes();

    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => has_button("common.not_now"));

    expect(container.textContent).toContain("unavailable");
    expect(mocked_store_vault).not.toHaveBeenCalled();
    expect(on_saved).not.toHaveBeenCalled();
    expect(on_close).not.toHaveBeenCalled();

    await click("common.back");

    expect(shown_codes()).toEqual(codes);

    await click("common.continue");
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).toHaveBeenCalledTimes(2);
    for (const call of mocked_save.mock.calls) {
      const shares = call[3];

      expect(shares.map((share) => share.code_verifier)).toEqual(
        await Promise.all(
          codes.map(async (code, index) =>
            derive_code_verifier(
              await hash_recovery_code(code),
              shares[index].verifier_salt as string,
            ),
          ),
        ),
      );
    }
    expect(on_saved).toHaveBeenCalledTimes(1);
  });

  it("saves required codes for a master key vault that does not declare its format", async () => {
    vi.useRealTimers();
    mocked_save.mockImplementation(async (...args) => {
      const options = args[4] as { vault_format?: number };

      return (options.vault_format ?? 1) < 2
        ? ({
            error: "client upgrade required",
            status: 409,
            server_code: "CLIENT_UPGRADE_REQUIRED",
          } as never)
        : ({ data: { success: true } } as never);
    });

    const { vault_format: _omitted, ...undeclared } = vault_fixture;

    vi.mocked(read_latest_vault).mockImplementation(async () => ({
      vault: { ...undeclared, recovery_codes: OLDER_CODES } as never,
      vault_sha256: "sha",
      encrypted_vault: "stored-vault",
      vault_nonce: "stored-nonce",
    }));

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(mocked_save.mock.calls[0][4]).toMatchObject({ vault_format: 2 });
    expect(on_saved).toHaveBeenCalledTimes(1);
    expect(mocked_store_vault).toHaveBeenCalledWith(
      expect.objectContaining({ vault_format: 2 }),
      expect.any(String),
      "user-1",
    );
  });

  it("sends the format the server stores when the vault names none", async () => {
    vi.useRealTimers();

    const {
      vault_format: _omitted,
      data_kek: _no_kek,
      ...bare
    } = vault_fixture;

    vi.mocked(read_latest_vault).mockImplementation(async () => ({
      vault: { ...bare, recovery_codes: OLDER_CODES } as never,
      vault_sha256: "sha",
      encrypted_vault: "stored-vault",
      vault_nonce: "stored-nonce",
      server_vault_format: 2,
    }));

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save.mock.calls[0][4]).toMatchObject({ vault_format: 2 });
  });

  it("stops at once and offers Not now when the server refuses the vault format", async () => {
    vi.useRealTimers();
    mocked_save.mockResolvedValue({
      error: "client upgrade required",
      status: 409,
      server_code: "CLIENT_UPGRADE_REQUIRED",
    } as never);

    await open_required_codes();
    await confirm_codes_saved();
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => has_button("common.not_now"));

    expect(mocked_save).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain("errors.client_upgrade_required");
    expect(on_saved).not.toHaveBeenCalled();
    expect(mocked_store_vault).not.toHaveBeenCalled();
  });

  it("does not replace again when the account already has current codes", async () => {
    vi.useRealTimers();

    const current = ["ASTER-AAAA-BBBB-CCCC-DDDD"];

    await open_required_codes();
    await confirm_codes_saved();
    vi.mocked(read_latest_vault).mockResolvedValueOnce({
      vault: { ...vault_fixture, recovery_codes: current },
      vault_sha256: "sha",
      encrypted_vault: "server-vault",
      vault_nonce: "server-nonce",
    } as never);
    await wait_for_password_step();
    await submit_password(REQUIRED_ACTION);
    await wait_until(() => on_close.mock.calls.length === 1);

    expect(mocked_save).not.toHaveBeenCalled();
    expect(on_saved).toHaveBeenCalledTimes(1);
    expect(mocked_store_vault).toHaveBeenCalledWith(
      expect.objectContaining({ recovery_codes: current }),
      expect.any(String),
      "user-1",
    );
    expect(vi.mocked(store_encrypted_vault)).toHaveBeenCalledWith(
      "user-1",
      "server-vault",
      "server-nonce",
    );
  });

  it("keeps the optional flow cancelable", () => {
    render_modal({ has_codes: true, mode: "regenerate" });

    expect(has_button("common.cancel")).toBe(true);
    expect(container.textContent).not.toContain(
      "common.recovery_codes_refresh_title",
    );
  });

  const VECTOR_PASSWORD = "correct horse battery staple";
  const VECTOR_SALT = "AwoRGB8mLTQ7QklQV15lbHN6gYiPlp2kq7K5wMfO1dw=";
  const VECTOR_V1 = "XnL6tFV3TRwDPvUgnnpmj5DRZ1eIsfjyarnjpTeizpI=";
  const VECTOR_V2 = "lt7cv+lGceHuBtBcJAY2A+isJA4gKnKKIDpxk0j9Skk=";

  async function open_totp_step(
    salt = btoa("0123456789abcdef0123456789abcdef"),
  ) {
    mocked_get.mockResolvedValue({
      data: { salt, totp_required: true, kdf_version: 2 },
    } as never);
    render_modal();
    await submit_password(
      "settings.recovery_codes_regenerate",
      VECTOR_PASSWORD,
    );
    await wait_until(
      () => container.querySelector("#codes-totp-code") !== null,
    );

    return container.querySelector("#codes-totp-code") as HTMLInputElement;
  }

  async function submit_totp(input: HTMLInputElement, value: string) {
    set_input(input, value);
    await act(async () => {
      find_button("settings.recovery_codes_regenerate").click();
    });
  }

  it("sends the same v2 proof that sign-in derives", async () => {
    vi.useRealTimers();
    mocked_get.mockResolvedValue({
      data: { salt: VECTOR_SALT, totp_required: false, kdf_version: 2 },
    } as never);
    render_modal();

    await submit_password(
      "settings.recovery_codes_regenerate",
      VECTOR_PASSWORD,
    );
    await wait_until(() => mocked_step_up.mock.calls.length === 1);

    const sign_in_proof = await derive_sign_in_proof(
      VECTOR_PASSWORD,
      Uint8Array.from(atob(VECTOR_SALT), (c) => c.charCodeAt(0)),
      2,
      "vector-user-hash",
    );

    clear_pending_login_enrollment();

    expect(sign_in_proof).toBe(VECTOR_V2);
    expect(mocked_step_up.mock.calls[0][0]).toBe(sign_in_proof);
  });

  it("sends the v1 proof when the account has no v2 hash", async () => {
    vi.useRealTimers();
    mocked_get.mockResolvedValue({
      data: { salt: VECTOR_SALT, totp_required: false },
    } as never);
    render_modal();

    await submit_password(
      "settings.recovery_codes_regenerate",
      VECTOR_PASSWORD,
    );
    await wait_until(() => mocked_step_up.mock.calls.length === 1);

    expect(mocked_step_up.mock.calls[0][0]).toBe(VECTOR_V1);
  });

  it("says the authenticator code was wrong, not the password", async () => {
    vi.useRealTimers();
    mocked_step_up.mockResolvedValue({
      error: "Invalid verification code",
      code: "VALIDATION_ERROR",
      status: 400,
      server_code: "INVALID_TWO_FACTOR_CODE",
    } as never);
    const totp_input = await open_totp_step();

    await submit_totp(totp_input, "123456");
    await wait_until(() =>
      (container.textContent ?? "").includes("settings.invalid_2fa_code"),
    );

    expect(container.textContent).not.toContain(
      "settings.incorrect_password_error",
    );
    expect(
      (container.querySelector("#codes-totp-code") as HTMLInputElement).value,
    ).toBe("");
    expect(mocked_save).not.toHaveBeenCalled();
  });

  it("asks to wait for a new code when the code was already used", async () => {
    vi.useRealTimers();
    mocked_step_up.mockResolvedValue({
      error: "That code was already used.",
      code: "VALIDATION_ERROR",
      status: 400,
      server_code: "TOTP_CODE_REPLAYED",
    } as never);
    const totp_input = await open_totp_step();

    await submit_totp(totp_input, "123456");
    await wait_until(() =>
      (container.textContent ?? "").includes("auth.two_fa_code_already_used"),
    );

    expect(mocked_save).not.toHaveBeenCalled();
  });

  it("still says the password was wrong when it was", async () => {
    vi.useRealTimers();
    mocked_step_up.mockResolvedValue({
      error: "Invalid credentials",
      code: "UNAUTHORIZED",
      status: 401,
      server_code: "INVALID_CREDENTIALS",
    } as never);
    const totp_input = await open_totp_step();

    await submit_totp(totp_input, "123456");
    await wait_until(() =>
      (container.textContent ?? "").includes(
        "settings.incorrect_password_error",
      ),
    );

    expect(container.textContent).not.toContain("settings.invalid_2fa_code");
  });

  it("keeps all six digits of a pasted code with a space", async () => {
    vi.useRealTimers();
    const totp_input = await open_totp_step();

    await submit_totp(totp_input, "123 456");
    await wait_until(() => mocked_save.mock.calls.length === 1);

    expect(mocked_step_up).toHaveBeenCalledWith(
      expect.any(String),
      "123456",
      undefined,
    );
  });

  it("does not send a code shorter than six digits", async () => {
    vi.useRealTimers();
    const totp_input = await open_totp_step();

    await submit_totp(totp_input, "12345");
    await wait_until(() =>
      (container.textContent ?? "").includes("settings.please_enter_2fa_code"),
    );

    expect(mocked_step_up).not.toHaveBeenCalled();
  });
});
