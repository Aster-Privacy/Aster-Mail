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
  derive_ratchet_sync_key,
  opens_under_sync_key,
  type UnusableServerCopy,
} from "./ratchet_sync";
import { zero_uint8_array } from "./secure_memory";
import {
  is_verifying_storage_key,
  read_storage_write_key,
  storage_fallback_key_bytes,
} from "./storage_write_key";
import { fetch_vault_for_own_keys } from "./vault_refresh";

async function any_vault_key_opens(
  vault: EncryptedVault,
  user_id: string,
  copy: UnusableServerCopy,
): Promise<boolean> {
  const raw_keys = [
    read_storage_write_key(vault),
    ...storage_fallback_key_bytes(vault),
  ];

  try {
    for (const raw of raw_keys) {
      const sync_key = await derive_ratchet_sync_key(raw, user_id);

      if (await opens_under_sync_key(copy, sync_key)) return true;
    }

    return false;
  } finally {
    raw_keys.forEach(zero_uint8_array);
  }
}

export async function is_damaged_server_copy(
  copy: UnusableServerCopy,
  user_id: string,
): Promise<boolean> {
  if (copy.opened) return true;

  try {
    const { refreshed } = await fetch_vault_for_own_keys();

    if (!refreshed || refreshed.user_id !== user_id) return false;
    if (!is_verifying_storage_key(refreshed.vault)) return false;

    return !(await any_vault_key_opens(refreshed.vault, user_id, copy));
  } catch {
    return false;
  }
}
