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
import { get_vault_from_memory, is_vault_owned_by } from "./memory_key_store";
import { write_vault_merged } from "./vault_cas_write";
import { needs_higher_vault_generation } from "./vault_generation";
import { with_vault_write_lock } from "./vault_write_lock";

export function raise_vault_generation(user_id: string): Promise<boolean> {
  return with_vault_write_lock(async () => {
    const vault = is_vault_owned_by(user_id) ? get_vault_from_memory() : null;

    if (!vault || !needs_higher_vault_generation(user_id)) return false;

    const written = await write_vault_merged({
      next: vault,
      base: vault,
      user_id,
    });

    return written.status === "written";
  });
}
