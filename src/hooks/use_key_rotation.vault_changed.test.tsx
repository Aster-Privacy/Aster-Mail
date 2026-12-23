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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  t: (key: string) => key,
  auth: {
    user: { id: "account-a", email: "me@astermail.org" },
    is_authenticated: true,
    has_keys: true,
  },
  preferences: { key_history_limit: 5 },
  vault: { identity_key: "identity" },
  sync: vi.fn(),
  rotate: vi.fn(),
  adopt: vi.fn(),
  persist: vi.fn(),
  repair: vi.fn(),
  status: vi.fn(),
  vault_owner: "account-a",
  session_user: "account-a",
  pending: false,
  raw_passphrase: null as string | null,
}));

vi.mock("@/contexts/auth_context", () => ({ use_auth: () => mocks.auth }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: mocks.t }) }));
vi.mock("@/services/key_rotation_service", () => ({
  check_rotation_needed: vi.fn(),
  has_pending_identity_rotation: () => mocks.pending,
  perform_key_rotation: mocks.rotate,
  verify_vault_password: async () => true,
  VAULT_CHANGED_CODE: "VAULT_CHANGED",
}));
vi.mock("@/services/api/key_rotation", () => ({
  get_identity_key_status: mocks.status,
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => mocks.vault,
  get_raw_passphrase_from_memory: () => mocks.raw_passphrase,
  get_vault_owner_id: () => mocks.vault_owner,
}));
vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => mocks.session_user,
}));
vi.mock("@/contexts/auth/session_passphrase", () => ({
  store_encrypted_vault: vi.fn(),
}));
vi.mock("@/services/crypto/gated_vault_write", () => ({
  begin_gated_vault_write: () => ({
    adopt: mocks.adopt,
    persist: mocks.persist,
  }),
}));
vi.mock("@/services/crypto/session_password_access", () => ({
  session_password_needed: () => false,
  with_session_password: vi.fn(),
}));
vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: (run: () => Promise<unknown>) => run(),
}));
vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: mocks.sync,
}));
vi.mock("@/services/crypto/rotation_history", () => ({
  plan_rotation_history: () => ({ removed_key_count: 0 }),
}));
vi.mock("@/services/crypto/ensure_pgp_key_published", () => ({
  ensure_pgp_key_published: async () => undefined,
}));
vi.mock("@/services/crypto/identity_republish", () => ({
  repair_identity_key: mocks.repair,
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/services/rotation_failure", () => ({
  classify_rotation_failure: () => null,
  rotation_failure_i18n_key: () => null,
}));
vi.mock("@/utils/user_facing_error", () => ({
  user_facing_error: (_error: unknown, fallback: string) => fallback,
}));

import { use_key_rotation } from "./use_key_rotation";

let root: Root;
let hook: ReturnType<typeof use_key_rotation>;

function Probe() {
  hook = use_key_rotation({ auto_check: false });

  return null;
}

async function rotate(): Promise<string | null> {
  let message: string | null = null;

  await act(async () => {
    message = await hook.perform_rotation("password");
  });

  return message;
}

function use_account(account_id: string): void {
  mocks.vault_owner = account_id;
  mocks.session_user = account_id;
}

