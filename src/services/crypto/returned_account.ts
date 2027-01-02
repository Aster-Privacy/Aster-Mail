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

import { link_earlier_id } from "./earlier_account_ids";
import { join_account_bound_start } from "./handshake_keys/account_bound_start";
import {
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
} from "./recovery_backup_floor";
import { raise_vault_open_floor, read_vault_open_floor } from "./vault_binding";
import {
  join_vault_history,
  unlinked_earlier_ids,
  vault_ownership,
} from "./vault_generation";

import { ignore_error } from "@/lib/ignore_error";

function join_floors(user_id: string, earlier_id: string): boolean {
  const backup_floor = read_recovery_backup_floor(earlier_id);
  const open_floor = read_vault_open_floor(earlier_id);

  raise_recovery_backup_floor(user_id, backup_floor);
  raise_vault_open_floor(user_id, open_floor);
  const joined = read_vault_open_floor(user_id);

  return (
    read_recovery_backup_floor(user_id) >= backup_floor &&
    (joined.strong_kdf || !open_floor.strong_kdf) &&
    (joined.bound || !open_floor.bound)
  );
}

export function join_earlier_accounts(
  user_id: string,
  vault: EncryptedVault,
): void {
  if (vault_ownership(user_id, vault) === "unproven") return;

  for (const earlier_id of unlinked_earlier_ids(user_id, vault)) {
    try {
      if (!join_vault_history(user_id, earlier_id, vault)) continue;
      if (!join_floors(user_id, earlier_id)) continue;
      join_account_bound_start(user_id, earlier_id);
      link_earlier_id(user_id, earlier_id);
    } catch (caught) {
      ignore_error("services/crypto/returned_account:join", caught);
    }
  }
}
