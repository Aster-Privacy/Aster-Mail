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
import type { TranslationKey } from "@/lib/i18n/types";

import { useCallback, useEffect, useState } from "react";

import { get_codes_status } from "@/services/api/recovery";
import {
  clear_backup_refusal,
  dismiss_backup_refusal,
  read_backup_refusal,
} from "@/services/crypto/recovery_backup_refusal";
import {
  get_vault_from_memory,
  get_vault_owner_id,
} from "@/services/crypto/memory_key_store";
import {
  confirm_outdated_recovery_codes,
  has_outdated_recovery_codes,
} from "@/services/crypto/recovery_code_refresh";
import { ignore_error } from "@/lib/ignore_error";
import {
  clear_unconfirmed_recovery_codes,
  has_unconfirmed_recovery_codes,
} from "@/services/crypto/recovery_unconfirmed_codes";

const DISMISSED_KEY_PREFIX = "aster_short_code_notice_dismissed:";

function is_dismissed(owner_id: string): boolean {
  try {
    return localStorage.getItem(`${DISMISSED_KEY_PREFIX}${owner_id}`) === "1";
  } catch {
    return false;
  }
}

export function use_recovery_codes_notice(has_codes: boolean) {
  const [confirmed_owner, set_confirmed_owner] = useState<string | null>(null);
  const [refused_owner, set_refused_owner] = useState<string | null>(null);
  const [, set_dismissals] = useState(0);
  const owner_id = get_vault_owner_id();

  useEffect(() => {
    if (!has_codes || !owner_id || is_dismissed(owner_id)) return;

    let cancelled = false;

    confirm_outdated_recovery_codes()
      .then((confirmed) => {
        if (!cancelled && confirmed) set_confirmed_owner(owner_id);
      })
      .catch((caught) =>
        ignore_error("hooks/use_recovery_codes_notice", caught),
      );

    return () => {
      cancelled = true;
    };
  }, [has_codes, owner_id]);

  useEffect(() => {
    if (!has_codes || !owner_id) return;

    const refusal = read_backup_refusal(owner_id);

    if (!refusal || refusal.dismissed) return;

    let cancelled = false;

    get_codes_status({ skip_cache: true })
      .then((response) => {
        const code_set = response.data?.created_at;

        if (cancelled || typeof code_set !== "string") return;

        if (code_set === refusal.code_set) set_refused_owner(owner_id);
        else clear_backup_refusal(owner_id);
      })
      .catch((caught) =>
        ignore_error("hooks/use_recovery_codes_notice:refusal", caught),
      );

    return () => {
      cancelled = true;
    };
  }, [has_codes, owner_id]);

  const refusal =
    has_codes && owner_id && refused_owner === owner_id
      ? read_backup_refusal(owner_id)
      : null;
  const is_refused = !!refusal && !refusal.dismissed;

  const is_unconfirmed = !!owner_id && has_unconfirmed_recovery_codes(owner_id);

  const dismiss = useCallback(() => {
    if (!owner_id) return;

    if (is_unconfirmed) {
      clear_unconfirmed_recovery_codes(owner_id);
      set_dismissals((count) => count + 1);

      return;
    }

    if (is_refused && !dismiss_backup_refusal(owner_id)) {
      set_refused_owner(null);
    }

    try {
      localStorage.setItem(`${DISMISSED_KEY_PREFIX}${owner_id}`, "1");
    } catch (caught) {
      ignore_error("hooks/use_recovery_codes_notice:dismiss", caught);
      set_confirmed_owner(null);
    }
    set_dismissals((count) => count + 1);
  }, [owner_id, is_refused, is_unconfirmed]);

  const is_short =
    has_codes &&
    !!owner_id &&
    confirmed_owner === owner_id &&
    !is_dismissed(owner_id) &&
    has_outdated_recovery_codes(get_vault_from_memory()?.recovery_codes);

  let message_key: TranslationKey = "settings.recovery_codes_short_notice";

  if (is_refused) message_key = "settings.recovery_codes_mismatch_notice";
  if (is_unconfirmed) {
    message_key = "settings.recovery_codes_unconfirmed_notice";
  }

  return {
    is_visible: is_unconfirmed || is_refused || is_short,
    message_key,
    dismiss,
  };
}
