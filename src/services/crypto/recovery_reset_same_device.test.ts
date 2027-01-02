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
import reset_numbers from "@/services/crypto/__fixtures__/reset_number_vectors.json";
import { erase_account_contact_history } from "@/services/crypto/account_contact_history";
import {
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
} from "@/services/crypto/recovery_backup_floor";
import {
  encrypt_vault_backup,
  generate_recovery_key,
  open_recovery_backup,
} from "@/services/crypto/recovery_key";
import { reseal_recovery_vault } from "@/services/crypto/recovery_vault_reseal";
import { wipe_all_storage } from "@/services/crypto/secure_storage";
import {
  forget_vault_ownership,
  is_rolled_back_vault,
  pin_vault_generation,
  read_vault_generation_pin,
} from "@/services/crypto/vault_generation";
import {
  record_has_format,
  with_format_retired,
} from "@/services/format_retirement/record";

const USER_ID = "11111111-2222-4333-8444-555555555555";
const ADDRESS = "person@example.test";
const PASSPHRASE = "Before-Reset-Passw0rd-7";
const SAVED_NUMBER = 9;
const SERVED_NUMBER = 6;
const WRITE_COUNT = 3;
const STEP = reset_numbers.step;
const OTHER_ID = "66666666-7777-4888-8999-aaaaaaaaaaaa";
const RECORD_KEY = `astermail_vault_key_record_${USER_ID}`;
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

async function reset_here({
  write_count = WRITE_COUNT,
  backup = vault_at(SERVED_NUMBER),
  backup_user_id = null as string | null,
} = {}): Promise<EncryptedVault> {
  const { vault } = await reseal_recovery_vault(
    backup,
    new Map([[locked, unlocked]]),
    "After-Reset-Passw0rd-7",
    null,
    write_count,
    ADDRESS,
    backup_user_id,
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
  localStorage.removeItem(RECORD_KEY);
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

      expect(vault.vault_generation).toBe(SAVED_NUMBER + STEP);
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

      expect(vault.vault_generation).toBe(SAVED_NUMBER + STEP);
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
      pin_vault_generation(USER_ID, vault_at(SAVED_NUMBER + 500));
      localStorage.removeItem(RECORD_KEY);
      forget_vault_ownership();

      expect(is_rolled_back_vault(USER_ID, vault)).toBe(false);
    },
    LONG_TEST,
  );

  it.each([true, false])(
    "uses this account's number next to another one, named in the backup: %s",
    async (named) => {
      await signed_out_by_server();
      pin_vault_generation(OTHER_ID, {
        ...vault_at(4000),
        identity_key: "another identity",
      });
      forget_vault_ownership();

      const vault = await reset_here({
        backup_user_id: named ? USER_ID : null,
      });

      expect(vault.vault_generation).toBe(SAVED_NUMBER + STEP);
    },
    LONG_TEST,
  );

  it(
    "keeps the saved markers in the new vault",
    async () => {
      pin_vault_generation(USER_ID, {
        ...vault_at(SAVED_NUMBER),
        prekey_seal_key: "newer key",
        prekey_seal_migrated: true,
        retired_storage_kek_ids: ["retired"],
        format_retirements: with_format_retired(
          vault_at(SAVED_NUMBER),
          "inbound_plaintext",
          1,
          0,
        ),
      });
      await signed_out_by_server();

      const vault = await reset_here();

      expect(vault.retired_storage_kek_ids).toEqual(["retired"]);
      expect(record_has_format(vault, "inbound_plaintext")).toBe(true);
      expect(vault.prekey_seal_migrated).toBeUndefined();
    },
    LONG_TEST,
  );

  it(
    "uses the highest number when two accounts have the address",
    async () => {
      await add_account({
        id: OTHER_ID,
        email: ADDRESS,
        username: "person",
      } as never);
      await add_account({
        id: USER_ID,
        email: ADDRESS,
        username: "person",
      } as never);
      pin_vault_generation(OTHER_ID, vault_at(4));

      for (const backup_user_id of [OTHER_ID, USER_ID, null]) {
        const vault = await reset_here({ backup_user_id });

        expect(vault.vault_generation).toBe(SAVED_NUMBER + STEP);
      }
    },
    LONG_TEST,
  );

  it(
    "takes only the number from an account with other keys",
    async () => {
      await logout_all();
      localStorage.clear();
      forget_vault_ownership();
      pin_vault_generation(OTHER_ID, {
        ...vault_at(40),
        identity_key: "another identity",
        data_kek: "another storage key",
        retired_storage_kek_ids: ["retired elsewhere"],
      });

      const vault = await reset_here();

      expect(vault.vault_generation).toBe(40 + STEP);
      expect(vault.retired_storage_kek_ids).toBeUndefined();
    },
    LONG_TEST,
  );

  it(
    "resets without markers this vault can't read",
    async () => {
      pin_vault_generation(USER_ID, {
        ...vault_at(SAVED_NUMBER),
        data_kek: "another storage key",
        retired_storage_kek_ids: ["retired"],
      });

      const vault = await reset_here();

      expect(vault.vault_generation).toBe(SAVED_NUMBER + STEP);
      expect(vault.retired_storage_kek_ids).toBeUndefined();
    },
    LONG_TEST,
  );
});

