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
import type { EditDraftData } from "@/components/compose/compose_shared";
import type { UndoSendEvent } from "@/hooks/use_undo_send";
import type { MutableRefObject } from "react";

import { useEffect, useRef } from "react";

import {
  draft_from_mobile_undo,
  draft_from_undone_send,
  undone_send_has_content,
} from "@/components/toast/undone_send_draft";
import { announce_undo_send_consumer } from "@/hooks/use_undo_send";
import { show_toast } from "@/components/toast/simple_toast";
import { get_active_translations } from "@/lib/i18n/translations";

export const MOBILE_COMPOSE_STASH_KEY = "astermail_mobile_compose";

interface MobileUndoRestoreOptions {
  is_compose_open: boolean;
  compose_open_ref: MutableRefObject<boolean>;
  open_restored: (draft: EditDraftData) => void;
}

export function use_mobile_undo_restore({
  is_compose_open,
  compose_open_ref,
  open_restored,
}: MobileUndoRestoreOptions): void {
  const open_ref = useRef(open_restored);

  open_ref.current = open_restored;

  useEffect(() => {
    const handle_undo_send = (event: Event) => {
      if (compose_open_ref.current) return;

      const { pending, payload, restore_key, opening, consume } = (
        event as CustomEvent<UndoSendEvent>
      ).detail;
      const draft =
        draft_from_mobile_undo(
          pending,
          payload,
          sessionStorage.getItem(MOBILE_COMPOSE_STASH_KEY),
        ) ??
        (pending && undone_send_has_content(pending, payload)
          ? draft_from_undone_send(pending, payload)
          : null);

      if (!draft) {
        consume?.();
        show_toast(get_active_translations().common.scheduled_email_cancelled);

        return;
      }

      opening?.();
      compose_open_ref.current = true;
      sessionStorage.removeItem(MOBILE_COMPOSE_STASH_KEY);
      open_ref.current({ ...draft, restore_key });
    };

    window.addEventListener("astermail:undo-send", handle_undo_send);

    return () =>
      window.removeEventListener("astermail:undo-send", handle_undo_send);
  }, [compose_open_ref]);

  useEffect(() => {
    if (!is_compose_open) announce_undo_send_consumer();
  }, [is_compose_open]);
}
