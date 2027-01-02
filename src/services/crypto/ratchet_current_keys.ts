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
import type { EncryptedVault, RatchetKeySet } from "./key_manager_core";
import { private_key_ids } from "./private_key_copies";

import {
  account_key_set,
  address_receiver_key_sets,
} from "./address_identity_entry";
import { split_pq_pair } from "./ratchet_keys";

export function key_set_fingerprint(keys: RatchetKeySet): string {
  return [
    keys.ratchet_identity_public,
    keys.ratchet_signed_prekey_public,
    keys.ratchet_pq_identity_public ?? "",
    ...private_key_ids(keys),
  ].join(":");
}

function current_key_sets(
  vault: EncryptedVault,
  address: string,
): RatchetKeySet[] {
  const account = account_key_set(vault);
  const derived = address
    ? address_receiver_key_sets(
        { ...vault, ratchet_previous_keys: [] },
        address,
      )
    : [];

  return account ? [...split_pq_pair(account), ...derived] : derived;
}

export function is_current_key_set(
  vault: EncryptedVault,
  address: string,
  keys: RatchetKeySet,
): boolean {
  const fingerprint = key_set_fingerprint(keys);

  return current_key_sets(vault, address).some(
    (current) => key_set_fingerprint(current) === fingerprint,
  );
}

export function is_current_identity(
  vault: EncryptedVault,
  address: string,
  identity_public: string,
): boolean {
  return current_key_sets(vault, address).some(
    (current) => current.ratchet_identity_public === identity_public,
  );
}
