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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  send: vi.fn(),
  save: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  vaults: {} as Record<string, { identity_key: string }>,
  on_sync: () => undefined as void,
  on_encrypt: () => undefined as void,
  on_prepare: () => undefined as void,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vaults[h.vault_owner ?? ""] ?? null,
  get_raw_passphrase_from_memory: () => "passphrase",
  get_vault_owner_id: () => h.vault_owner,
  MASTER_KEY_VAULT_FORMAT: 3,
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

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_vault: async () => {
    h.on_encrypt();

    return { encrypted_vault: "sealed", vault_nonce: "n" };
  },
  prepare_pgp_key_data: async (keys: { public_key: string }) => {
    h.on_prepare();

    return { public_key_armored: keys.public_key };
  },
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

const {
  ensure_published_key_has_account_addresses,
  republish_identity_with_new_address,
} = await import("./pgp_uid_service");

let published_a = "";

async function make_key(email: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "Test", email }],
    passphrase: "passphrase",
    format: "armored",
  });
}

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("address publish across an account switch", () => {
  beforeAll(async () => {
    const first = await make_key("user-a@example.com");
    const second = await make_key("user-b@example.com");

    published_a = first.publicKey;
    h.vaults = {
      "user-a": { identity_key: first.privateKey },
      "user-b": { identity_key: second.privateKey },
    };
  });

  beforeEach(() => {
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true } });
    h.save.mockReset();
    h.save.mockResolvedValue({ success: true });
    h.on_sync = () => undefined;
    h.on_encrypt = () => undefined;
    h.on_prepare = () => undefined;
    return_to_first_account();
  });

  it("publishes for the account that started the update", async () => {
    expect(
      await republish_identity_with_new_address("new-a@example.com", "Test"),
    ).toBe(true);
    expect(h.save.mock.calls[0][3]).toBe("user-a");
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("saves and sends nothing when the account switches during the sync", async () => {
    h.on_sync = switch_account;

    expect(
      await republish_identity_with_new_address("new-a@example.com", "Test"),
    ).toBe(false);
    expect(h.save).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();
  });

  it("sends nothing when the account switches during the save", async () => {
    h.save.mockImplementationOnce(async () => {
      switch_account();

      return { success: true };
    });

    expect(
      await republish_identity_with_new_address("new-a@example.com", "Test"),
    ).toBe(false);
    expect(h.send).not.toHaveBeenCalled();
  });

  it("saves nothing when the account switches while the vault is sealed", async () => {
    h.on_encrypt = switch_account;

    expect(
      await republish_identity_with_new_address("new-a@example.com", "Test"),
    ).toBe(false);
    expect(h.save).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();
  });

  it("sends nothing when the account switches right before the publish", async () => {
    h.on_prepare = switch_account;

    expect(
      await republish_identity_with_new_address("new-a@example.com", "Test"),
    ).toBe(false);
    expect(h.save).toHaveBeenCalledTimes(1);
    expect(h.send).not.toHaveBeenCalled();
  });

  it("updates the address on the next check after a stopped one", async () => {
    h.on_sync = switch_account;

    expect(
      await ensure_published_key_has_account_addresses(
        published_a,
        "extra-a@example.com",
        "Test",
      ),
    ).toBe("failed");
    expect(h.send).not.toHaveBeenCalled();

    h.on_sync = () => undefined;
    return_to_first_account();

    expect(
      await ensure_published_key_has_account_addresses(
        published_a,
        "extra-a@example.com",
        "Test",
      ),
    ).toBe("updated");
    expect(h.send).toHaveBeenCalledTimes(1);
  });
});
