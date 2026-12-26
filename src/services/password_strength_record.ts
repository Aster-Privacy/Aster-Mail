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
import { compute_password_strength_tier } from "@/services/password_strength_score";
import {
  secure_retrieve,
  secure_store,
} from "@/services/crypto/secure_storage";
import { ignore_error } from "@/lib/ignore_error";

const KEY_PREFIX = "aster_password_tier_";

const session_tiers = new Map<string, number>();

export function remember_password_strength(
  user_id: string,
  password: string,
): number {
  const tier = compute_password_strength_tier(password);

  session_tiers.set(user_id, tier);

  void secure_store(KEY_PREFIX + user_id, tier).catch((caught) =>
    ignore_error("services/password_strength_record:remember", caught),
  );

  return tier;
}

export async function read_password_strength(
  user_id: string,
): Promise<number | null> {
  const known = session_tiers.get(user_id);

  if (known !== undefined) return known;

  try {
    const stored = await secure_retrieve<number>(KEY_PREFIX + user_id);

    return typeof stored === "number" && stored >= 0 && stored <= 4
      ? stored
      : null;
  } catch (caught) {
    ignore_error("services/password_strength_record:read", caught);

    return null;
  }
}
