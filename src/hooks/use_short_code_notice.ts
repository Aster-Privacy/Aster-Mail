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
import { useCallback, useEffect, useState } from "react";

import {
  get_vault_from_memory,
  get_vault_owner_id,
} from "@/services/crypto/memory_key_store";
import {
  confirm_outdated_recovery_codes,
  has_outdated_recovery_codes,
} from "@/services/crypto/recovery_code_refresh";
import { ignore_error } from "@/lib/ignore_error";

const DISMISSED_KEY_PREFIX = "aster_short_code_notice_dismissed:";

function is_dismissed(owner_id: string): boolean {
  try {
    return localStorage.getItem(`${DISMISSED_KEY_PREFIX}${owner_id}`) === "1";
  } catch {
    return false;
  }
}

export function use_short_code_notice(has_codes: boolean) {
  const [confirmed_owner, set_confirmed_owner] = useState<string | null>(null);
  const [, set_dismissals] = useState(0);
  const owner_id = get_vault_owner_id();

  useEffect(() => {
    if (!has_codes || !owner_id || is_dismissed(owner_id)) return;

    let cancelled = false;

    confirm_outdated_recovery_codes()
      .then((confirmed) => {
        if (!cancelled && confirmed) set_confirmed_owner(owner_id);
      })
      .catch((caught) => ignore_error("hooks/use_short_code_notice", caught));

    return () => {
      cancelled = true;
    };
  }, [has_codes, owner_id]);

  const dismiss = useCallback(() => {
    if (!owner_id) return;

    try {
      localStorage.setItem(`${DISMISSED_KEY_PREFIX}${owner_id}`, "1");
    } catch (caught) {
      ignore_error("hooks/use_short_code_notice:dismiss", caught);
      set_confirmed_owner(null);
    }
    set_dismissals((count) => count + 1);
  }, [owner_id]);

  const is_visible =
    has_codes &&
    !!owner_id &&
    confirmed_owner === owner_id &&
    !is_dismissed(owner_id) &&
    has_outdated_recovery_codes(get_vault_from_memory()?.recovery_codes);

  return { is_visible, dismiss };
}
