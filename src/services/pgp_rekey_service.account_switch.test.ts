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
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  on_sync: () => undefined as void,
  on_generate: () => undefined as void,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({
    identity_key: "identity",
    previous_keys: [],
  }),
  get_raw_passphrase_from_memory: () => "passphrase",
  get_vault_owner_id: () => h.vault_owner,
  store_vault_in_memory: async () => undefined,
  MASTER_KEY_VAULT_FORMAT: 3,
}));

vi.mock("@/services/crypto/gated_vault_write", () => ({
  begin_gated_vault_write: (owner: string) => ({
    refused: () => h.vault_owner !== owner,
    adopt: async () => h.vault_owner === owner,
  }),
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: <T>(run: () => Promise<T>) => run(),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: async () => {
    h.on_sync();

    return { status: "current" };
  },
}));

vi.mock("@/services/crypto/ratchet_manager", () => ({
  upload_prekey_bundle: async () => true,
}));

vi.mock("@/services/crypto/key_manager", () => ({
  generate_identity_keypair: async () => {
    h.on_generate();

    return { public_key: "public", secret_key: "secret", fingerprint: "AB" };
  },
  prepare_pgp_key_data: async () => ({ fingerprint: "AB" }),
  encrypt_vault: async () => ({ encrypted_vault: "sealed", vault_nonce: "n" }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get: async () => ({ code: "NOT_FOUND" }) },
}));

vi.mock("@/services/api/key_rotation", () => ({
  update_vault: (...args: unknown[]) => h.save(...args),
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

const { rekey_pgp_if_needed } = await import("./pgp_rekey_service");
const { register_key_publish_prompt } =
  await import("./crypto/key_publish_step_up");

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("identity key renewal across an account switch", () => {
  beforeEach(() => {
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true, fingerprint: "AB" } });
    h.save.mockReset();
    h.save.mockResolvedValue({ success: true });
    h.on_sync = () => undefined;
    h.on_generate = () => undefined;
    return_to_first_account();
  });

  it("publishes for the account that started the renewal", async () => {
    expect(await rekey_pgp_if_needed("user-a@example.com", "Test")).toBe(true);
    expect(h.save.mock.calls[0][3]).toBe("user-a");
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("saves and sends nothing when the account switches during the sync", async () => {
    h.on_sync = switch_account;

    expect(await rekey_pgp_if_needed("user-a@example.com", "Test")).toBe(false);
    expect(h.save).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();
  });

  it("saves and sends nothing when the account switches during key generation", async () => {
    h.on_generate = switch_account;

    expect(await rekey_pgp_if_needed("user-a@example.com", "Test")).toBe(false);
    expect(h.save).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();

    h.on_generate = () => undefined;
    return_to_first_account();

    expect(await rekey_pgp_if_needed("user-a@example.com", "Test")).toBe(true);
  });

  it("skips a waiting renewal that belongs to another account", async () => {
    h.send.mockResolvedValueOnce({ code: "INVALID_CREDENTIALS", error: "no" });

    expect(await rekey_pgp_if_needed("user-a@example.com", "Test")).toBe(false);

    switch_account();
    h.save.mockClear();
    h.send.mockClear();

    const unregister = register_key_publish_prompt(async () => undefined);

    await new Promise((resolve) => setTimeout(resolve, 50));
    unregister();

    expect(h.save).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();
  });
});
