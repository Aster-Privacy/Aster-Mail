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
import { list_all_aliases, decrypt_aliases } from "@/services/api/aliases";
import {
  SENDER_PIN_MODE_OFF,
  list_alias_pins,
} from "@/services/api/alias_pins";

export interface ScreenAddress {
  id: string;
  address: string;
  pinned: boolean;
}

export const PRIMARY_ADDRESS_ID = "primary";

async function is_pinned(alias_id: string): Promise<boolean> {
  try {
    const response = await list_alias_pins(alias_id);
    const mode = response.data?.mode ?? SENDER_PIN_MODE_OFF;

    return mode !== SENDER_PIN_MODE_OFF;
  } catch {
    return false;
  }
}

export async function load_screen_addresses(
  primary_address: string,
): Promise<ScreenAddress[]> {
  const primary: ScreenAddress = {
    id: PRIMARY_ADDRESS_ID,
    address: primary_address,
    pinned: false,
  };

  try {
    const listed = await list_all_aliases();

    if (listed.error) return [primary];

    const decrypted = await decrypt_aliases(listed.aliases);
    const usable = decrypted.filter(
      (alias) =>
        alias.is_enabled && !alias.decryption_failed && alias.full_address,
    );
    const pins = await Promise.all(usable.map((alias) => is_pinned(alias.id)));

    return [
      primary,
      ...usable.map((alias, index) => ({
        id: alias.id,
        address: alias.full_address,
        pinned: pins[index],
      })),
    ];
  } catch {
    return [primary];
  }
}
