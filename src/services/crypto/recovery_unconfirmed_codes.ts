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
import { ignore_error } from "@/lib/ignore_error";

const UNCONFIRMED_KEY_PREFIX = "aster_recovery_unconfirmed_codes:";

export function has_unconfirmed_recovery_codes(user_id: string): boolean {
  try {
    return localStorage.getItem(`${UNCONFIRMED_KEY_PREFIX}${user_id}`) === "1";
  } catch (caught) {
    ignore_error("services/crypto/recovery_unconfirmed_codes:read", caught);

    return false;
  }
}

export function remember_unconfirmed_recovery_codes(user_id: string): void {
  try {
    localStorage.setItem(`${UNCONFIRMED_KEY_PREFIX}${user_id}`, "1");
  } catch (caught) {
    ignore_error("services/crypto/recovery_unconfirmed_codes:write", caught);
  }
}

export function clear_unconfirmed_recovery_codes(user_id: string): boolean {
  try {
    localStorage.removeItem(`${UNCONFIRMED_KEY_PREFIX}${user_id}`);

    return true;
  } catch (caught) {
    ignore_error("services/crypto/recovery_unconfirmed_codes:clear", caught);

    return false;
  }
}
