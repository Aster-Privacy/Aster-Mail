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

import { derive_address_sender_identity } from "./address_sender_identity";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { get_vault_from_memory } from "./memory_key_store";
import { own_address_standing } from "./own_address_lookup";
import { read_own_identity_keys } from "./own_identity_keys";
import { read_recipient_pins } from "./ratchet_identity_pin";

async function is_own_identity(
  vault: EncryptedVault,
  address: string,
  fingerprint: string,
): Promise<boolean> {
  for (const held of [vault, ...(vault.ratchet_previous_keys ?? [])]) {
    const own_keys = [
      held.ratchet_identity_public,
      derive_address_sender_identity(held.ratchet_identity_key, address)
        ?.identity_public,
    ];

    for (const key of own_keys) {
      if (key && (await compute_hash(base64_to_array(key))) === fingerprint) {
        return true;
      }
    }
  }

  return false;
}

async function are_own_keys(
  address: string,
  identity_fingerprint: string | null,
  owner_fingerprint: string | null,
): Promise<boolean> {
  const vault = get_vault_from_memory();

  if (!vault) return false;

  if (
    identity_fingerprint &&
    !(await is_own_identity(vault, address, identity_fingerprint))
  ) {
    return false;
  }

  if (!owner_fingerprint) return true;

  const { fingerprints } = await read_own_identity_keys(vault);

  return fingerprints.has(owner_fingerprint.toLowerCase());
}

export async function is_saved_as_other_contact(
  address: string,
): Promise<boolean> {
  const pins = await read_recipient_pins(address.toLowerCase());
  const { identity_fingerprint, owner_fingerprint, known_from_mail } = pins;
  const is_readable = pins.health !== "unreadable";

  if (
    is_readable &&
    !identity_fingerprint &&
    !owner_fingerprint &&
    !known_from_mail
  ) {
    return false;
  }

  const standing = await own_address_standing(address).catch(() => "unknown");

  if (standing === "own") return false;
  if (!is_readable || known_from_mail) return true;

  return !(await are_own_keys(
    address,
    identity_fingerprint,
    owner_fingerprint,
  ));
}
