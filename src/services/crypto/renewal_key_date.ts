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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { load_openpgp } from "@/services/crypto/openpgp_loader";

export const RENEWAL_DATE_STEP_MS = 1000;
export const RENEWAL_DATE_MAX_AHEAD_MS = 24 * 60 * 60 * 1000;

async function newest_creation_ms(armored_keys: string[]): Promise<number> {
  const openpgp = await load_openpgp();
  let newest = 0;

  for (const armored of armored_keys) {
    try {
      const key = await openpgp.readPrivateKey({ armoredKey: armored });

      newest = Math.max(newest, key.getCreationTime().getTime());
    } catch {
      continue;
    }
  }

  return newest;
}

export async function renewal_key_date(
  vault: EncryptedVault,
  now_ms: number = Date.now(),
): Promise<Date | undefined> {
  const own_keys = [vault.identity_key, ...(vault.previous_keys ?? [])].filter(
    (armored): armored is string =>
      typeof armored === "string" && armored.includes("PGP PRIVATE KEY"),
  );
  const newest = await newest_creation_ms(own_keys);

  const candidate = newest + RENEWAL_DATE_STEP_MS;

  if (candidate <= now_ms) return undefined;

  return candidate <= now_ms + RENEWAL_DATE_MAX_AHEAD_MS
    ? new Date(candidate)
    : undefined;
}
