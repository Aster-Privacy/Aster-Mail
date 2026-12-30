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
import { is_moved_out_of_sent } from "@/services/sent_moves";
import type { EmailListState, InboxEmail } from "@/types/email";
import type { BulkActionResult } from "@/hooks/bulk_action_result";
import type {
  BulkDeleteOptions,
  FetchPageOptions,
} from "@/hooks/email_list_types";
import type { RestoredEmailEntry } from "@/hooks/email_list_helpers";
import type { ListRemovalTarget } from "@/hooks/list_removal";

import { useCallback, useMemo, type MutableRefObject } from "react";

import { archive_keeps_row, unarchive_keeps_row } from "./view_membership";
import { leave_source_folder_on_archive } from "./archive_source_folder";
import {
  DEFAULT_PAGE_SIZE,
  expand_email_ids,
  grow_list_total,
  insert_emails_at,
  trashes_whole_thread,
} from "./email_list_helpers";

import { begin_list_removal } from "@/hooks/list_removal";
import { bulk_action_result } from "@/hooks/bulk_action_result";
import { bulk_update_metadata_by_ids } from "@/services/crypto/mail_metadata";
import { set_threads_trashed } from "@/services/trash_state";
import { batched_archive, batched_unarchive } from "@/services/api/archive";
import {
  adjust_stats_unread as adjust_unread_count,
  adjust_stats_inbox as adjust_inbox_count,
  adjust_stats_trash as adjust_trash_count,
  adjust_stats_sent as adjust_sent_count,
  adjust_stats_archived,
} from "@/hooks/use_mail_stats";
import {
  stale_all_view_caches,
  remove_email_from_view_cache,
} from "@/hooks/email_list_cache";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import {
  remove_ids as remove_index_ids,
  remove_thread_entries,
  reindex_ids,
} from "@/services/category_index";

interface UseEmailListBulkParams {
  state: EmailListState;
  set_state: React.Dispatch<React.SetStateAction<EmailListState>>;
  fetch_page_ref: MutableRefObject<
    | ((
        page: number,
        limit: number,
        options?: FetchPageOptions,
      ) => Promise<unknown>)
    | null
  >;
  page_ref?: MutableRefObject<number>;
  windowed_page_ref?: MutableRefObject<boolean>;
  page_size?: number;
  current_view?: string;
}

interface CountDeltas {
  unread_received: number;
  received: number;
  sent: number;
  message_count: number;
}

function group_size(email: InboxEmail, whole_thread: boolean): number {
  if (whole_thread) {
    return email.thread_message_count && email.thread_message_count > 1
      ? email.thread_message_count
      : 1;
  }

  return expand_email_ids(email).length;
}

function count_deltas(
  emails: InboxEmail[],
  is_whole_thread: (email: InboxEmail) => boolean = (e) => !!e.thread_token,
): CountDeltas {
  const size = (e: InboxEmail) => group_size(e, is_whole_thread(e));

  return {
    unread_received: emails
      .filter((e) => e.item_type === "received" && !e.is_read)
      .reduce((sum, e) => sum + size(e), 0),
    received: emails
      .filter((e) => e.item_type === "received")
      .reduce((sum, e) => sum + size(e), 0),
    sent: emails
      .filter((e) => e.item_type === "sent" && !is_moved_out_of_sent(e))
      .reduce((sum, e) => sum + size(e), 0),
    message_count: emails.reduce((sum, e) => sum + size(e), 0),
  };
}

