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
import type { BatchResult, FormatMigrator } from "../migrator";

export const RATCHET_UNBOUND_VERSION = 1;

export interface RatchetUnboundDeps {
  list_sessions: () => Promise<string[]>;
  session_bound_flags: (conversation_id: string) => Promise<boolean[]>;
}

async function count_unbound(deps: RatchetUnboundDeps): Promise<number> {
  let unbound = 0;

  for (const conversation_id of await deps.list_sessions()) {
    const flags = await deps.session_bound_flags(conversation_id);

    if (flags.some((bound) => !bound)) unbound += 1;
  }

  return unbound;
}

export function create_ratchet_unbound_migrator(
  deps: RatchetUnboundDeps,
): FormatMigrator {
  return {
    id: "ratchet_unbound",
    version: RATCHET_UNBOUND_VERSION,
    detect: async () => false,
    rewrap_batch: async (): Promise<BatchResult> => ({
      examined: 0,
      migrated: 0,
      failed: 0,
      done: true,
    }),
    count: () => count_unbound(deps),
    verify: async () => (await count_unbound(deps)) === 0,
  };
}
