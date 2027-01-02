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
import type { EncryptedVault } from "./key_manager_core";

import {
  lock_unlocked_pgp_key,
  reprotect_pgp_key,
} from "./key_manager_pgp_keygen";
import {
  is_armored_private_key,
  key_identity,
  private_key_unlocks,
  retained_identity_key_materials,
} from "./identity_key_materials";
import { load_openpgp } from "./openpgp_loader";
import {
  read_vault_generation_pin,
  recovered_vault_generation,
} from "./vault_generation";

import { get_all_accounts } from "@/services/account_manager";
import { password_forms } from "@/services/sign_in_password_forms";

export class RecoveryPreviousPasswordIncorrect extends Error {
  constructor() {
    super("previous password does not unlock the identity key");
    this.name = "RecoveryPreviousPasswordIncorrect";
  }
}

export interface RecoveryVaultReseal {
  vault: EncryptedVault;
  identity_locked: boolean;
}

async function is_locked_pgp_key(
  armored: string | undefined,
): Promise<boolean> {
  if (!armored) return false;
  const openpgp = await load_openpgp();

  try {
    const key = await openpgp.readPrivateKey({ armoredKey: armored });

    return !key.isDecrypted();
  } catch {
    return false;
  }
}

export async function recovery_locked_identity_key(
  vault: EncryptedVault,
  unlocked_keys: Map<string, string>,
): Promise<string | null> {
  const identity = vault.identity_key;

  if (!identity || unlocked_keys.has(identity)) return null;

  return (await is_locked_pgp_key(identity)) ? identity : null;
}

export async function recovery_needs_previous_password(
  vault: EncryptedVault,
  unlocked_keys: Map<string, string>,
): Promise<boolean> {
  return (await recovery_locked_identity_key(vault, unlocked_keys)) !== null;
}

async function unlocking_password_form(
  armored: string,
  typed: string,
): Promise<string> {
  for (const form of password_forms(typed)) {
    if (await private_key_unlocks(armored, form)) return form;
  }

  throw new RecoveryPreviousPasswordIncorrect();
}

async function relock_from_backup(
  armored: string,
  unlocked_keys: Map<string, string>,
  new_password: string,
): Promise<string | null> {
  const open = unlocked_keys.get(armored);

  if (!open) return null;

  try {
    return await lock_unlocked_pgp_key(open, new_password);
  } catch {
    return null;
  }
}

async function reprotect_with_previous(
  armored: string,
  previous_password: string,
  new_password: string,
): Promise<string | null> {
  if (!(await is_locked_pgp_key(armored))) return null;

  try {
    return await reprotect_pgp_key(armored, previous_password, new_password);
  } catch {
    return null;
  }
}

async function reseal_key(
  armored: string,
  unlocked_keys: Map<string, string>,
  new_password: string,
  previous_password: string | null,
): Promise<string | null> {
  const relocked = await relock_from_backup(
    armored,
    unlocked_keys,
    new_password,
  );

  if (relocked) return relocked;
  if (!previous_password) return null;

  return reprotect_with_previous(armored, previous_password, new_password);
}

export async function recovery_device_pin(
  account_address: string | null,
): Promise<number> {
  const address = account_address?.trim().toLowerCase();

  if (!address) return 0;

  try {
    const accounts = await get_all_accounts();

    return Math.max(
      0,
      ...accounts
        .filter((account) => account.user?.email?.toLowerCase() === address)
        .map((account) => read_vault_generation_pin(account.user.id)),
    );
  } catch {
    return 0;
  }
}

export async function reseal_recovery_vault(
  source: EncryptedVault,
  unlocked_keys: Map<string, string>,
  new_password: string,
  previous_password: string | null,
  server_write_count: number | null = null,
  account_address: string | null = null,
): Promise<RecoveryVaultReseal> {
  const locked_identity = await recovery_locked_identity_key(
    source,
    unlocked_keys,
  );

  const usable_previous =
    locked_identity && previous_password
      ? await unlocking_password_form(locked_identity, previous_password)
      : previous_password || null;

  const vault: EncryptedVault = { ...source };
  const retained = await retained_identity_key_materials(source);
  let changed = false;

  if (vault.identity_key) {
    const resealed = await reseal_key(
      vault.identity_key,
      unlocked_keys,
      new_password,
      usable_previous,
    );

    if (resealed) {
      vault.identity_key = resealed;
      changed = true;
    }
  }

  const previous_keys: string[] = [];
  const seen = new Set<string>([source.identity_key]);

  for (const armored of source.previous_keys ?? []) {
    if (!armored || seen.has(armored)) continue;
    seen.add(armored);

    const resealed = await reseal_key(
      armored,
      unlocked_keys,
      new_password,
      usable_previous,
    );

    if (resealed) changed = true;
    previous_keys.push(resealed ?? armored);
  }

  const held_ids = new Set<string>();

  for (const armored of [vault.identity_key, ...previous_keys]) {
    if (armored) held_ids.add(await key_identity(armored));
  }

  for (const legacy of source.legacy_identity_keys ?? []) {
    if (!is_armored_private_key(legacy)) continue;

    const id = await key_identity(legacy);

    if (held_ids.has(id)) continue;
    held_ids.add(id);

    const resealed = await reseal_key(
      legacy,
      unlocked_keys,
      new_password,
      usable_previous,
    );

    if (!resealed) continue;
    changed = true;
    previous_keys.push(resealed);
  }

  vault.previous_keys = previous_keys;

  if (vault.signed_prekey_private && usable_previous) {
    const resealed = await reprotect_with_previous(
      vault.signed_prekey_private,
      usable_previous,
      new_password,
    );

    if (resealed) vault.signed_prekey_private = resealed;
  }

  if (changed) {
    vault.legacy_identity_keys = retained;
  }

  const identity_locked =
    (await is_locked_pgp_key(vault.identity_key)) &&
    !(await private_key_unlocks(vault.identity_key, new_password));

  vault.vault_generation = recovered_vault_generation(
    server_write_count,
    await recovery_device_pin(account_address),
    source,
  );

  return { vault, identity_locked };
}