export function use_email_list_bulk({
  state,
  set_state,
  fetch_page_ref,
  page_ref,
  windowed_page_ref,
  page_size = DEFAULT_PAGE_SIZE,
  current_view = "",
}: UseEmailListBulkParams) {
  const set_archived_flag = useCallback(
    (ids: Set<string>, is_archived: boolean) => {
      set_state((prev) => ({
        ...prev,
        emails: prev.emails.map((e) =>
          ids.has(e.id) ? { ...e, is_archived } : e,
        ),
      }));
    },
    [set_state],
  );

  const removal_target = useMemo<ListRemovalTarget>(
    () => ({
      remove_emails: (ids) => {
        const id_set = new Set(ids);

        set_state((prev) => {
          const emails = prev.emails.filter((e) => !id_set.has(e.id));

          if (emails.length === prev.emails.length) return prev;

          return {
            ...prev,
            emails,
            total_messages: Math.max(
              0,
              prev.total_messages - (prev.emails.length - emails.length),
            ),
          };
        });
      },
      restore_emails: (entries: RestoredEmailEntry[]) => {
        if (entries.length === 0) return;
        set_state((prev) => {
          const emails = insert_emails_at(prev.emails, entries);

          if (emails === prev.emails) return prev;

          return {
            ...prev,
            emails,
            total_messages: grow_list_total(
              prev.total_messages,
              emails.length - prev.emails.length,
            ),
          };
        });
      },
    }),
    [set_state],
  );

  const refill_if_empty = useCallback(() => {
    set_state((prev) => {
      if (prev.emails.length === 0 && prev.has_more) {
        const page = windowed_page_ref?.current
          ? Math.max(0, page_ref?.current ?? 0)
          : 0;

        void fetch_page_ref.current?.(page, page_size, {
          silent: true,
          force: true,
        });
      }

      return prev;
    });
  }, [set_state, fetch_page_ref, page_ref, windowed_page_ref, page_size]);

  const bulk_delete = useCallback(
    async (
      ids: string[],
      options?: BulkDeleteOptions,
    ): Promise<BulkActionResult> => {
      if (ids.length === 0) return bulk_action_result([]);

      const id_set = new Set(ids);
      const selected_emails = state.emails.filter((e) => id_set.has(e.id));
      const is_whole_thread = (e: InboxEmail) =>
        trashes_whole_thread(e, options?.conversation_grouping);
      const threaded_emails = selected_emails.filter(is_whole_thread);
      const non_threaded_emails = selected_emails.filter(
        (e) => !is_whole_thread(e),
      );
      const non_threaded_ids = non_threaded_emails.flatMap(expand_email_ids);
      const deltas = count_deltas(selected_emails, is_whole_thread);
      const removal = begin_list_removal(state.emails, ids, removal_target);

      const thread_removed_ids = new Map<string, string[]>();

      remove_index_ids(Array.from(new Set([...ids, ...non_threaded_ids])));
      for (const email of threaded_emails) {
        if (email.thread_token && !thread_removed_ids.has(email.thread_token)) {
          thread_removed_ids.set(
            email.thread_token,
            remove_thread_entries(email.thread_token),
          );
        }
      }
      for (const id of ids) {
        remove_email_from_view_cache(id);
      }
      for (const nid of non_threaded_ids) {
        remove_email_from_view_cache(nid);
      }
      if (deltas.unread_received > 0) {
        adjust_unread_count(-deltas.unread_received);
      }
      if (deltas.received > 0) {
        adjust_inbox_count(-deltas.received);
      }
      if (deltas.sent > 0) {
        adjust_sent_count(-deltas.sent);
      }
      adjust_trash_count(deltas.message_count);

      const failed_email_ids = new Set<string>();
      const unique_thread_tokens = Array.from(
        new Set(threaded_emails.map((e) => e.thread_token as string)),
      );
      let failed_tokens: Set<string>;

      try {
        const thread_result = await set_threads_trashed(
          unique_thread_tokens.map((token) => ({
            thread_token: token,
            known_ids: threaded_emails
              .filter((e) => e.thread_token === token)
              .flatMap(expand_email_ids),
          })),
          true,
        );

        failed_tokens = new Set(thread_result.failed_tokens);
      } catch {
        failed_tokens = new Set(unique_thread_tokens);
      }

      for (const email of threaded_emails) {
        if (email.thread_token && failed_tokens.has(email.thread_token)) {
          failed_email_ids.add(email.id);
        }
      }

      if (non_threaded_ids.length > 0) {
        let failed_message_ids: string[];

        try {
          const result = await bulk_update_metadata_by_ids(non_threaded_ids, {
            is_trashed: true,
          });

          failed_message_ids = result.failed_ids;
        } catch {
          failed_message_ids = non_threaded_ids;
        }

        const failed_message_set = new Set(failed_message_ids);

        for (const email of non_threaded_emails) {
          if (
            expand_email_ids(email).some((id) => failed_message_set.has(id))
          ) {
            failed_email_ids.add(email.id);
          }
        }
      }

      const failed_emails = selected_emails.filter((e) =>
        failed_email_ids.has(e.id),
      );

      if (failed_emails.length > 0) {
        const restored = count_deltas(failed_emails, is_whole_thread);

        reindex_ids(
          Array.from(
            new Set(
              failed_emails.flatMap((email) =>
                email.thread_token && is_whole_thread(email)
                  ? [
                      email.id,
                      ...(thread_removed_ids.get(email.thread_token) ?? []),
                    ]
                  : expand_email_ids(email),
              ),
            ),
          ),
        );
        if (restored.unread_received > 0) {
          adjust_unread_count(restored.unread_received);
        }
        if (restored.received > 0) {
          adjust_inbox_count(restored.received);
        }
        if (restored.sent > 0) {
          adjust_sent_count(restored.sent);
        }
        adjust_trash_count(-restored.message_count);
      }
      removal.settle(failed_email_ids);
      if (failed_email_ids.size < ids.length) {
        refill_if_empty();
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        }, 300);
      }

      return { ...bulk_action_result(ids, failed_email_ids), removal };
    },
    [state.emails, removal_target, refill_if_empty],
  );

  const bulk_archive = useCallback(
    async (ids: string[]): Promise<BulkActionResult> => {
      if (ids.length === 0) return bulk_action_result([]);

      const id_set = new Set(ids);
      const selected_emails = state.emails.filter((e) => id_set.has(e.id));
      const expanded_ids = Array.from(
        new Set(selected_emails.flatMap(expand_email_ids)),
      );
      const deltas = count_deltas(selected_emails);
      const keeps_row = archive_keeps_row(current_view);

      const removal = keeps_row
        ? null
        : begin_list_removal(state.emails, ids, removal_target);

      if (keeps_row) set_archived_flag(id_set, true);
      remove_index_ids(expanded_ids);
      if (deltas.unread_received > 0) {
        adjust_unread_count(-deltas.unread_received);
      }
      if (deltas.received > 0) {
        adjust_inbox_count(-deltas.received);
      }
      adjust_stats_archived(expanded_ids.length);
      stale_all_view_caches();

      let failed_message_ids: string[];

      try {
        const result = await batched_archive(expanded_ids, "hot");

        failed_message_ids = result.failed_ids;
      } catch {
        failed_message_ids = expanded_ids;
      }

      const failed_message_set = new Set(failed_message_ids);
      const failed_emails = selected_emails.filter((e) =>
        expand_email_ids(e).some((id) => failed_message_set.has(id)),
      );

      if (failed_emails.length > 0) {
        const restored = count_deltas(failed_emails);
        const restored_ids = Array.from(
          new Set(failed_emails.flatMap(expand_email_ids)),
        );

        reindex_ids(restored_ids);
        if (restored.unread_received > 0) {
          adjust_unread_count(restored.unread_received);
        }
        if (restored.received > 0) {
          adjust_inbox_count(restored.received);
        }
        adjust_stats_archived(-restored_ids.length);
        if (keeps_row) {
          set_archived_flag(new Set(failed_emails.map((e) => e.id)), false);
        }
      }
      removal?.settle(failed_emails.map((e) => e.id));

      const archived_ids = expanded_ids.filter(
        (id) => !failed_message_set.has(id),
      );

      if (archived_ids.length > 0) {
        await leave_source_folder_on_archive(archived_ids, current_view);

        let blob_updated = false;

        try {
          const blob_result = await bulk_update_metadata_by_ids(archived_ids, {
            is_archived: true,
          });

          blob_updated = blob_result.success;
        } catch {
          blob_updated = false;
        }
        if (!blob_updated) {
          reindex_ids(archived_ids);
        }
        refill_if_empty();
      }

      return {
        ...bulk_action_result(
          ids,
          failed_emails.map((e) => e.id),
        ),
        ...(removal ? { removal } : {}),
      };
    },
    [
      state.emails,
      removal_target,
      refill_if_empty,
      current_view,
      set_archived_flag,
    ],
  );

  const bulk_unarchive = useCallback(
    async (ids: string[]): Promise<BulkActionResult> => {
      if (ids.length === 0) return bulk_action_result([]);

      const id_set = new Set(ids);
      const selected_emails = state.emails.filter((e) => id_set.has(e.id));
      const expanded_ids = Array.from(
        new Set(selected_emails.flatMap(expand_email_ids)),
      );
      const deltas = count_deltas(selected_emails);
      const keeps_row = unarchive_keeps_row(current_view);

      const removal = keeps_row
        ? null
        : begin_list_removal(state.emails, ids, removal_target);

      if (keeps_row) set_archived_flag(id_set, false);
      if (deltas.unread_received > 0) {
        adjust_unread_count(deltas.unread_received);
      }
      if (deltas.received > 0) {
        adjust_inbox_count(deltas.received);
      }
      adjust_stats_archived(-expanded_ids.length);
      stale_all_view_caches();

      let failed_message_ids: string[];

      try {
        const result = await batched_unarchive(expanded_ids);

        failed_message_ids = result.failed_ids;
      } catch {
        failed_message_ids = expanded_ids;
      }

      const failed_message_set = new Set(failed_message_ids);
      const failed_emails = selected_emails.filter((e) =>
        expand_email_ids(e).some((id) => failed_message_set.has(id)),
      );

      if (failed_emails.length > 0) {
        const restored = count_deltas(failed_emails);
        const restored_ids = Array.from(
          new Set(failed_emails.flatMap(expand_email_ids)),
        );

        if (restored.unread_received > 0) {
          adjust_unread_count(-restored.unread_received);
        }
        if (restored.received > 0) {
          adjust_inbox_count(-restored.received);
        }
        adjust_stats_archived(restored_ids.length);
        if (keeps_row) {
          set_archived_flag(new Set(failed_emails.map((e) => e.id)), true);
        }
      }
      removal?.settle(failed_emails.map((e) => e.id));

      const unarchived_ids = expanded_ids.filter(
        (id) => !failed_message_set.has(id),
      );

      if (unarchived_ids.length > 0) {
        try {
          await bulk_update_metadata_by_ids(unarchived_ids, {
            is_archived: false,
          });
        } catch {
          void 0;
        }
        reindex_ids(unarchived_ids);
        refill_if_empty();

        setTimeout(() => {
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        }, 300);
      }

      return {
        ...bulk_action_result(
          ids,
          failed_emails.map((e) => e.id),
        ),
        ...(removal ? { removal } : {}),
      };
    },
    [
      state.emails,
      removal_target,
      refill_if_empty,
      current_view,
      set_archived_flag,
    ],
  );

  return {
    bulk_delete,
    bulk_archive,
    bulk_unarchive,
  };
}