describe("key rotation against a changed vault", () => {
  beforeEach(async () => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    mocks.sync.mockReset();
    mocks.rotate.mockReset();
    mocks.adopt.mockReset();
    mocks.persist.mockReset();
    mocks.repair.mockReset();
    mocks.status.mockReset();
    mocks.status.mockResolvedValue({
      data: { current_public_key: "server-key" },
    });
    mocks.pending = false;
    mocks.raw_passphrase = null;
    use_account("account-a");
    root = createRoot(document.createElement("div"));
    await act(async () => root.render(<Probe />));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
  });

  it("stops before rotating when the server vault cannot be verified", async () => {
    mocks.sync.mockResolvedValue({ status: "unverified" });

    expect(await rotate()).toBe("common.failed_to_rotate_keys");
    expect(mocks.rotate).not.toHaveBeenCalled();
    expect(mocks.adopt).not.toHaveBeenCalled();
    expect(mocks.persist).not.toHaveBeenCalled();
  });

  it("syncs again and retries once when the vault changed", async () => {
    mocks.sync
      .mockResolvedValueOnce({ status: "current", vault_sha256: "first" })
      .mockResolvedValueOnce({ status: "adopted", vault_sha256: "second" });
    mocks.rotate
      .mockResolvedValueOnce({
        success: false,
        error: "vault_changed",
        error_code: "VAULT_CHANGED",
      })
      .mockResolvedValueOnce({
        success: true,
        new_vault: { identity_key: "rotated" },
      });

    expect(await rotate()).toBeNull();
    expect(mocks.rotate.mock.calls.map((call) => call[6])).toEqual([
      "first",
      "second",
    ]);
    expect(mocks.adopt).toHaveBeenCalledTimes(1);
  });

  it("does not rotate a vault that belongs to another account", async () => {
    mocks.vault_owner = "account-b";
    mocks.sync.mockResolvedValue({ status: "current", vault_sha256: "first" });
    mocks.rotate.mockResolvedValue({ success: false, error: "stopped" });

    expect(await rotate()).toBe("common.session_expired_login");
    expect(mocks.sync).not.toHaveBeenCalled();
    expect(mocks.rotate).not.toHaveBeenCalled();
  });

  it("does not rotate when the account switches during the sync", async () => {
    mocks.sync.mockImplementation(async () => {
      use_account("account-b");

      return { status: "current", vault_sha256: "first" };
    });
    mocks.rotate.mockResolvedValue({ success: false, error: "stopped" });

    expect(await rotate()).toBe("common.failed_to_rotate_keys");
    expect(mocks.rotate).not.toHaveBeenCalled();
    expect(mocks.adopt).not.toHaveBeenCalled();
  });

  it("does not repair when the account switches before the last retry", async () => {
    mocks.sync.mockResolvedValue({ status: "current", vault_sha256: "first" });
    mocks.rotate.mockResolvedValue({
      success: false,
      error: "stale",
      error_code: "STALE_KEY_VAULT",
    });
    mocks.status.mockImplementation(async () => {
      if (mocks.rotate.mock.calls.length === 2) use_account("account-b");

      return { data: { current_public_key: "server-key" } };
    });

    expect(await rotate()).toBe("common.session_expired_login");
    expect(mocks.rotate).toHaveBeenCalledTimes(2);
    expect(mocks.repair).not.toHaveBeenCalled();
  });

  it("repairs and retries for the account that started the rotation", async () => {
    mocks.sync.mockResolvedValue({ status: "current", vault_sha256: "first" });
    mocks.rotate.mockResolvedValue({
      success: false,
      error: "stale",
      error_code: "STALE_KEY_VAULT",
    });
    mocks.repair.mockResolvedValue("repaired");

    await rotate();

    expect(mocks.repair).toHaveBeenCalledTimes(1);
    expect(mocks.repair.mock.calls[0][3]).toBe("account-a");
    expect(mocks.rotate).toHaveBeenCalledTimes(3);
  });

  it("runs a waiting rotation again after an account switch stopped it", async () => {
    mocks.pending = true;
    mocks.raw_passphrase = "password";
    mocks.rotate.mockResolvedValue({ success: false, error: "stopped" });
    mocks.sync.mockImplementationOnce(async () => {
      use_account("account-b");

      return { status: "current", vault_sha256: "first" };
    });
    await act(async () => root.unmount());
    root = createRoot(document.createElement("div"));
    await act(async () => root.render(<Probe />));
    expect(mocks.sync).toHaveBeenCalledTimes(1);

    use_account("account-a");
    mocks.sync.mockResolvedValue({ status: "current", vault_sha256: "first" });
    await act(async () => root.unmount());
    root = createRoot(document.createElement("div"));
    await act(async () => root.render(<Probe />));

    expect(mocks.sync).toHaveBeenCalledTimes(2);
  });

  it("tries a waiting rotation again after a failure", async () => {
    vi.useFakeTimers();

    try {
      mocks.pending = true;
      mocks.raw_passphrase = "password";
      mocks.sync.mockResolvedValue({
        status: "current",
        vault_sha256: "first",
      });
      mocks.rotate
        .mockResolvedValueOnce({ success: false, error: "offline" })
        .mockImplementationOnce(async () => {
          mocks.pending = false;

          return { success: true, new_vault: { identity_key: "rotated" } };
        });
      await act(async () => root.unmount());
      root = createRoot(document.createElement("div"));
      await act(async () => root.render(<Probe />));
      expect(mocks.rotate).toHaveBeenCalledTimes(1);

      await act(async () => vi.advanceTimersByTimeAsync(30_000));
      expect(mocks.rotate).toHaveBeenCalledTimes(2);
      expect(mocks.adopt).toHaveBeenCalledTimes(1);

      await act(async () => vi.advanceTimersByTimeAsync(600_000));
      expect(mocks.rotate).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });
});
