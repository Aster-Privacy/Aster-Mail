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
import { get_vault_account_epoch, is_vault_owned_by } from "./memory_key_store";
import {
  adopt_refreshed_vault,
  count_served_vaults,
  fetch_refreshed_vault,
} from "./vault_refresh";

const MAX_REFRESH_ATTEMPTS = 16;

const attempts = new Map<string, Promise<boolean>>();

export function reset_own_key_refresh_state(): void {
  attempts.clear();
}

async function refresh_own_keys(epoch: number): Promise<{
  adopted: boolean;
  answered: boolean;
}> {
  const served_before = count_served_vaults();
  let adopted = false;

  try {
    const refreshed = await fetch_refreshed_vault();

    if (
      refreshed &&
      get_vault_account_epoch() === epoch &&
      is_vault_owned_by(refreshed.user_id)
    ) {
      adopted = await adopt_refreshed_vault(refreshed);
    }
  } catch {
    adopted = false;
  }

  return { adopted, answered: count_served_vaults() > served_before };
}

export function refresh_own_keys_once(
  served_fingerprint: string,
): Promise<boolean> {
  const epoch = get_vault_account_epoch();
  const known = attempts.get(served_fingerprint);

  if (known) return known;
  if (attempts.size >= MAX_REFRESH_ATTEMPTS) return Promise.resolve(false);

  const attempt: Promise<boolean> = refresh_own_keys(epoch).then((result) => {
    if (!result.answered && attempts.get(served_fingerprint) === attempt) {
      attempts.delete(served_fingerprint);
    }

    return result.adopted && get_vault_account_epoch() === epoch;
  });

  attempts.set(served_fingerprint, attempt);

  return attempt;
}
