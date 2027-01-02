//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  owner: null as string | null,
  account: null as string | null,
  passphrase: "shared-password",
  on_account_read: null as null | (() => void),
  on_history: null as null | (() => void),
  on_encrypt: null as null | (() => void),
  update_vault: vi.fn(),
  get_vault_history: vi.fn(),
  decrypt_vault: vi.fn(),
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  decrypt_vault: (...args: unknown[]) => h.decrypt_vault(...args),
  derive_public_keys_from_private: async (keys: string[]) =>
    keys.map((key) => `public-${key}`),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_vault: async (vault: unknown) => {
    h.on_encrypt?.();

    return { encrypted_vault: JSON.stringify(vault), vault_nonce: "nonce" };
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => h.passphrase,
  get_vault_owner_id: () => h.owner,
  MASTER_KEY_VAULT_FORMAT: 2,
  on_keys_ready: () => () => undefined,
  on_vault_cleared: () => () => undefined,
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: (fn: () => Promise<unknown>) => fn(),
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_vault_history: () => h.get_vault_history(),
  update_vault: (...args: unknown[]) => h.update_vault(...args),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => {
    h.on_account_read?.();

    return h.account ? { user: { id: h.account } } : null;
  },
  get_current_account_id: async () => h.account,
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => null,
}));

vi.mock("@/services/crypto/identity_key_materials", () => ({
  private_key_unlocks: async () => true,
  missing_same_key_texts: async () => ["earlier-text"],
  with_legacy_identity_texts: (vault: object, texts: string[]) => ({
    ...vault,
    legacy_identity_keys: texts,
  }),
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readPrivateKey: async ({ armoredKey }: { armoredKey: string }) => ({
      getFingerprint: () => armoredKey,
    }),
  }),
}));

import {
  merge_recovered_keys_into_vault,
  recover_identity_texts_from_history_locked,
  recover_pgp_keys_from_history_locked,
  recover_ratchet_keys_from_history_locked,
  recover_storage_keys_from_history_locked,
  reset_pgp_key_recovery_state,
  reset_ratchet_key_recovery_state,
} from "./vault_key_recovery";

const KEY_HEADER = "-----BEGIN PGP PRIVATE KEY BLOCK-----\n";
const FIRST = "user-1";
const SECOND = "user-2";

function vault_with(name: string) {
  return {
    identity_key: `${KEY_HEADER}${name}-identity`,
    previous_keys: [],
    signed_prekey: "spk",
    signed_prekey_private: "spk-private",
    recovery_codes: [],
    vault_format: 2,
    data_kek: btoa(`${name}-storage-key`.padEnd(32, "0")),
    ratchet_identity_key: `${name}-ratchet-private`,
    ratchet_identity_public: `${name}-ratchet-public`,
    ratchet_signed_prekey: "ratchet-spk",
    ratchet_signed_prekey_public: "ratchet-spk-public",
  };
}

function switch_account(): void {
  h.vault = vault_with("second");
  h.owner = SECOND;
  h.account = SECOND;
}

function switch_back(): void {
  h.vault = vault_with("first");
  h.owner = FIRST;
  h.account = FIRST;
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  reset_ratchet_key_recovery_state();
  reset_pgp_key_recovery_state();
  h.on_account_read = null;
  h.on_history = null;
  h.on_encrypt = null;
  switch_back();
  h.get_vault_history.mockImplementation(async () => {
    h.on_history?.();

    return {
      data: { entries: [{ encrypted_vault: "archived", vault_nonce: "n" }] },
    };
  });
  h.decrypt_vault.mockImplementation(async (blob: string) =>
    blob === "archived" ? vault_with("archived") : JSON.parse(blob),
  );
  h.update_vault.mockResolvedValue({ success: true });
});

const recoveries: [string, () => Promise<unknown>][] = [
  ["message keys", () => recover_ratchet_keys_from_history_locked()],
  ["identity keys", () => recover_pgp_keys_from_history_locked()],
  ["identity texts", () => recover_identity_texts_from_history_locked()],
  ["storage keys", () => recover_storage_keys_from_history_locked()],
  [
    "shared keys",
    () => merge_recovered_keys_into_vault([`${KEY_HEADER}archived-identity`]),
  ],
];

describe("vault recovery across an account change", () => {
  for (const [name, recover] of recoveries) {
    it(`saves ${name} for the account that owns the vault`, async () => {
      await recover();

      expect(h.update_vault).toHaveBeenCalledTimes(1);
      expect(h.update_vault.mock.calls[0][3]).toBe(FIRST);
    });

    it(`saves no ${name} when the account changes before the owner is read`, async () => {
      h.on_account_read = () => {
        h.on_account_read = null;
        switch_account();
      };

      await recover();

      expect(h.update_vault).not.toHaveBeenCalled();
    });
  }

  it("gives unsaved identity keys only to the account they belong to", async () => {
    h.update_vault.mockResolvedValue({ success: false });

    const kept = await recover_pgp_keys_from_history_locked();

    expect(kept?.previous_keys).toEqual([`${KEY_HEADER}archived-identity`]);

    switch_account();
    h.get_vault_history.mockResolvedValue({ data: { entries: [] } });

    expect(await recover_pgp_keys_from_history_locked()).toBeNull();

    switch_back();

    expect(await recover_pgp_keys_from_history_locked()).toBeNull();
  });

  it("keeps no unsaved identity keys when the account changes while saving", async () => {
    h.update_vault.mockImplementation(async () => {
      switch_account();

      return { success: false };
    });

    expect(await recover_pgp_keys_from_history_locked()).toBeNull();

    h.get_vault_history.mockResolvedValue({ data: { entries: [] } });

    expect(await recover_pgp_keys_from_history_locked()).toBeNull();
  });

  it("saves no shared keys when the account changes while sealing", async () => {
    h.on_encrypt = switch_account;

    expect(
      await merge_recovered_keys_into_vault([`${KEY_HEADER}archived-identity`]),
    ).toBe(false);
    expect(h.update_vault).not.toHaveBeenCalled();
  });

  for (const [name, recover] of recoveries.slice(0, 2)) {
    it(`tries ${name} again after the account changes and returns`, async () => {
      h.on_history = switch_account;
      h.decrypt_vault.mockRejectedValueOnce(new Error("locked"));

      expect(await recover()).toBeNull();

      h.on_history = null;
      switch_back();

      expect(await recover()).not.toBeNull();
      expect(h.update_vault).toHaveBeenCalledTimes(1);
    });
  }
});
