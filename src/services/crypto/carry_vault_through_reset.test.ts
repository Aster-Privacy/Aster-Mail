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

import type { EncryptedVault } from "./key_manager_core";

import { describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock("../api/recovery", () => ({
  list_inactive_key_sets: vi.fn(),
  fetch_inactive_key_set: vi.fn(),
  unlock_inactive_key_sets_with_code: vi.fn(),
  consume_inactive_key_set: vi.fn(),
  save_recovery_backup: vi.fn(),
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => null,
}));

import { array_to_base64, base64_to_array } from "./base64";
import { carry_vault_through_reset } from "./carry_vault_through_reset";
import { decrypt_vault, encrypt_vault } from "./key_manager";
import { generate_identity_keypair } from "./key_manager_pgp_keygen";
import {
  MASTER_KEY_VAULT_FORMAT,
  STORAGE_KDF_VERSION_LEGACY,
  STORAGE_KDF_VERSION_STRETCHED,
  derive_encryption_key_from_passphrase,
} from "./memory_key_store";
import { generate_ratchet_keys } from "./ratchet_keys";
import { retired_storage_kek_id } from "./retired_storage_keks";

const OLD_PASSWORD = "Old-Passw0rd-for-carry";
const NEW_PASSWORD = "New-Passw0rd-after-reset";
const LONG_TEST = { timeout: 120000 };

async function identity_for(password: string): Promise<string> {
  const keypair = await generate_identity_keypair(
    "carry",
    "carry@example.test",
    password,
  );

  return keypair.secret_key;
}

async function ratchet_fields(): Promise<Partial<EncryptedVault>> {
  const generated = await generate_ratchet_keys();

  if (!generated) throw new Error("ratchet key generation failed");

  return {
    ratchet_identity_key: generated.identity_jwk,
    ratchet_identity_public: generated.identity_public,
    ratchet_signed_prekey: generated.signed_prekey_jwk,
    ratchet_signed_prekey_public: generated.signed_prekey_public,
  };
}

async function fresh_vault_for(password: string): Promise<EncryptedVault> {
  return {
    identity_key: await identity_for(password),
    previous_keys: [],
    signed_prekey: "new-spk-public",
    signed_prekey_private: "new-spk-private",
    recovery_codes: ["NEWCODE-1"],
    data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
    vault_format: MASTER_KEY_VAULT_FORMAT,
    mk_created_at: "2026-10-02T00:00:00.000Z",
  };
}

async function opens_with(
  armored: string,
  passphrase: string,
): Promise<boolean> {
  const key = await openpgp.readPrivateKey({ armoredKey: armored });

  try {
    await openpgp.decryptKey({ privateKey: key, passphrase });

    return true;
  } catch {
    return false;
  }
}

function keks_of(vault: EncryptedVault): string[] {
  return (vault.legacy_keks ?? []).map((entry) => entry.k);
}

describe("carry_vault_through_reset", () => {
  it("carries the retired storage key hashes forward", LONG_TEST, async () => {
    const old_vault: EncryptedVault = {
      identity_key: await identity_for(OLD_PASSWORD),
      previous_keys: [],
      signed_prekey: "old-spk",
      signed_prekey_private: "old-spk-private",
      recovery_codes: ["OLDCODE-1"],
      data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
      data_kek_random: true,
      vault_format: MASTER_KEY_VAULT_FORMAT,
      kdf_version: STORAGE_KDF_VERSION_STRETCHED,
      retired_storage_key_hashes: ["retired-hash-one", "retired-hash-two"],
    };

    const carried = await carry_vault_through_reset(
      old_vault,
      OLD_PASSWORD,
      await fresh_vault_for(NEW_PASSWORD),
      NEW_PASSWORD,
    );

    expect(carried.retired_storage_key_hashes).toEqual([
      "retired-hash-one",
      "retired-hash-two",
    ]);
  });

  it(
    "keeps a random master key and relocks the identity key under the new password",
    LONG_TEST,
    async () => {
      const old_identity = await identity_for(OLD_PASSWORD);
      const old_kek = array_to_base64(
        crypto.getRandomValues(new Uint8Array(32)),
      );
      const old_legacy = array_to_base64(
        crypto.getRandomValues(new Uint8Array(32)),
      );
      const old_vault: EncryptedVault = {
        identity_key: old_identity,
        previous_keys: [],
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: ["OLDCODE-1"],
        data_kek: old_kek,
        data_kek_random: true,
        legacy_keks: [{ k: old_legacy, added_at: "2026-01-01T00:00:00.000Z" }],
        vault_format: MASTER_KEY_VAULT_FORMAT,
        kdf_version: STORAGE_KDF_VERSION_STRETCHED,
        mk_created_at: "2026-01-01T00:00:00.000Z",
        ...(await ratchet_fields()),
      };
      const fresh = await fresh_vault_for(NEW_PASSWORD);

      const carried = await carry_vault_through_reset(
        old_vault,
        OLD_PASSWORD,
        fresh,
        NEW_PASSWORD,
      );

      expect(carried.data_kek).toBe(old_kek);
      expect(carried.mk_created_at).toBe(old_vault.mk_created_at);
      expect(carried.identity_key).toBe(fresh.identity_key);
      expect(carried.recovery_codes).toEqual(fresh.recovery_codes);
      expect(carried.previous_keys).toHaveLength(1);
      expect(await opens_with(carried.previous_keys![0], NEW_PASSWORD)).toBe(
        true,
      );
      expect(await opens_with(carried.previous_keys![0], OLD_PASSWORD)).toBe(
        false,
      );
      expect(carried.legacy_identity_keys).toContain(old_identity);

      const keks = keks_of(carried);
      const stretched = array_to_base64(
        await derive_encryption_key_from_passphrase(
          new TextEncoder().encode(OLD_PASSWORD),
          STORAGE_KDF_VERSION_STRETCHED,
        ),
      );
      const legacy = array_to_base64(
        await derive_encryption_key_from_passphrase(
          new TextEncoder().encode(OLD_PASSWORD),
          STORAGE_KDF_VERSION_LEGACY,
        ),
      );

      expect(keks).toContain(old_legacy);
      expect(keks).toContain(stretched);
      expect(keks).toContain(legacy);
      expect(keks).not.toContain(old_kek);
      expect(new Set(keks).size).toBe(keks.length);
      expect(carried.ratchet_previous_keys).toHaveLength(1);
      expect(carried.ratchet_previous_keys![0].ratchet_identity_public).toBe(
        old_vault.ratchet_identity_public,
      );

      const sealed = await encrypt_vault(carried, NEW_PASSWORD);
      const reopened = await decrypt_vault(
        sealed.encrypted_vault,
        sealed.vault_nonce,
        NEW_PASSWORD,
      );

      expect(reopened.data_kek).toBe(old_kek);
      expect(reopened.data_kek_random).toBe(true);
      expect(base64_to_array(reopened.data_kek!)).toHaveLength(32);
    },
  );

  it(
    "keeps every storage key when the old vault already holds a long list",
    LONG_TEST,
    async () => {
      const held = Array.from({ length: 64 }, () =>
        array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
      );
      const old_vault: EncryptedVault = {
        identity_key: await identity_for(OLD_PASSWORD),
        previous_keys: [],
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: ["OLDCODE-1"],
        data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
        data_kek_random: true,
        legacy_keks: held.map((k) => ({
          k,
          added_at: "2026-01-01T00:00:00.000Z",
        })),
        vault_format: MASTER_KEY_VAULT_FORMAT,
        kdf_version: STORAGE_KDF_VERSION_STRETCHED,
      };

      const carried = await carry_vault_through_reset(
        old_vault,
        OLD_PASSWORD,
        await fresh_vault_for(NEW_PASSWORD),
        NEW_PASSWORD,
      );
      const keks = keks_of(carried);

      for (const k of held) expect(keks).toContain(k);

      for (const version of [
        STORAGE_KDF_VERSION_STRETCHED,
        STORAGE_KDF_VERSION_LEGACY,
      ]) {
        expect(keks).toContain(
          array_to_base64(
            await derive_encryption_key_from_passphrase(
              new TextEncoder().encode(OLD_PASSWORD),
              version,
            ),
          ),
        );
      }

      expect(new Set(keks).size).toBe(keks.length);
    },
  );

  it(
    "replaces a password-derived master key with a random one",
    LONG_TEST,
    async () => {
      const promoted = array_to_base64(
        await derive_encryption_key_from_passphrase(
          new TextEncoder().encode(OLD_PASSWORD),
          STORAGE_KDF_VERSION_LEGACY,
        ),
      );
      const old_vault: EncryptedVault = {
        identity_key: await identity_for(OLD_PASSWORD),
        previous_keys: [],
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: ["OLDCODE-1"],
        data_kek: promoted,
        vault_format: MASTER_KEY_VAULT_FORMAT,
        mk_created_at: "2026-01-01T00:00:00.000Z",
      };
      const fresh = await fresh_vault_for(NEW_PASSWORD);

      const carried = await carry_vault_through_reset(
        old_vault,
        OLD_PASSWORD,
        fresh,
        NEW_PASSWORD,
      );

      expect(carried.data_kek).not.toBe(promoted);
      expect(base64_to_array(carried.data_kek!)).toHaveLength(32);
      expect(carried.data_kek_random).toBe(true);
      expect(carried.vault_format).toBe(MASTER_KEY_VAULT_FORMAT);
      expect(keks_of(carried)).toContain(promoted);
      expect(keks_of(carried)).not.toContain(carried.data_kek);
      expect(carried.storage_rekey?.state).toBe("pending");
      expect(carried.storage_rekey?.prior_keys).toContain(promoted);
      expect(carried.pending_retire_kek_ids).toContain(
        retired_storage_kek_id(base64_to_array(promoted)),
      );
      expect(carried.pending_retire_kek_ids).not.toContain(
        retired_storage_kek_id(base64_to_array(carried.data_kek!)),
      );
    },
  );

  it(
    "absorbs a format 1 vault's password keys without taking its data key",
    LONG_TEST,
    async () => {
      const old_vault: EncryptedVault = {
        identity_key: await identity_for(OLD_PASSWORD),
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: ["OLDCODE-1"],
        vault_format: 1,
      };
      const fresh = await fresh_vault_for(NEW_PASSWORD);

      const carried = await carry_vault_through_reset(
        old_vault,
        OLD_PASSWORD,
        fresh,
        NEW_PASSWORD,
      );

      const legacy = array_to_base64(
        await derive_encryption_key_from_passphrase(
          new TextEncoder().encode(OLD_PASSWORD),
          STORAGE_KDF_VERSION_LEGACY,
        ),
      );

      expect(carried.data_kek).not.toBe(legacy);
      expect(base64_to_array(carried.data_kek!)).toHaveLength(32);
      expect(carried.data_kek_random).toBe(true);
      expect(carried.vault_format).toBe(MASTER_KEY_VAULT_FORMAT);
      expect(keks_of(carried)).toContain(legacy);
      expect(keks_of(carried).length).toBeGreaterThan(0);
      expect(carried.previous_keys).toHaveLength(1);
    },
  );

  it(
    "leaves keys locked under an unknown password out of previous_keys",
    LONG_TEST,
    async () => {
      const stranger = await identity_for("some-other-password");
      const old_vault: EncryptedVault = {
        identity_key: await identity_for(OLD_PASSWORD),
        previous_keys: [stranger],
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: [],
        data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
        vault_format: MASTER_KEY_VAULT_FORMAT,
      };
      const fresh = await fresh_vault_for(NEW_PASSWORD);

      const carried = await carry_vault_through_reset(
        old_vault,
        OLD_PASSWORD,
        fresh,
        NEW_PASSWORD,
      );

      expect(carried.previous_keys).toHaveLength(1);
      expect(carried.legacy_identity_keys).toContain(stranger);
    },
  );

  it(
    "carries the prekey seal key and its migration state",
    LONG_TEST,
    async () => {
      const seal_key = array_to_base64(
        crypto.getRandomValues(new Uint8Array(32)),
      );
      const old_vault: EncryptedVault = {
        identity_key: await identity_for(OLD_PASSWORD),
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: [],
        prekey_seal_key: seal_key,
        prekey_seal_migrated: true,
      };
      const fresh = await fresh_vault_for(NEW_PASSWORD);

      const carried = await carry_vault_through_reset(
        old_vault,
        OLD_PASSWORD,
        fresh,
        NEW_PASSWORD,
      );

      expect(carried.prekey_seal_key).toBe(seal_key);
      expect(carried.prekey_seal_migrated).toBe(true);
    },
  );

  it(
    "carries the escrow seed together with its format",
    LONG_TEST,
    async () => {
      const base: EncryptedVault = {
        identity_key: await identity_for(OLD_PASSWORD),
        signed_prekey: "old-spk",
        signed_prekey_private: "old-spk-private",
        recovery_codes: [],
        data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
        vault_format: MASTER_KEY_VAULT_FORMAT,
        escrow_seed: "c2VlZA==",
      };
      const fresh = await fresh_vault_for(NEW_PASSWORD);

      const marked = await carry_vault_through_reset(
        { ...base, escrow_format: 2 },
        OLD_PASSWORD,
        { ...fresh, escrow_format: 2 },
        NEW_PASSWORD,
      );
      const unmarked = await carry_vault_through_reset(
        base,
        OLD_PASSWORD,
        { ...fresh, escrow_format: 2 },
        NEW_PASSWORD,
      );

      expect(marked.escrow_seed).toBe("c2VlZA==");
      expect(marked.escrow_format).toBe(2);
      expect(unmarked.escrow_seed).toBe("c2VlZA==");
      expect(unmarked.escrow_format).toBeUndefined();
    },
  );

  it("keeps the folder pins of the old vault", LONG_TEST, async () => {
    const base: EncryptedVault = {
      identity_key: await identity_for(OLD_PASSWORD),
      signed_prekey: "old-spk",
      signed_prekey_private: "old-spk-private",
      recovery_codes: [],
      data_kek: array_to_base64(crypto.getRandomValues(new Uint8Array(32))),
      vault_format: MASTER_KEY_VAULT_FORMAT,
      folder_pins: {
        "folder-a": { key: "digest-a", current: true },
        "folder-b": { key: "digest-b", current: false },
      },
    };
    const fresh = await fresh_vault_for(NEW_PASSWORD);

    const carried = await carry_vault_through_reset(
      base,
      OLD_PASSWORD,
      { ...fresh, folder_pins: { "folder-c": { key: "digest-c", current: true } } },
      NEW_PASSWORD,
    );

    expect(carried.folder_pins).toEqual({
      "folder-a": { key: "digest-a", current: true },
      "folder-b": { key: "digest-b", current: false },
      "folder-c": { key: "digest-c", current: true },
    });
  });

  it(
    "keeps storage keys that still have items to move",
    LONG_TEST,
    async () => {
      const unswept = array_to_base64(
        crypto.getRandomValues(new Uint8Array(32)),
      );
      const carried = await carry_vault_through_reset(
        {
          identity_key: await identity_for(OLD_PASSWORD),
          signed_prekey: "old-spk",
          signed_prekey_private: "old-spk-private",
          recovery_codes: [],
          unswept_server_known_keks: [unswept],
        },
        OLD_PASSWORD,
        await fresh_vault_for(NEW_PASSWORD),
        NEW_PASSWORD,
      );

      expect(carried.unswept_server_known_keks).toEqual([unswept]);
      expect(keks_of(carried)).not.toContain(unswept);
    },
  );
});
