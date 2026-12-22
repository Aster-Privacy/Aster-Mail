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
import type { StoredAccount } from "@/services/account_manager";

type SurvivorFields = Pick<StoredAccount, "id" | "kind" | "device_id">;

let account_choice_requested = false;

export function request_account_choice(): void {
  account_choice_requested = true;
}

export function clear_account_choice_request(): void {
  account_choice_requested = false;
}

export function is_account_choice_requested(): boolean {
  return account_choice_requested;
}

export function pick_sign_out_survivor<T extends SurvivorFields>(
  accounts: T[],
  signed_out_id: string | null,
): T | undefined {
  const others = accounts.filter((account) => account.id !== signed_out_id);
  const own = others.filter((account) => account.kind !== "shared");

  return own.find((account) => account.device_id) ?? own[0] ?? others[0];
}
