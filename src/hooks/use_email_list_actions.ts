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
import type {
  InboxEmail,
  EmailListState,
  MailItemMetadata,
} from "@/types/email";

import { useCallback } from "react";

import {
  MAIL_EVENTS,
  emit_mail_changed,
  emit_mail_item_updated,
  type MailItemUpdatedEventDetail,
} from "./mail_events";
import {
  mark_view_stale,
  remove_email_from_view_cache,
} from "./email_list_cache";

import {
  patch_mail_item_metadata,
  report_spam_sender,
} from "@/services/api/mail";
import {
  batch_archive as api_batch_archive,
  batch_unarchive as api_batch_unarchive,
} from "@/services/api/archive";
import {
  adjust_stats_unread,
  adjust_stats_inbox,
  adjust_stats_trash,
  adjust_stats_sent,
  adjust_stats_archived,
} from "@/hooks/use_mail_stats";
import {
  conversation_has_unread_sibling,
  read_clears_conversation,
} from "@/hooks/unread_read_delta";
import {
  decrypt_mail_metadata,
  encrypt_mail_metadata,
  bulk_update_metadata_by_ids,
} from "@/services/crypto/mail_metadata";
import {
  remove_ids as remove_index_ids,
  reindex_ids,
  set_ids_read,
} from "@/services/category_index";
import { sync_thread_spam } from "@/services/trash_state";
import { mark_conversation_read } from "@/hooks/mark_conversation_read";
import { update_item_metadata } from "@/services/crypto/mail_metadata_writer";
import {
  begin_read_change,
  is_read_ticket_current,
} from "@/services/read_intent";
import { ignore_error } from "@/lib/ignore_error";
import { compare_timestamps_desc } from "@/utils/email_timestamp";
import { is_spam_reportable } from "@/lib/utils";
import { unarchive_keeps_row } from "./view_membership";
import { grow_list_total } from "./email_list_helpers";

interface UseEmailListActionsParams {
  state: EmailListState;
  set_state: React.Dispatch<React.SetStateAction<EmailListState>>;
  update_email: (id: string, updates: Partial<InboxEmail>) => void;
  remove_email: (id: string) => void;
  refresh: () => void;
  conversation_grouping?: boolean;
  current_view?: string;
}

