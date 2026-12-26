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
import { ignore_error } from "@/lib/ignore_error";

const KEY_PREFIX = "aster_password_tier_";

export function remember_password_strength(
  user_id: string,
  password: string,
): number {
  const tier = compute_password_strength_tier(password);

  try {
    localStorage.setItem(KEY_PREFIX + user_id, String(tier));
  } catch (caught) {
    ignore_error("services/password_strength_record:remember", caught);
  }

  return tier;
}

export function read_password_strength(user_id: string): number | null {
  try {
    const stored = localStorage.getItem(KEY_PREFIX + user_id);

    return stored !== null && /^[0-4]$/.test(stored) ? Number(stored) : null;
  } catch (caught) {
    ignore_error("services/password_strength_record:read", caught);

    return null;
  }
}