describe("recovery backup after the server ended the session", () => {
  const seen = 4;

  async function backup_at(generation: number, key: Uint8Array) {
    return encrypt_vault_backup(vault_at(SERVED_NUMBER), key, {
      user_id: USER_ID,
      generation,
    });
  }

  it.each([null, USER_ID])(
    "refuses a lower number and opens the current one, listed as: %s",
    async (listed_id) => {
      const key = generate_recovery_key();
      const older = await backup_at(seen - 1, key);

      raise_recovery_backup_floor(USER_ID, seen);
      await signed_out_by_server();

      for (const accepted of [false, true]) {
        await expect(
          open_recovery_backup(older, key, listed_id, accepted),
        ).rejects.toMatchObject({
          name: "RecoveryBackupOlderError",
          can_continue: false,
        });
      }
      await expect(
        open_recovery_backup(await backup_at(seen, key), key, listed_id),
      ).resolves.toMatchObject({ user_id: USER_ID, generation: seen });
    },
    LONG_TEST,
  );

  it(
    "asks about an unnumbered backup from an older app",
    async () => {
      const key = generate_recovery_key();
      const unnumbered = await encrypt_vault_backup(
        vault_at(SAVED_NUMBER),
        key,
      );

      raise_recovery_backup_floor(USER_ID, seen);

      await expect(
        open_recovery_backup(unnumbered, key, USER_ID),
      ).rejects.toMatchObject({ can_continue: true });
      await expect(
        open_recovery_backup(unnumbered, key, USER_ID, true),
      ).resolves.toMatchObject({ user_id: USER_ID, generation: 0 });
    },
    LONG_TEST,
  );

  it("saves the number from the vault a device signs in with", () => {
    const signed_in = {
      ...vault_at(SAVED_NUMBER),
      recovery_backup_generation: seen,
    };

    pin_vault_generation(USER_ID, signed_in);
    expect(read_recovery_backup_floor(USER_ID)).toBe(seen);

    pin_vault_generation(USER_ID, {
      ...signed_in,
      vault_generation: SAVED_NUMBER + 1,
      recovery_backup_generation: seen - 1,
    });
    expect(read_recovery_backup_floor(USER_ID)).toBe(seen);

    pin_vault_generation(USER_ID, {
      ...signed_in,
      vault_generation: SERVED_NUMBER,
      recovery_backup_generation: seen + 1,
    });
    expect(read_recovery_backup_floor(USER_ID)).toBe(seen);

    pin_vault_generation(OTHER_ID, signed_in);
    forget_vault_ownership();
    pin_vault_generation(OTHER_ID, {
      ...signed_in,
      identity_key: "another identity",
      vault_generation: SAVED_NUMBER + 1,
      recovery_backup_generation: seen + 1,
    });
    expect(read_recovery_backup_floor(OTHER_ID)).toBe(seen);
  });

  it("forgets the backup number when the account is removed", () => {
    raise_recovery_backup_floor(USER_ID, seen);
    raise_recovery_backup_floor(OTHER_ID, seen);

    erase_account_contact_history(USER_ID);

    expect(read_recovery_backup_floor(USER_ID)).toBe(0);
    expect(read_recovery_backup_floor(OTHER_ID)).toBe(seen);
  });
});
