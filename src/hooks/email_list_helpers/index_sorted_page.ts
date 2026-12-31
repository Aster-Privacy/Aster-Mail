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
import type { InboxSortField } from "@/services/api/preferences";
import type { SortOrder } from "@/services/mail_sort/sort_keys";

import { mail_to_email_safe } from "./mapping";

import {
  build_sorted_listing,
  read_listing_rows,
} from "@/services/mail_sort/sorted_listing";
import { resolve_sender_profiles } from "@/services/api/sender_profiles";
import {
  apply_flag_intents,
  is_removal_intended,
} from "@/services/read_intent";
import { type FormatOptions } from "@/utils/date_format";

export const INDEX_ACQUIRE_TIMEOUT_MS = 1500;

export interface IndexSortedPage {
  emails: InboxEmail[];
  total: number;
  has_more: boolean;
  raw_consumed: number;
}

function within(ms: number): Promise<null> {
  return new Promise((resolve) => setTimeout(() => resolve(null), ms));
}

export async function fetch_index_sorted_page(
  view: string,
  signal: AbortSignal,
  format_options: FormatOptions,
  user_email: string,
  limit: number,
  offset: number,
  conversation_grouping: boolean,
  field: Exclude<InboxSortField, "date">,
  order: SortOrder,
  with_attachments = false,
): Promise<IndexSortedPage | null | "unavailable"> {
  if (!user_email) return "unavailable";

  const { acquire_search_index } =
    await import("@/hooks/use_search/index_cache");
  const index = await Promise.race([
    acquire_search_index(user_email, false).catch(() => null),
    within(INDEX_ACQUIRE_TIMEOUT_MS),
  ]);

  if (signal.aborted) return null;
  if (!index || !index.complete || index.user_email !== user_email) {
    return "unavailable";
  }

  const listing = await build_sorted_listing(
    index,
    view,
    field,
    order,
    conversation_grouping,
    () => signal.aborted,
    { with_attachments },
  );

  if (signal.aborted) return null;
  if (!listing) return "unavailable";

  const rows = (await read_listing_rows(index, listing, offset, limit)).filter(
    (row) => !is_removal_intended(row.item.id),
  );

  if (signal.aborted) return null;

  const senders = rows
    .map((row) => row.entry.envelope?.from?.email)
    .filter((email): email is string => !!email);

  if (senders.length > 0) await resolve_sender_profiles(senders);

  const fetched_at = Date.now();
  const mapped = rows.flatMap((row) => {
    const item = conversation_grouping
      ? {
          ...row.item,
          thread_message_count: row.count,
          thread_unread_count: row.unread,
          size_bytes: row.size,
        }
      : row.item;
    const email = mail_to_email_safe(
      item,
      row.entry.envelope,
      row.entry.metadata,
      format_options,
      { collapsed_threads: conversation_grouping },
    );

    return email ? [email] : [];
  });

  const total = listing.groups.length;

  return {
    emails: apply_flag_intents(mapped, fetched_at),
    total,
    has_more: offset + limit < total,
    raw_consumed: Math.min(limit, Math.max(0, total - offset)),
  };
}
