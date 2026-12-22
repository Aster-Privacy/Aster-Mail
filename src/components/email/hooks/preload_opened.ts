//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { PreloadedEmail } from "@/components/email/hooks/preload_cache_store";

import {
  claim_in_flight_preload,
  get_preload_account_epoch,
  get_preload_generation,
  is_preloaded_for_user,
} from "@/components/email/hooks/preload_cache_store";

interface OpenedPreload {
  generation: number;
  entry: Promise<PreloadedEmail | null>;
  settle: (entry: PreloadedEmail | null) => void;
}

const opened_preloads = new Map<string, OpenedPreload>();

export function track_opened_preload(
  email_id: string,
  generation: number,
): (entry: PreloadedEmail | null) => void {
  let resolve_entry!: (entry: PreloadedEmail | null) => void;
  const tracked: OpenedPreload = {
    generation,
    entry: new Promise((resolve) => {
      resolve_entry = resolve;
    }),
    settle: (entry) => {
      resolve_entry(entry);
      if (!entry && opened_preloads.get(email_id) === tracked) {
        opened_preloads.delete(email_id);
      }
    },
  };

  opened_preloads.set(email_id, tracked);

  return tracked.settle;
}

export async function await_opened_preload(
  email_id: string,
  conversation_grouping: boolean,
  user_email?: string | null,
): Promise<PreloadedEmail | null> {
  const tracked = opened_preloads.get(email_id);

  if (!tracked || !claim_in_flight_preload(email_id)) return null;

  const entry = await tracked.entry;

  if (!entry) return null;
  if (tracked.generation !== get_preload_generation()) return null;
  if (entry.vault_account_epoch !== get_preload_account_epoch()) return null;
  if (!is_preloaded_for_user(entry, user_email)) return null;
  if (entry.conversation_grouping !== conversation_grouping) return null;

  return entry;
}

export function pending_after_opened(entry: PreloadedEmail): number {
  if (!entry.conversation_grouping || !entry.mail_item.thread_token) return 0;

  return Math.max(0, (entry.mail_item.thread_message_count ?? 1) - 1);
}
