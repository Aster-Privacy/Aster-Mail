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
import { api_client } from "@/services/api/client";

const RECOVERY_COUNT_WAIT_MS = 4_000;

interface ServedVault {
  encrypted_vault?: unknown;
  vault_recovered_write_count?: unknown;
}

async function served_vault(): Promise<ServedVault | null> {
  const response = await api_client.get<ServedVault>("/core/v1/auth/vault", {
    skip_cache: true,
    skip_dedup: true,
  });

  return response.error ? null : (response.data ?? null);
}

export async function fetch_handoff_recovery_count(
  user_id: string,
  encrypted_vault: string,
): Promise<number | undefined> {
  let timer: ReturnType<typeof setTimeout> | undefined;

  try {
    const served = await Promise.race([
      served_vault(),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), RECOVERY_COUNT_WAIT_MS);
      }),
    ]);
    const count = served?.vault_recovered_write_count;
    const cached_user_id = api_client.get_cached_user_info()?.user_id;

    if (cached_user_id && cached_user_id !== user_id) return undefined;
    if (served?.encrypted_vault !== encrypted_vault) return undefined;

    return typeof count === "number" ? count : undefined;
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}
