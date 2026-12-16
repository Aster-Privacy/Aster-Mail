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
import { useEffect } from "react";

import { use_auth } from "@/contexts/auth_context";
import {
  draft_manager,
  HELD_DRAFT_PREFIX,
} from "@/services/crypto/encrypted_drafts";
import {
  on_undo_send_consumer_ready,
  release_held_undo_sends,
  restore_held_compose_for_live_account,
} from "@/hooks/use_undo_send";
import { ignore_error } from "@/lib/ignore_error";

const RELEASE_RETRY_MS = 30_000;
const RELEASE_RETRY_LIMIT = 5;

function still_held_save(id: string): boolean {
  return (
    id.startsWith(HELD_DRAFT_PREFIX) &&
    draft_manager.has_held_save(id.slice(HELD_DRAFT_PREFIX.length))
  );
}

export function use_held_compose_release(): void {
  const { user, vault, is_authenticated } = use_auth();
  const user_id = user?.id ?? null;

  useEffect(() => {
    if (!is_authenticated || !user_id) return;

    return on_undo_send_consumer_ready(() => {
      release_held_undo_sends();
      restore_held_compose_for_live_account(still_held_save).catch((caught) =>
        ignore_error("hooks/use_held_compose_release:consumer_ready", caught),
      );
    });
  }, [is_authenticated, user_id]);

  useEffect(() => {
    if (!is_authenticated || !user_id) return;

    release_held_undo_sends();

    if (!vault) return;

    let cancelled = false;
    let retry_timer: number | undefined;
    let attempts = 0;

    const release = (): Promise<number> =>
      draft_manager.release_held_saves(vault).catch((caught) => {
        ignore_error("hooks/use_held_compose_release:release", caught);

        return 0;
      });

    const retry_later = (): void => {
      if (cancelled || attempts >= RELEASE_RETRY_LIMIT) return;
      if (draft_manager.held_save_count_for(user_id) === 0) return;
      attempts++;
      retry_timer = window.setTimeout(() => {
        release().then(retry_later, retry_later);
      }, RELEASE_RETRY_MS);
    };

    release()
      .then(() => restore_held_compose_for_live_account(still_held_save))
      .catch((caught) =>
        ignore_error("hooks/use_held_compose_release:restore", caught),
      )
      .finally(retry_later);

    return () => {
      cancelled = true;
      if (retry_timer !== undefined) window.clearTimeout(retry_timer);
    };
  }, [is_authenticated, user_id, vault]);
}
