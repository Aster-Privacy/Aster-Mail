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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const store_spy = vi.hoisted(() => vi.fn(async () => undefined));
const decrypt_spy = vi.hoisted(() => vi.fn());

vi.mock("@/services/crypto/key_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/crypto/key_manager")>()),
  decrypt_vault: decrypt_spy,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  store_vault_in_memory: store_spy,
  has_vault_in_memory: () => false,
  has_vault_in_memory_for: () => false,
}));

vi.mock("@/services/crypto/mk_adoption", () => ({
  adopt_master_key_if_needed: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/storage_rotation/background", () => ({
  prepare_storage_key_gate: vi.fn(),
  run_storage_key_maintenance: vi.fn(async () => "idle"),
}));

vi.mock("@/services/crypto/auto_rekey", () => ({
  auto_rekey_if_needed: vi.fn(async () => false),
  reset_rekey_flag: vi.fn(),
}));

vi.mock("@/services/crypto/recovery_reencrypt", () => ({
  check_and_run_recovery_reencryption: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/ensure_pgp_key_published", () => ({
  ensure_pgp_key_published: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => {
    throw new Error("not in this test");
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/encrypted_storage")
  >()),
  rewrap_legacy_entries: vi.fn(async () => undefined),
}));

import { decrypt_vault_with_lock } from "./vault_decryption";

import {
  forget_open_generation,
  is_rolled_back_vault,
  needs_higher_vault_generation,
  next_vault_generation,
  pin_vault_generation,
  read_vault_generation_pin,
} from "@/services/crypto/vault_generation";

const USER_ID = "user-reset-elsewhere";
const SAVED_NUMBER = 9;
const BACKUP_NUMBER = 6;
const RESET_COUNT = 12;
const LONG_TEST = 120000;

async function new_identity(): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "identity", email: "identity@example.test" }],
    format: "armored",
  });

  return privateKey;
}

async function locked_with(key: string, passphrase: string): Promise<string> {
  const locked = await openpgp.encryptKey({
    privateKey: await openpgp.readPrivateKey({ armoredKey: key }),
    passphrase,
  });

  return locked.armor();
}

function vault_with(
  identity_key: string,
  vault_generation: number,
): EncryptedVault {
  return {
    identity_key,
    signed_prekey: "prekey",
    signed_prekey_private: "prekey-private",
    recovery_codes: [],
    previous_keys: [],
    ratchet_identity_key: "ratchet-identity",
    ratchet_identity_public: "ratchet-identity-public",
    ratchet_signed_prekey: "ratchet-prekey",
    ratchet_signed_prekey_public: "ratchet-prekey-public",
    ratchet_pq_identity_seed: "ratchet-pq-seed",
    ratchet_pq_identity_public: "ratchet-pq-public",
    data_kek: "storage-key",
    data_kek_random: true,
    legacy_keks: [{ k: "older-storage-key", added_at: "2026-01-01" }],
    vault_generation,
    vault_generation_ready: true,
  } as unknown as EncryptedVault;
}

async function open_reset_vault(vault: EncryptedVault) {
  forget_open_generation(USER_ID);
  decrypt_spy.mockResolvedValue(vault);

  return decrypt_vault_with_lock(
    "sealed",
    "nonce",
    "new-passphrase",
    USER_ID,
    RESET_COUNT,
  );
}

beforeEach(() => {
  store_spy.mockClear();
  decrypt_spy.mockReset();
});

afterEach(() => {
  localStorage.clear();
});

