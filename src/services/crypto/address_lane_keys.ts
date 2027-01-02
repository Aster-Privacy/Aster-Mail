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
import type { EncryptedVault } from "./key_manager";

import {
  account_key_set,
  address_entry_forms,
  derive_address_key_set,
} from "./address_identity_entry";
import {
  ensure_lane_key_current,
  were_own_rows_tried,
} from "./ratchet_lane_key_store";

export function were_address_rows_tried(
  vault: EncryptedVault,
  address: string,
): boolean {
  const current = account_key_set(vault);

  return (
    !!current &&
    address_entry_forms(address).every((form) => {
      const derived = derive_address_key_set(current, form);

      return !derived || were_own_rows_tried(derived.ratchet_identity_public);
    })
  );
}

export async function ensure_address_lane_keys(
  vault: EncryptedVault,
  address: string,
): Promise<void> {
  const current = account_key_set(vault);

  if (!current) return;

  for (const form of address_entry_forms(address)) {
    try {
      const derived = derive_address_key_set(current, form);

      if (!derived) continue;

      await ensure_lane_key_current(
        derived.ratchet_identity_key,
        derived.ratchet_identity_public,
        derived.address_form,
      );
    } catch {
      continue;
    }
  }
}
