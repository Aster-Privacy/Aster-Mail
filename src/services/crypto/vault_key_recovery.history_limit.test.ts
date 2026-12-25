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
  vault: null as unknown,
  preferences: null as { key_history_limit?: number } | null,
  update_vault: vi.fn(),
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  decrypt_vault: vi.fn(),
  derive_public_keys_from_private: async (keys: string[]) =>
    keys.map((key) => `public-${key}`),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_vault: async (vault: unknown) => ({
    encrypted_vault: JSON.stringify(vault),
    vault_nonce: "nonce",
  }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "shared-password",
  get_vault_owner_id: () => "user-1",
  MASTER_KEY_VAULT_FORMAT: 2,
  on_keys_ready: () => () => undefined,
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: (fn: () => Promise<unknown>) => fn(),
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_vault_history: vi.fn(),
  update_vault: (...args: unknown[]) => h.update_vault(...args),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-1" } }),
  get_current_account_id: async () => "user-1",
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => h.preferences,
}));

vi.mock("@/services/crypto/identity_key_materials", () => ({
  private_key_unlocks: async () => true,
  missing_same_key_texts: async () => [],
  with_legacy_identity_texts: (vault: object) => vault,
}));

import { merge_recovered_keys_into_vault } from "./vault_key_recovery";

beforeEach(() => {
  h.vault = {
    identity_key: "current",
    previous_keys: [],
    signed_prekey: "spk",
    signed_prekey_private: "spk-private",
    recovery_codes: [],
    vault_format: 2,
  };
  h.preferences = null;
  h.update_vault.mockReset().mockResolvedValue({ success: true });
});

describe("saving recovered keys", () => {
  it("adds nothing back when the user limits how many earlier keys are kept", async () => {
    h.preferences = { key_history_limit: 3 };

    expect(await merge_recovered_keys_into_vault(["earlier"])).toBe(false);
    expect(h.update_vault).not.toHaveBeenCalled();
  });

  for (const preferences of [null, {}, { key_history_limit: 0 }]) {
    it(`saves them with preferences ${JSON.stringify(preferences)}`, async () => {
      h.preferences = preferences;

      expect(await merge_recovered_keys_into_vault(["earlier"])).toBe(true);
      expect(h.update_vault).toHaveBeenCalledTimes(1);
      expect(JSON.parse(h.update_vault.mock.calls[0][0]).previous_keys).toEqual(
        ["earlier"],
      );
    });
  }
});
