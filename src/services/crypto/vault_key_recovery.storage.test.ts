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

const decrypt_vault = vi.fn();
const encrypt_vault = vi.fn();
const get_vault_history = vi.fn();
const update_vault = vi.fn();
const get_vault_from_memory = vi.fn();
const get_passphrase_from_memory = vi.fn();
const get_current_account = vi.fn();
const local_store = new Map<string, string>();
const keys_ready_callbacks: (() => void)[] = [];

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  decrypt_vault: (...args: unknown[]) => decrypt_vault(...args),
  derive_public_keys_from_private: () => Promise.resolve([]),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_vault: (...args: unknown[]) => encrypt_vault(...args),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => get_vault_from_memory(),
  get_passphrase_from_memory: () => get_passphrase_from_memory(),
  MASTER_KEY_VAULT_FORMAT: 2,
  on_keys_ready: (callback: () => void) => {
    keys_ready_callbacks.push(callback);

    return () => undefined;
  },
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: (fn: () => Promise<unknown>) => fn(),
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_vault_history: () => get_vault_history(),
  update_vault: (...args: unknown[]) => update_vault(...args),
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: () => get_current_account(),
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => null,
}));

vi.mock("@/lib/safe_storage", () => ({
  safe_local_get: (key: string) => local_store.get(key) ?? null,
  safe_local_set: (key: string, value: string) => {
    local_store.set(key, value);
  },
}));

import {
  recover_storage_keys_from_history,
  start_storage_key_recovery,
} from "./vault_key_recovery";
import { array_to_base64 } from "./base64";

const PASSWORD = "current-password";
const PREVIOUS = "previous-password";

function random_key(): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(32)));
}

function vault_with(data_kek: string, legacy: string[] = []) {
  return {
    identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_private: "prekey-private",
    recovery_codes: [],
    vault_format: 2,
    data_kek,
    legacy_keks: legacy.map((k) => ({ k, added_at: "2026-12-01T00:00:00Z" })),
  };
}

function history_of(...entries: { vault: object; password: string }[]) {
  get_vault_history.mockResolvedValue({
    data: {
      entries: entries.map((_entry, index) => ({
        encrypted_vault: `history-${index}`,
        vault_nonce: `nonce-${index}`,
      })),
    },
  });
  decrypt_vault.mockImplementation(
    async (encrypted: string, _nonce: string, password: string) => {
      const entry = entries[Number(encrypted.split("-")[1])];

      if (!entry || entry.password !== password) throw new Error("locked");

      return entry.vault;
    },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  local_store.clear();
  keys_ready_callbacks.length = 0;
  get_passphrase_from_memory.mockReturnValue(PASSWORD);
  get_current_account.mockResolvedValue({ user: { id: "user-1" } });
  encrypt_vault.mockResolvedValue({
    encrypted_vault: "sealed",
    vault_nonce: "nonce",
  });
  update_vault.mockResolvedValue({ success: true });
});

describe("recover_storage_keys_from_history", () => {
  it("restores a storage key that still has items to move", async () => {
    const current_key = random_key();
    const unswept = random_key();

    get_vault_from_memory.mockReturnValue(vault_with(current_key));
    history_of({
      vault: {
        ...vault_with(current_key),
        unswept_server_known_keks: [unswept],
      },
      password: PASSWORD,
    });

    expect((await recover_storage_keys_from_history()).complete).toBe(true);
    expect(update_vault.mock.calls[0][5].unswept_server_known_keks).toEqual([
      unswept,
    ]);
  });

  it("restores the storage key a stale vault write dropped", async () => {
    const stale_key = random_key();
    const current_key = random_key();

    get_vault_from_memory.mockReturnValue(vault_with(stale_key));
    history_of({
      vault: vault_with(current_key, [stale_key]),
      password: PASSWORD,
    });

    const outcome = await recover_storage_keys_from_history();

    expect(outcome).toEqual({ recovered: 1, complete: true });
    const written = update_vault.mock.calls[0][5];

    expect(written.data_kek).toBe(stale_key);
    expect(written.legacy_keks.map((entry: { k: string }) => entry.k)).toEqual(
      [current_key],
    );
  });

  it("opens history sealed with the previous password", async () => {
    const stale_key = random_key();
    const current_key = random_key();

    get_vault_from_memory.mockReturnValue(vault_with(stale_key));
    history_of({ vault: vault_with(current_key), password: PREVIOUS });

    expect((await recover_storage_keys_from_history()).recovered).toBe(0);
    expect(update_vault).not.toHaveBeenCalled();

    const outcome = await recover_storage_keys_from_history(PREVIOUS);

    expect(outcome.recovered).toBe(1);
    expect(update_vault).toHaveBeenCalledTimes(1);
  });

  it("writes nothing when the vault already holds every key", async () => {
    const key = random_key();

    get_vault_from_memory.mockReturnValue(vault_with(key));
    history_of({ vault: vault_with(key), password: PASSWORD });

    expect(await recover_storage_keys_from_history()).toEqual({
      recovered: 0,
      complete: true,
    });
    expect(update_vault).not.toHaveBeenCalled();
  });

  it("scans once per account when keys become ready", async () => {
    const stale_key = random_key();
    const current_key = random_key();

    get_vault_from_memory.mockReturnValue(vault_with(stale_key));
    history_of({ vault: vault_with(current_key), password: PASSWORD });

    start_storage_key_recovery();
    for (const callback of keys_ready_callbacks) callback();
    await vi.waitFor(() => expect(update_vault).toHaveBeenCalledTimes(1));

    for (const callback of keys_ready_callbacks) callback();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(update_vault).toHaveBeenCalledTimes(1);
  });
});
