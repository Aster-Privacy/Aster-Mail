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

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import * as openpgp from "openpgp";

import {
  add_account,
  get_all_accounts,
  logout_all,
} from "@/services/account_manager";
import {
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
} from "@/services/crypto/recovery_backup_floor";
import { reseal_recovery_vault } from "@/services/crypto/recovery_vault_reseal";
import { wipe_all_storage } from "@/services/crypto/secure_storage";
import {
  forget_vault_ownership,
  is_rolled_back_vault,
  pin_vault_generation,
  read_vault_generation_pin,
} from "@/services/crypto/vault_generation";

const USER_ID = "11111111-2222-4333-8444-555555555555";
const ADDRESS = "person@example.test";
const PASSPHRASE = "Before-Reset-Passw0rd-7";
const SAVED_NUMBER = 9;
const SERVED_NUMBER = 6;
const WRITE_COUNT = 3;
const LONG_TEST = 120000;

let unlocked = "";
let locked = "";

function vault_at(vault_generation: number): EncryptedVault {
  return {
    identity_key: locked,
    previous_keys: [],
    signed_prekey: "prekey",
    signed_prekey_private: "",
    recovery_codes: [],
    data_kek: "storage-key",
    data_kek_random: true,
    vault_generation,
    vault_generation_ready: true,
  } as unknown as EncryptedVault;
}

async function reset_here(write_count = WRITE_COUNT): Promise<EncryptedVault> {
  const { vault } = await reseal_recovery_vault(
    vault_at(SERVED_NUMBER),
    new Map([[locked, unlocked]]),
    "After-Reset-Passw0rd-7",
    null,
    write_count,
    ADDRESS,
  );

  return vault;
}

async function signed_out_by_server(): Promise<void> {
  await logout_all();
  await wipe_all_storage({ keep_vault_history: () => true });
  forget_vault_ownership();
}

beforeEach(async () => {
  localStorage.clear();
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "person", email: ADDRESS }],
    format: "armored",
  });

  unlocked = privateKey;
  locked = (
    await openpgp.encryptKey({
      privateKey: await openpgp.readPrivateKey({ armoredKey: privateKey }),
      passphrase: PASSPHRASE,
    })
  ).armor();
  await add_account({
    id: USER_ID,
    email: ADDRESS,
    username: "person",
  } as never);
  pin_vault_generation(USER_ID, vault_at(SAVED_NUMBER));
  localStorage.removeItem(`astermail_vault_key_record_${USER_ID}`);
  forget_vault_ownership();
}, LONG_TEST);

afterEach(async () => {
  await logout_all();
  localStorage.clear();
});

describe("second reset on a device that refuses the served vault", () => {
  it(
    "opens while the account is still listed",
    async () => {
      expect((await get_all_accounts()).length).toBe(1);
      expect(is_rolled_back_vault(USER_ID, vault_at(SERVED_NUMBER))).toBe(true);

      const vault = await reset_here();

      expect(vault.vault_generation).toBe(SAVED_NUMBER + 1);
      expect(is_rolled_back_vault(USER_ID, vault)).toBe(false);
    },
    LONG_TEST,
  );

  it(
    "opens after the server ended the session",
    async () => {
      await signed_out_by_server();
      expect((await get_all_accounts()).length).toBe(0);
      expect(read_vault_generation_pin(USER_ID)).toBe(SAVED_NUMBER);

      const vault = await reset_here();

      expect(vault.vault_generation).toBe(SAVED_NUMBER + 1);
      expect(is_rolled_back_vault(USER_ID, vault)).toBe(false);
    },
    LONG_TEST,
  );

  it(
    "opens on another device that saved a higher number",
    async () => {
      const vault = await reset_here();

      localStorage.clear();
      forget_vault_ownership();
      pin_vault_generation(USER_ID, vault_at(SAVED_NUMBER + 5));
      localStorage.removeItem(`astermail_vault_key_record_${USER_ID}`);
      forget_vault_ownership();

      expect(is_rolled_back_vault(USER_ID, vault)).toBe(false);
    },
    LONG_TEST,
  );

  it(
    "opens everywhere when the server count is above every number",
    async () => {
      await signed_out_by_server();
      const vault = await reset_here(SAVED_NUMBER + 20);

      expect(is_rolled_back_vault(USER_ID, vault)).toBe(false);
    },
    LONG_TEST,
  );

  it(
    "keeps the backup number this device saw after the session ended",
    async () => {
      raise_recovery_backup_floor(USER_ID, 4);
      await signed_out_by_server();

      expect(read_recovery_backup_floor(USER_ID)).toBe(4);
    },
    LONG_TEST,
  );
});
