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
import { own_address_form } from "./own_address_form";

async function current_account_id(): Promise<string | null> {
  const { get_current_account_id } = await import("@/services/account_manager");

  return get_current_account_id().catch(() => null);
}

export async function held_own_forms(): Promise<Set<string>> {
  try {
    const account_id = await current_account_id();

    if (!account_id) return new Set();

    const { held_own_address_forms } = await import("./own_address_lookup");
    const { is_buried_own_address, is_doubted_own_address } =
      await import("./own_address_tombstones");
    const held = await held_own_address_forms();

    if ((await current_account_id()) !== account_id) return new Set();

    return new Set(
      [...held].filter(
        (form) =>
          !is_buried_own_address(account_id, form) &&
          !is_doubted_own_address(account_id, form),
      ),
    );
  } catch {
    return new Set();
  }
}

export async function is_held_own_address(address: string): Promise<boolean> {
  const form = own_address_form(address);

  return form !== "" && (await held_own_forms()).has(form);
}
