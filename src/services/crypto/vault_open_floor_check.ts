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
import {
  UnboundVaultRefusedError,
  VaultKdfDowngradeRefusedError,
} from "./key_manager_pgp_vault";
import {
  raise_vault_open_floor,
  read_vault_open_floor,
  take_own_vault_open,
  vault_open_floor_enabled,
  write_vault_open_floor,
} from "./vault_binding";
import { vault_history_writable } from "./vault_generation";
import { VAULT_KDF_ITERATIONS_LEVEL2 } from "./vault_level2";

export interface VaultOpenFloorOptions {
  recovered?: boolean;
}

interface HeldFloor {
  recovered: boolean;
  strong_kdf: boolean;
  bound: boolean;
}

const held_floors = new Map<string, HeldFloor>();

function write_floor(user_id: string, held: HeldFloor): void {
  const floor = { strong_kdf: held.strong_kdf, bound: held.bound };

  if (held.recovered) {
    write_vault_open_floor(user_id, floor);
  } else {
    raise_vault_open_floor(user_id, floor);
  }
}

export function apply_held_vault_open_floor(user_id: string): void {
  const held = held_floors.get(user_id);

  held_floors.delete(user_id);
  if (held && vault_history_writable(user_id)) write_floor(user_id, held);
}

export function hold_vault_open_floor(
  user_id: string | null | undefined,
  options: VaultOpenFloorOptions = {},
): void {
  if (!vault_open_floor_enabled()) return;

  const opened = take_own_vault_open();

  if (!user_id || !opened) return;

  const strong_kdf = opened.iterations >= VAULT_KDF_ITERATIONS_LEVEL2;
  const floor = read_vault_open_floor(user_id);
  const held = {
    recovered: options.recovered === true,
    strong_kdf,
    bound: opened.bound,
  };

  if (!held.recovered) {
    if (floor.strong_kdf && !strong_kdf) {
      throw new VaultKdfDowngradeRefusedError();
    }

    if (floor.bound && !opened.bound) {
      throw new UnboundVaultRefusedError();
    }
  }

  if (!vault_history_writable(user_id)) {
    held_floors.set(user_id, held);

    return;
  }

  held_floors.delete(user_id);
  write_floor(user_id, held);
}