export function use_email_list_actions({
  state,
  set_state,
  update_email,
  remove_email,
  refresh,
  conversation_grouping,
  current_view,
}: UseEmailListActionsParams) {
  const api_update = useCallback(
    async (
      id: string,
      updates: Partial<{
        is_read: boolean;
        is_starred: boolean;
        is_pinned: boolean;
        is_trashed: boolean;
        is_archived: boolean;
        is_spam: boolean;
      }>,
      emit_full_refresh = false,
    ) => {
      const email = state.emails.find((e) => e.id === id);
      let current_metadata: MailItemMetadata | null = null;

      if (email?.encrypted_metadata && email?.metadata_nonce) {
        current_metadata = await decrypt_mail_metadata(
          email.encrypted_metadata,
          email.metadata_nonce,
          email.metadata_version,
        );
      }

      if (!current_metadata) {
        current_metadata = {
          is_read: email?.is_read ?? false,
          is_starred: email?.is_starred ?? false,
          is_pinned: email?.is_pinned ?? false,
          is_trashed: email?.is_trashed ?? false,
          is_archived: email?.is_archived ?? false,
          is_spam: email?.is_spam ?? false,
          size_bytes: 0,
          has_attachments: email?.has_attachment ?? false,
          attachment_count: 0,
          message_ts: new Date().toISOString(),
          item_type: email?.item_type ?? "received",
        };
      }

      const now = new Date().toISOString();
      const updated_metadata: MailItemMetadata = {
        ...current_metadata,
        is_read: updates.is_read ?? current_metadata.is_read,
        is_starred: updates.is_starred ?? current_metadata.is_starred,
        is_pinned: updates.is_pinned ?? current_metadata.is_pinned,
        is_trashed: updates.is_trashed ?? current_metadata.is_trashed,
        is_archived: updates.is_archived ?? current_metadata.is_archived,
        is_spam: updates.is_spam ?? current_metadata.is_spam,
        updated_at: now,
      };

      if (updates.is_trashed === true && !updated_metadata.trashed_at) {
        updated_metadata.trashed_at = now;
      } else if (updates.is_trashed === false) {
        updated_metadata.trashed_at = undefined;
      }

      const encrypted = await encrypt_mail_metadata(updated_metadata);

      if (encrypted) {
        const result = await patch_mail_item_metadata(id, {
          encrypted_metadata: encrypted.encrypted_metadata,
          metadata_nonce: encrypted.metadata_nonce,
          ...updates,
        });

        if (result.data) {
          update_email(id, {
            ...updates,
            encrypted_metadata: encrypted.encrypted_metadata,
            metadata_nonce: encrypted.metadata_nonce,
          } as Partial<InboxEmail>);
          if (emit_full_refresh) {
            emit_mail_changed();
          } else {
            emit_mail_item_updated({
              id,
              ...updates,
            } as MailItemUpdatedEventDetail);
          }

          return true;
        }

        return false;
      }

      return false;
    },
    [update_email, state.emails],
  );

  const toggle_star = useCallback(
    async (id: string) => {
      const email = state.emails.find((e) => e.id === id);

      if (email) await api_update(id, { is_starred: !email.is_starred });
    },
    [state.emails, api_update],
  );

  const toggle_pin = useCallback(
    async (id: string) => {
      const email = state.emails.find((e) => e.id === id);

      if (email) await api_update(id, { is_pinned: !email.is_pinned });
    },
    [state.emails, api_update],
  );

  const mark_read = useCallback(
    async (id: string) => {
      const email = state.emails.find((e) => e.id === id);

      if (email) {
        const new_read_state = !email.is_read;
        const conversation_options = {
          thread_token: email.thread_token,
          thread_message_count: email.thread_message_count,
          grouped_count: email.grouped_email_ids?.length,
          conversation_grouping,
          acted_id: id,
        };
        const should_adjust_unread =
          email.item_type === "received" &&
          (new_read_state
            ? read_clears_conversation(conversation_options)
            : !conversation_has_unread_sibling(conversation_options));

        if (should_adjust_unread) {
          adjust_stats_unread(new_read_state ? -1 : 1);
        }

        const read_ticket = begin_read_change([id]);
        let success = false;
        let encrypted:
          { encrypted_metadata: string; metadata_nonce: string } | undefined;

        try {
          const result = await update_item_metadata(
            id,
            {
              encrypted_metadata: email.encrypted_metadata,
              metadata_nonce: email.metadata_nonce,
              metadata_version: email.metadata_version,
            },
            { is_read: new_read_state },
          );

          success = result.success;
          encrypted = result.encrypted;
        } catch {
          success = false;
        }

        if (!is_read_ticket_current(id, read_ticket)) return;

        if (!success) {
          if (should_adjust_unread) {
            adjust_stats_unread(new_read_state ? 1 : -1);
          }

          return;
        }

        update_email(id, {
          is_read: new_read_state,
          ...(encrypted && {
            encrypted_metadata: encrypted.encrypted_metadata,
            metadata_nonce: encrypted.metadata_nonce,
          }),
        } as Partial<InboxEmail>);
        emit_mail_item_updated({
          id,
          is_read: new_read_state,
        } as MailItemUpdatedEventDetail);
        set_ids_read([id], new_read_state);
        if (new_read_state && email.item_type === "received") {
          mark_conversation_read(conversation_options);
        }
      }
    },
    [state.emails, update_email, conversation_grouping],
  );

  const delete_email = useCallback(
    async (id: string) => {
      const email_to_restore = state.emails.find((e) => e.id === id);
      const is_received = email_to_restore?.item_type === "received";
      const is_sent = email_to_restore?.item_type === "sent";
      const should_adjust_unread = is_received && !email_to_restore?.is_read;
      const all_ids =
        email_to_restore?.grouped_email_ids &&
        email_to_restore.grouped_email_ids.length > 1
          ? email_to_restore.grouped_email_ids
          : [id];

      remove_email(id);
      remove_index_ids(all_ids);
      for (const aid of all_ids) {
        remove_email_from_view_cache(aid);
      }
      if (should_adjust_unread) {
        adjust_stats_unread(-1);
      }
      if (is_received) {
        adjust_stats_inbox(-1);
      } else if (is_sent) {
        adjust_stats_sent(-1);
      }
      adjust_stats_trash(all_ids.length);

      const result = await bulk_update_metadata_by_ids(all_ids, {
        is_trashed: true,
      });

      if (result.success) {
        mark_view_stale("trash");
        emit_mail_item_updated({
          id,
          is_trashed: true,
        } as MailItemUpdatedEventDetail);
      } else {
        reindex_ids(all_ids);
        if (should_adjust_unread) {
          adjust_stats_unread(1);
        }
        if (is_received) {
          adjust_stats_inbox(1);
        } else if (is_sent) {
          adjust_stats_sent(1);
        }
        adjust_stats_trash(-all_ids.length);
        if (email_to_restore) {
          set_state((prev) => ({
            ...prev,
            emails: [...prev.emails, email_to_restore].sort((a, b) =>
              compare_timestamps_desc(
                a.raw_timestamp || a.timestamp,
                b.raw_timestamp || b.timestamp,
              ),
            ),
            total_messages: grow_list_total(prev.total_messages, 1),
          }));
        }
      }
    },
    [state.emails, remove_email, set_state],
  );

  const archive_email = useCallback(
    async (id: string) => {
      const email_to_restore = state.emails.find((e) => e.id === id);
      const is_received = email_to_restore?.item_type === "received";
      const should_adjust_unread = is_received && !email_to_restore?.is_read;
      const all_ids =
        email_to_restore?.grouped_email_ids &&
        email_to_restore.grouped_email_ids.length > 1
          ? email_to_restore.grouped_email_ids
          : [id];

      remove_email(id);
      remove_index_ids(all_ids);
      for (const aid of all_ids) {
        remove_email_from_view_cache(aid);
      }
      if (should_adjust_unread) {
        adjust_stats_unread(-1);
      }
      if (is_received) {
        adjust_stats_inbox(-1);
      }
      adjust_stats_archived(all_ids.length);
      const result = await api_batch_archive({ ids: all_ids, tier: "hot" });

      if (result.data?.success) {
        void bulk_update_metadata_by_ids(all_ids, { is_archived: true }).catch(
          (caught) =>
            ignore_error(
              "hooks/use_email_list_actions:use_email_list_actions",
              caught,
            ),
        );
      }

      if (!result.data?.success) {
        reindex_ids(all_ids);
        if (should_adjust_unread) {
          adjust_stats_unread(1);
        }
        if (is_received) {
          adjust_stats_inbox(1);
        }
        adjust_stats_archived(-all_ids.length);
        if (email_to_restore) {
          set_state((prev) => ({
            ...prev,
            emails: [...prev.emails, email_to_restore].sort((a, b) =>
              compare_timestamps_desc(
                a.raw_timestamp || a.timestamp,
                b.raw_timestamp || b.timestamp,
              ),
            ),
            total_messages: grow_list_total(prev.total_messages, 1),
          }));
        }
        emit_mail_changed();
      } else {
        emit_mail_item_updated({
          id,
          is_archived: true,
        } as MailItemUpdatedEventDetail);
      }
    },
    [state.emails, remove_email, set_state],
  );

  const unarchive_email = useCallback(
    async (id: string) => {
      const email = state.emails.find((e) => e.id === id);
      const is_received = email?.item_type === "received";
      const should_adjust_unread = is_received && !email?.is_read;
      const keeps_row =
        current_view !== undefined && unarchive_keeps_row(current_view);

      if (keeps_row) update_email(id, { is_archived: false });
      else remove_email(id);
      if (should_adjust_unread) {
        adjust_stats_unread(1);
      }
      if (is_received) {
        adjust_stats_inbox(1);
      }
      adjust_stats_archived(-1);
      const result = await api_batch_unarchive({ ids: [id] });

      if (result.data?.success) {
        try {
          await bulk_update_metadata_by_ids([id], { is_archived: false });
        } catch {
          void 0;
        }
        reindex_ids([id]);
        emit_mail_item_updated({
          id,
          is_archived: false,
        } as MailItemUpdatedEventDetail);
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        }, 300);
      }

      if (!result.data?.success) {
        if (should_adjust_unread) {
          adjust_stats_unread(-1);
        }
        if (is_received) {
          adjust_stats_inbox(-1);
        }
        adjust_stats_archived(1);
        refresh();
      }
    },
    [state.emails, current_view, update_email, remove_email, refresh],
  );

  const mark_spam = useCallback(
    async (id: string) => {
      const email = state.emails.find((e) => e.id === id);

      if (email && !is_spam_reportable(email)) return;

      const is_received = email?.item_type === "received";
      const should_adjust_unread = is_received && !email?.is_read;
      const all_ids =
        email?.grouped_email_ids && email.grouped_email_ids.length > 1
          ? email.grouped_email_ids
          : [id];

      remove_email(id);
      remove_index_ids(all_ids);
      for (const aid of all_ids) {
        remove_email_from_view_cache(aid);
      }
      if (should_adjust_unread) {
        adjust_stats_unread(-1);
      }
      if (is_received) {
        adjust_stats_inbox(-1);
      }

      const result = await bulk_update_metadata_by_ids(all_ids, {
        is_spam: true,
        is_trashed: false,
      });

      if (result.success) {
        await sync_thread_spam([email?.thread_token], true);
        emit_mail_item_updated({
          id,
          is_spam: true,
          is_trashed: false,
        } as MailItemUpdatedEventDetail);
        if (email?.sender_email) {
          report_spam_sender(email.sender_email).catch((caught) =>
            ignore_error(
              "hooks/use_email_list_actions:use_email_list_actions",
              caught,
            ),
          );
        }
      } else {
        reindex_ids(all_ids);
        if (should_adjust_unread) {
          adjust_stats_unread(1);
        }
        if (is_received) {
          adjust_stats_inbox(1);
        }
        refresh();
      }
    },
    [state.emails, remove_email, refresh],
  );

  return {
    toggle_star,
    toggle_pin,
    mark_read,
    delete_email,
    archive_email,
    unarchive_email,
    mark_spam,
  };
}
