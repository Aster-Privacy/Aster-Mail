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
import type { InboxEmail } from "@/types/email";

import { useEffect, useState } from "react";

import { row_text_state } from "@/hooks/email_list_helpers/row_store";
import { is_decrypt_failed } from "@/services/crypto/decrypt_readiness";

export const ROW_STALL_MS = 30_000;

export function use_row_text_state(email: InboxEmail) {
  const state = row_text_state(email);
  const is_pending = state.is_preview_pending;
  const [has_waited, set_has_waited] = useState(false);

  useEffect(() => {
    if (!is_pending) return;

    const timer = setTimeout(() => set_has_waited(true), ROW_STALL_MS);

    return () => {
      clearTimeout(timer);
      set_has_waited(false);
    };
  }, [is_pending]);

  const is_stalled = has_waited && is_pending;

  if (!is_stalled) {
    return {
      ...state,
      is_stalled: state.is_unreadable && !is_decrypt_failed(email.id),
    };
  }

  return {
    is_sender_pending: false,
    is_subject_pending: false,
    is_preview_pending: false,
    is_unreadable: !email.subject,
    is_stalled,
  };
}
