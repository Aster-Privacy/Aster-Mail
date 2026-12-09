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
export interface default_account_candidate {
  id: string;
  added_at: number;
  kind?: "personal" | "shared";
}

export function first_signed_in_account_id(
  accounts: readonly default_account_candidate[],
): string | null {
  let first: default_account_candidate | null = null;

  for (const account of accounts) {
    if (account.kind === "shared") continue;
    if (!first || account.added_at < first.added_at) first = account;
  }

  return first?.id ?? null;
}