describe("vault written by a reset on another device", () => {
  it(
    "opens with a lower number when it holds every key this device saw",
    async () => {
      const identity = await new_identity();
      const before = await locked_with(identity, "old-passphrase");
      const after = await locked_with(identity, "new-passphrase");

      pin_vault_generation(USER_ID, vault_with(before, SAVED_NUMBER));

      const reset = {
        ...vault_with(after, BACKUP_NUMBER),
        legacy_identity_keys: [before],
      } as EncryptedVault;

      await expect(open_reset_vault(reset)).resolves.toMatchObject({
        identity_key: after,
      });
      expect(store_spy).toHaveBeenCalledTimes(1);
      expect(read_vault_generation_pin(USER_ID)).toBeGreaterThanOrEqual(
        SAVED_NUMBER,
      );
    },
    LONG_TEST,
  );

  it(
    "opens with a lower number when the reset replaced the identity and kept the old one",
    async () => {
      const before = await locked_with(await new_identity(), "old-passphrase");
      const after = await locked_with(await new_identity(), "new-passphrase");

      pin_vault_generation(USER_ID, vault_with(before, SAVED_NUMBER));

      const reset = {
        ...vault_with(after, BACKUP_NUMBER),
        previous_keys: [before],
      } as EncryptedVault;

      await expect(open_reset_vault(reset)).resolves.toMatchObject({
        identity_key: after,
      });
      expect(store_spy).toHaveBeenCalledTimes(1);
      expect(read_vault_generation_pin(USER_ID)).toBeGreaterThanOrEqual(
        SAVED_NUMBER,
      );
    },
    LONG_TEST,
  );

  it.each<[string, Partial<EncryptedVault>]>([
    ["identity", { ratchet_identity_key: "newer" }],
    ["signed prekey", { ratchet_signed_prekey: "newer" }],
    ["pq identity", { ratchet_pq_identity_public: "newer" }],
    ["storage key", { data_kek: "newer" }],
    [
      "older storage key",
      { legacy_keks: [{ k: "another-key", added_at: "2026-02-01" }] },
    ],
    [
      "earlier key set",
      {
        ratchet_previous_keys: [
          {
            ratchet_identity_key: "earlier",
            ratchet_identity_public: "earlier-public",
            ratchet_signed_prekey: "earlier-prekey",
            ratchet_signed_prekey_public: "earlier-prekey-public",
          },
        ],
      },
    ],
  ])(
    "stays closed when the %s this device saw is missing",
    async (_, newer) => {
      const identity = await new_identity();
      const before = await locked_with(identity, "old-passphrase");
      const after = await locked_with(identity, "new-passphrase");

      pin_vault_generation(USER_ID, {
        ...vault_with(before, SAVED_NUMBER),
        ...newer,
      } as EncryptedVault);

      await expect(
        open_reset_vault({
          ...vault_with(after, BACKUP_NUMBER),
          legacy_identity_keys: [before],
        } as EncryptedVault),
      ).rejects.toThrow("vault_rolled_back");
      expect(store_spy).not.toHaveBeenCalled();
      expect(read_vault_generation_pin(USER_ID)).toBe(SAVED_NUMBER);
    },
    LONG_TEST,
  );

  it(
    "stays closed when the earlier identity is missing",
    async () => {
      const identity = await new_identity();
      const before = await locked_with(identity, "old-passphrase");
      const earlier = await locked_with(await new_identity(), "old-passphrase");

      pin_vault_generation(USER_ID, {
        ...vault_with(before, SAVED_NUMBER),
        previous_keys: [earlier],
      } as EncryptedVault);

      await expect(
        open_reset_vault({
          ...vault_with(
            await locked_with(identity, "new-passphrase"),
            BACKUP_NUMBER,
          ),
          legacy_identity_keys: [before],
        } as EncryptedVault),
      ).rejects.toThrow("vault_rolled_back");
    },
    LONG_TEST,
  );

  it(
    "stays closed when this device kept no list of keys",
    async () => {
      const identity = await new_identity();
      const before = await locked_with(identity, "old-passphrase");

      pin_vault_generation(USER_ID, vault_with(before, SAVED_NUMBER));
      localStorage.removeItem(`astermail_vault_key_record_${USER_ID}`);

      await expect(
        open_reset_vault(vault_with(before, BACKUP_NUMBER)),
      ).rejects.toThrow("vault_rolled_back");
    },
    LONG_TEST,
  );

  it(
    "keeps the saved number and asks for a higher one",
    async () => {
      const identity = await locked_with(
        await new_identity(),
        "new-passphrase",
      );

      pin_vault_generation(USER_ID, vault_with(identity, SAVED_NUMBER));
      forget_open_generation(USER_ID);

      const older = vault_with(identity, BACKUP_NUMBER);

      expect(is_rolled_back_vault(USER_ID, older)).toBe(false);
      pin_vault_generation(USER_ID, older);

      expect(read_vault_generation_pin(USER_ID)).toBe(SAVED_NUMBER);
      expect(needs_higher_vault_generation(USER_ID)).toBe(true);
      expect(next_vault_generation(USER_ID, older)).toBe(SAVED_NUMBER + 1);
      expect(is_rolled_back_vault(USER_ID, older)).toBe(false);

      pin_vault_generation(USER_ID, vault_with(identity, SAVED_NUMBER + 1));
      expect(needs_higher_vault_generation(USER_ID)).toBe(false);
    },
    LONG_TEST,
  );

  it(
    "refuses a lower number while a newer vault is open",
    async () => {
      const identity = await locked_with(await new_identity(), "passphrase");

      pin_vault_generation(USER_ID, vault_with(identity, SAVED_NUMBER));

      expect(
        is_rolled_back_vault(USER_ID, vault_with(identity, BACKUP_NUMBER)),
      ).toBe(true);
    },
    LONG_TEST,
  );

  it(
    "keeps no readable key in the saved list",
    async () => {
      const identity = await locked_with(await new_identity(), "passphrase");

      pin_vault_generation(USER_ID, vault_with(identity, SAVED_NUMBER));

      const saved =
        localStorage.getItem(`astermail_vault_key_record_${USER_ID}`) ?? "";

      expect(saved.length).toBeGreaterThan(0);
      for (const text of ["storage-key", "ratchet", "pgp", "PGP"]) {
        expect(saved).not.toContain(text);
      }
    },
    LONG_TEST,
  );
});
