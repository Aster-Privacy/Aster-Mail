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
  fetch_refreshed_vault,
  last_vault_answer_at,
} from "./vault_refresh";

const MAX_REFRESH_ATTEMPTS = 16;

const attempts = new Map<string, Promise<boolean>>();
let attempts_epoch = -1;

export function reset_own_key_refresh_state(): void {
  attempts.clear();
}

async function refresh_own_keys(): Promise<{
  adopted: boolean;
  answered: boolean;
}> {
  const asked_at = Date.now();
  const epoch = get_vault_account_epoch();
  let adopted = false;

  try {
    const refreshed = await fetch_refreshed_vault();

    if (refreshed) {
      adopted = await adopt_refreshed_vault(
        refreshed,
        () =>
          get_vault_account_epoch() === epoch &&
          is_vault_owned_by(refreshed.user_id),
      );
    }
  } catch {
    adopted = false;
  }

  return { adopted, answered: last_vault_answer_at() >= asked_at };
}

export function refresh_own_keys_once(
  served_fingerprint: string,
): Promise<boolean> {
  const epoch = get_vault_account_epoch();

  if (epoch !== attempts_epoch) {
    attempts.clear();
    attempts_epoch = epoch;
  }

  const known = attempts.get(served_fingerprint);

  if (known) return known;
  if (attempts.size >= MAX_REFRESH_ATTEMPTS) return Promise.resolve(false);

  const attempt: Promise<boolean> = refresh_own_keys().then((result) => {
    if (!result.answered && attempts.get(served_fingerprint) === attempt) {
      attempts.delete(served_fingerprint);
    }

    return result.adopted && get_vault_account_epoch() === epoch;
  });

  attempts.set(served_fingerprint, attempt);

  return attempt;
}
