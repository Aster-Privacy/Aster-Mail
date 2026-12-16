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
  release_held_undo_sends,
  restore_held_compose_for_live_account,
} from "@/hooks/use_undo_send";
import { ignore_error } from "@/lib/ignore_error";

export function use_held_compose_release(): void {
  const { user, vault, is_authenticated } = use_auth();
  const user_id = user?.id ?? null;

  useEffect(() => {
    if (!is_authenticated || !user_id) return;

    release_held_undo_sends();

    if (!vault) return;

    draft_manager
      .release_held_saves(vault)
      .catch((caught) => {
        ignore_error("hooks/use_held_compose_release:release", caught);

        return 0;
      })
      .then(() =>
        restore_held_compose_for_live_account(
          (id) =>
            id.startsWith(HELD_DRAFT_PREFIX) &&
            draft_manager.has_held_save(id.slice(HELD_DRAFT_PREFIX.length)),
        ),
      )
      .catch((caught) =>
        ignore_error("hooks/use_held_compose_release:restore", caught),
      );
  }, [is_authenticated, user_id, vault]);
}
