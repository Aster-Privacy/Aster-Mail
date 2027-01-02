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
import type { RatchetRecipientData } from "./ratchet_types";
import {
  account_key_set,
  address_receiver_key_sets,
} from "./address_identity_entry";
import { base64_to_array } from "./base64";
import { type EncryptedVault } from "./key_manager";
import { type RatchetKeySet } from "./key_manager_core";
import { split_pq_pair } from "./ratchet_keys";
import { compute_signed_prekey_id, X3DH_VERSION_ONE_TIME_BOUND } from "./x3dh";

export function receiver_key_sets(
  vault: EncryptedVault,
  address = "",
): RatchetKeySet[] {
  const current = account_key_set(vault);
  const sets: RatchetKeySet[] = current ? split_pq_pair(current) : [];

  for (const previous of vault.ratchet_previous_keys ?? []) {
    if (
      previous.ratchet_identity_key &&
      previous.ratchet_identity_public &&
      previous.ratchet_signed_prekey &&
      previous.ratchet_signed_prekey_public
    ) {
      sets.push(...split_pq_pair(previous));
    }
  }

  if (sets.length > 0 && address) {
    sets.push(...address_receiver_key_sets(vault, address));
  }

  return sets;
}

export async function order_key_sets_for_signed_prekey(
  key_sets: RatchetKeySet[],
  data: RatchetRecipientData,
): Promise<RatchetKeySet[]> {
  if (
    (data.x3dh_v ?? 0) < X3DH_VERSION_ONE_TIME_BOUND ||
    typeof data.spk_id !== "string" ||
    key_sets.length < 2
  ) {
    return key_sets;
  }

  const matching: RatchetKeySet[] = [];
  const others: RatchetKeySet[] = [];

  for (const keys of key_sets) {
    let matches = false;

    try {
      matches =
        !!keys.ratchet_signed_prekey_public &&
        (await compute_signed_prekey_id(
          base64_to_array(keys.ratchet_signed_prekey_public),
        )) === data.spk_id;
    } catch {
      matches = false;
    }

    (matches ? matching : others).push(keys);
  }

  return [...matching, ...others];
}
