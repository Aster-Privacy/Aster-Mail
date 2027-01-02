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
import type { EncryptedVault } from "./key_manager";
import type { BundleVerification } from "./ratchet_own_bundle";

import { get_vault_from_memory } from "./memory_key_store";
import { own_address_standing } from "./own_address_lookup";
import { read_own_identity_keys } from "./own_identity_keys";
import { refresh_own_keys_once } from "./own_key_refresh";
import { owner_key_fingerprint } from "./ratchet_identity_pin";
import { KeyPinUnavailableError } from "./ratchet_types";

async function served_fingerprint(public_key: string): Promise<string | null> {
  try {
    return await owner_key_fingerprint(public_key);
  } catch {
    return null;
  }
}

async function is_current_own_key(
  fingerprint: string,
  vault: EncryptedVault | null,
): Promise<boolean> {
  return (await read_own_identity_keys(vault)).current === fingerprint;
}

async function is_served_own_key(
  public_key: string,
  vault: EncryptedVault | null,
): Promise<boolean> {
  const served = await served_fingerprint(public_key);

  if (!served) return false;
  if (await is_current_own_key(served, vault)) return true;

  return (
    (await refresh_own_keys_once(served)) &&
    (await is_current_own_key(served, get_vault_from_memory()))
  );
}

export async function is_foreign_key_for_own_address(
  address: string,
  public_key: string,
): Promise<boolean> {
  const standing = await own_address_standing(address).catch(
    () => "other" as const,
  );

  return (
    standing === "own" &&
    !(await is_served_own_key(public_key, get_vault_from_memory()))
  );
}

export class OwnAddressKeyRefusedError extends KeyPinUnavailableError {
  constructor(pin_id: string) {
    super(pin_id);
    this.name = "OwnAddressKeyRefusedError";
  }
}

export async function refuse_unheld_own_address_key(
  pin_id: string,
  verification: BundleVerification,
  vault: EncryptedVault,
): Promise<BundleVerification> {
  if (!verification.owner_public_key) return verification;

  const standing = await own_address_standing(pin_id).catch(
    () => "other" as const,
  );

  if (standing === "other") return verification;

  if (await is_served_own_key(verification.owner_public_key, vault)) {
    return verification;
  }

  if (standing === "unknown") throw new KeyPinUnavailableError(pin_id);

  throw new OwnAddressKeyRefusedError(pin_id);
}
