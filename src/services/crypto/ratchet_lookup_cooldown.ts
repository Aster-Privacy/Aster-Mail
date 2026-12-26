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
import { api_client } from "../api/client";

type RatchetLookupKind = "identity" | "bundle" | "history";

const DEFAULT_COOLDOWN_SECS = 60;
const lookup_cooldowns = new Map<RatchetLookupKind, number>();

export function clear_ratchet_lookup_cooldowns(): void {
  lookup_cooldowns.clear();
}

export async function get_lookup<T>(kind: RatchetLookupKind, path: string) {
  if (Date.now() < (lookup_cooldowns.get(kind) ?? 0)) {
    return {
      data: undefined as T | undefined,
      error: "rate limited",
      code: "RATE_LIMIT_EXCEEDED",
      status: 429,
    };
  }

  const response = await api_client.get<T>(path);

  if (response.status === 429) {
    const secs = response.retry_after_secs ?? DEFAULT_COOLDOWN_SECS;

    lookup_cooldowns.set(kind, Date.now() + secs * 1000);
  }

  return response;
}
