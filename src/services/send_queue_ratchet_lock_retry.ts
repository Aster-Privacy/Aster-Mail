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
import { CrossTabLockTimeoutError } from "./crypto/ratchet_cross_tab_lock";
import { StaleRatchetStateError } from "./crypto/ratchet_state_revision";

export const RATCHET_LOCK_RETRY_DELAYS_MS: ReadonlyArray<number> = [
  500, 1500, 4000,
];

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function retry_on_ratchet_lock_timeout<T>(
  task: () => Promise<T>,
  delays: ReadonlyArray<number> = RATCHET_LOCK_RETRY_DELAYS_MS,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await task();
    } catch (caught) {
      if (
        !(caught instanceof CrossTabLockTimeoutError) &&
        !(caught instanceof StaleRatchetStateError)
      ) {
        throw caught;
      }
      if (attempt >= delays.length) throw caught;

      await wait(delays[attempt]);
    }
  }
}
