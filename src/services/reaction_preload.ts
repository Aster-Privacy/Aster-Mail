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
import type { MailItem, ReactionSummary } from "@/services/api/mail";
import type { DecryptedThreadMessage } from "@/types/thread";

import { ignore_error } from "@/lib/ignore_error";
import { get_current_account } from "@/services/account_manager";
import {
  REACTION_PAINT_WAIT_MS,
  settle_within,
} from "@/services/load_deadline";
import { received_reactions } from "@/services/received_reactions";
import { resolve_reaction_emojis } from "@/services/thread_service";

export function start_reactions(
  reactions: ReactionSummary[] | undefined,
  user_email: string | undefined,
  owner?: string | null,
): Promise<ReactionSummary[] | undefined> | null {
  if (!reactions?.length || !user_email) return null;

  const reacted = {
    reactions: received_reactions(reactions),
  } as DecryptedThreadMessage;

  return resolve_reaction_emojis([reacted], user_email, owner).then(
    () => reacted.reactions,
    (caught) => {
      ignore_error("services/reaction_preload:start_reactions", caught);

      return reacted.reactions;
    },
  );
}

export async function attach_reactions(
  message: DecryptedThreadMessage,
  ready: Promise<ReactionSummary[] | undefined> | null,
): Promise<void> {
  if (!ready) return;

  const resolved = await settle_within(
    ready,
    REACTION_PAINT_WAIT_MS,
    () => undefined,
  );

  if (resolved) message.reactions = resolved;
}

export function prime_item_reactions(item: MailItem): void {
  if (!item.reactions?.length) return;

  get_current_account()
    .then((account) =>
      start_reactions(item.reactions, account?.user.email ?? undefined),
    )
    .catch((caught) =>
      ignore_error("services/reaction_preload:prime_item_reactions", caught),
    );
}
