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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  send: vi.fn(),
  save: vi.fn(),
  labels: vi.fn(),
  bundle: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  on_sync: () => undefined as void,
  locked: false,
  vault: { identity_key: "" } as { identity_key: string },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => h.vault,
  get_raw_passphrase_from_memory: () => "passphrase",
  get_vault_owner_id: () => h.vault_owner,
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: async <T>(run: () => Promise<T>) => {
    h.locked = true;
    try {
      return await run();
    } finally {
      h.locked = false;
    }
  },
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: async () => {
    h.on_sync();

    return { status: "current" };
  },
}));

vi.mock("@/services/crypto/ratchet_manager", () => ({
  upload_prekey_bundle: (...args: unknown[]) => h.bundle(...args),
}));

vi.mock("@/services/labels/ensure_defaults", () => ({
  ensure_default_labels: (...args: unknown[]) => h.labels(...args),
}));

vi.mock("@/services/api/key_rotation", () => ({
  update_vault: async (...args: unknown[]) => {
    const saved = await h.save(...args);

    h.vault = args[5] as { identity_key: string };

    return saved;
  },
  republish_pgp_key: (...args: unknown[]) => h.send(...args),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.session_user,
  get_current_account: async () =>
    h.session_user
      ? {
          user: {
            id: h.session_user,
            email: `${h.session_user}@example.com`,
            display_name: h.session_user,
          },
        }
      : null,
}));

const { register_key_publish_prompt } = await import("./key_publish_step_up");
const { install_missing_identity_key } =
  await import("./install_missing_identity_key");

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("identity key install across an account switch", () => {
  beforeEach(() => {
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true } });
    h.save.mockReset();
    h.save.mockResolvedValue({ success: true });
    h.labels.mockReset();
    h.labels.mockResolvedValue(undefined);
    h.bundle.mockReset();
    h.bundle.mockResolvedValue(true);
    h.on_sync = () => undefined;
    h.vault = { identity_key: "" };
    return_to_first_account();
  });

  it("installs for the account that started the check", async () => {
    expect(
      await install_missing_identity_key("user-a@example.com", "Test"),
    ).toBe(true);
    expect(h.save.mock.calls[0][3]).toBe("user-a");
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("saves and sends nothing when the account switches during the sync", async () => {
    h.on_sync = switch_account;

    expect(
      await install_missing_identity_key("user-a@example.com", "Test"),
    ).toBe(false);
    expect(h.save).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();

    h.on_sync = () => undefined;
    return_to_first_account();

    expect(
      await install_missing_identity_key("user-a@example.com", "Test"),
    ).toBe(true);
  });

  it("sends nothing when the account switches during the save", async () => {
    h.save.mockImplementationOnce(async () => {
      switch_account();

      return { success: true };
    });

    expect(
      await install_missing_identity_key("user-a@example.com", "Test"),
    ).toBe(false);
    expect(h.send).not.toHaveBeenCalled();
    expect(h.labels).not.toHaveBeenCalled();
  });

  it("asks for the password after the vault lock is released", async () => {
    h.send.mockImplementation(async (_key: unknown, proof?: unknown) =>
      proof
        ? { data: { success: true } }
        : { error: "refused", code: "STEP_UP_REQUIRED" },
    );
    const locked_while_asking: boolean[] = [];
    const unregister = register_key_publish_prompt(async (_purpose, submit) => {
      locked_while_asking.push(h.locked);
      await submit({ password_hash: "hash" });
    });

    expect(
      await install_missing_identity_key("user-a@example.com", "Test"),
    ).toBe(true);
    expect(locked_while_asking).toEqual([false]);
    expect(h.send).toHaveBeenCalledTimes(2);
    expect(h.save).toHaveBeenCalledTimes(1);
    expect(h.bundle).toHaveBeenCalledTimes(1);
    expect(h.bundle.mock.calls[0][0]).toBe(h.vault);
    unregister();
  });

  it("uploads the bundle of the newest vault", async () => {
    const newer = { identity_key: "newer" };

    h.send.mockImplementation(async () => {
      h.vault = newer;

      return { data: { success: true } };
    });

    await install_missing_identity_key("user-a@example.com", "Test");
    expect(h.bundle.mock.calls[0][0]).toBe(newer);
  });
});
