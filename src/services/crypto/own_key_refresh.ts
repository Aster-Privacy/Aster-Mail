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
import { reset_own_address_lookup } from "./own_address_lookup";
import {
  adopt_own_key_vault_outcome,
  fetch_vault_for_own_keys,
  reset_own_key_fetch_state,
} from "./vault_refresh";

const MAX_REFRESH_ATTEMPTS = 16;

const attempts = new Map<string, Promise<boolean>>();
let attempts_epoch: number | null = null;

export function reset_own_key_refresh_state(): void {
  attempts.clear();
  attempts_epoch = null;
  reset_own_key_fetch_state();
  reset_own_address_lookup();
}

async function refresh_own_keys(epoch: number): Promise<{
  adopted: boolean;
  settled: boolean;
}> {
  try {
    const { answered, refreshed } = await fetch_vault_for_own_keys();

    if (!answered) return { adopted: false, settled: false };
    if (!refreshed) return { adopted: false, settled: true };

    if (
      get_vault_account_epoch() !== epoch ||
      !is_vault_owned_by(refreshed.user_id)
    ) {
      return { adopted: false, settled: false };
    }

    const outcome = await adopt_own_key_vault_outcome(refreshed);

    return {
      adopted: outcome === "adopted",
      settled: outcome !== "interrupted",
    };
  } catch {
    return { adopted: false, settled: false };
  }
}

export function refresh_own_keys_once(
  served_fingerprint: string,
): Promise<boolean> {
  const epoch = get_vault_account_epoch();

  if (attempts_epoch !== epoch) {
    attempts.clear();
    attempts_epoch = epoch;
  }

  const known = attempts.get(served_fingerprint);

  if (known) return known;
  if (attempts.size >= MAX_REFRESH_ATTEMPTS) return Promise.resolve(false);

  const attempt: Promise<boolean> = refresh_own_keys(epoch).then((result) => {
    if (!result.settled && attempts.get(served_fingerprint) === attempt) {
      attempts.delete(served_fingerprint);
    }

    return result.adopted && get_vault_account_epoch() === epoch;
  });

  attempts.set(served_fingerprint, attempt);

  return attempt;
}
