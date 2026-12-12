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
import { DELIVERY_LOG_VAULT_LIMIT, merge_delivery_logs } from "./delivery_log";
import { get_vault_from_memory } from "./memory_key_store";
import { create_replay_sync } from "./replay_sync";

const sync = create_replay_sync<string[]>(
  (primary, secondary) => merge_delivery_logs(primary, secondary),
  (vault, batch) => ({
    ...vault,
    delivery_log: merge_delivery_logs(
      batch,
      vault.delivery_log,
      DELIVERY_LOG_VAULT_LIMIT,
    ),
  }),
  (held, batch) => batch.every((entry) => held.includes(entry)),
);

export function vault_delivery_log(): unknown {
  return get_vault_from_memory()?.delivery_log;
}

export function queue_delivery_log(entries: string[]): void {
  if (entries.length > 0) sync.queue(entries);
}

export function pending_delivery_log(): string[] {
  return sync.pending() ?? [];
}

export function flush_delivery_log(): Promise<boolean> {
  return sync.flush();
}
