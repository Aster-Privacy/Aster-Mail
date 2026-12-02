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
import { reset_vault_refresh_state } from "./vault_refresh";
import { reset_skip_limited_messages } from "./ratchet_decrypt";

const MIN_RECOVERY_INTERVAL_MS = 15_000;
const MAX_RECOVERIES_PER_SESSION = 20;

let last_recovery_at = 0;
let recoveries = 0;

export type RecoveryOutcome = "started" | "throttled";

export function request_undecryptable_recovery(
  now: number = Date.now(),
): RecoveryOutcome {
  if (
    recoveries >= MAX_RECOVERIES_PER_SESSION ||
    now - last_recovery_at < MIN_RECOVERY_INTERVAL_MS
  ) {
    return "throttled";
  }

  last_recovery_at = now;
  recoveries += 1;
  reset_vault_refresh_state();
  reset_skip_limited_messages();

  return "started";
}

export function reset_undecryptable_recovery(): void {
  last_recovery_at = 0;
  recoveries = 0;
}
