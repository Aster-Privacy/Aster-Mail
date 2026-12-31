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
import type { UseContextMenuActionsParams } from "./inbox_context_menu_types";

import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import {
  MAIL_EVENTS,
  emit_mail_changed,
  emit_mail_item_updated,
  emit_mail_items_removed,
} from "@/hooks/mail_events";
import {
  adjust_stats_unread,
  adjust_stats_starred,
  adjust_stats_trash,
  invalidate_mail_stats,
} from "@/hooks/use_mail_stats";
import {
  conversation_has_unread_sibling,
  read_clears_conversation,
} from "@/hooks/unread_read_delta";
import {
  compute_trash_deltas,
  compute_removal_deltas,
  compute_archive_deltas,
  apply_stat_deltas,
  revert_stat_deltas,
} from "@/hooks/use_stat_helpers";
import {
  mark_conversation_read,
  note_conversation_read_intent,
} from "@/hooks/mark_conversation_read";
import { remove_email_from_view_cache } from "@/hooks/email_list_cache";
import {
  archive_keeps_row,
  archive_source_folder,
} from "@/hooks/view_membership";
import {
  leave_source_folder_on_archive,
  return_to_source_folder_on_unarchive,
} from "@/hooks/archive_source_folder";
import {
  collect_restore_entries,
  is_outgoing_view,
  trashes_whole_thread,
} from "@/hooks/email_list_helpers";
import {
  remove_ids as remove_index_ids,
  remove_thread_entries,
  reindex_ids,
  set_ids_read,
} from "@/services/category_index";
import {
  permanent_delete_mail_item,
  batched_bulk_permanent_delete,
} from "@/services/api/mail";
import { set_thread_trashed, sync_thread_spam } from "@/services/trash_state";
import { is_list_email_in_trash } from "@/components/email/viewer_shared/trash_placement";
import {
  update_item_metadata,
  bulk_update_metadata_by_ids,
} from "@/services/crypto/mail_metadata";
import { batch_archive, batch_unarchive } from "@/services/api/archive";
import { resolve_conversation_archive_ids } from "@/hooks/conversation_archive_ids";
import {
  begin_read_change,
  clear_flag_intents,
  clear_read_intent,
  is_read_ticket_current,
  note_flag_intents,
} from "@/services/read_intent";
import { ignore_error } from "@/lib/ignore_error";
import { report_spam_with_retract } from "@/components/email/viewer_shared/report_phishing";
import { is_spam_reportable, spam_reportable_only } from "@/lib/utils";

export function build_core_context_menu_actions(
  params: UseContextMenuActionsParams,
) {
  const {
    t,
    current_view,
    get_emails,
    update_email,
    remove_email,
    remove_emails,
    restore_emails,
    is_drafts_view,
    is_scheduled_view,
    schedule_delete_drafts,
    cancel_scheduled,
    preferences,
  } = params;

  const is_trash_view = current_view === "trash";
  const is_outgoing = is_outgoing_view(current_view);

  const perform_delete = async (email: InboxEmail) => {
    if (is_scheduled_view) {
      const cancelled = await cancel_scheduled(email.id);

      if (cancelled) {
        show_action_toast({
          message: t("common.scheduled_email_cancelled"),
          action_type: "trash",
          email_ids: [email.id],
        });
      } else if (cancelled === false) {
        show_toast(t("common.failed_to_delete_emails"), "error");
      }

      return;
    }

    if (is_drafts_view) {
      schedule_delete_drafts([email.id]);

      show_action_toast({
        message: t("common.draft_deleted"),
        action_type: "trash",
        email_ids: [email.id],
      });

      return;
    }

    if (is_list_email_in_trash(email, current_view)) {
      const all_ids =
        is_trash_view &&
        email.grouped_email_ids &&
        email.grouped_email_ids.length > 1
          ? email.grouped_email_ids
          : [email.id];

      const restore_entries = collect_restore_entries(get_emails(), [email.id]);

      remove_email(email.id);
      for (const eid of all_ids) {
        remove_email_from_view_cache(eid);
      }
      const succeeded =
        all_ids.length === 1
          ? !!(await permanent_delete_mail_item(email.id)).data
          : (await batched_bulk_permanent_delete(all_ids)).success;

      if (succeeded) {
        adjust_stats_trash(-all_ids.length);
        emit_mail_items_removed({ ids: all_ids });
        show_action_toast({
          message:
            all_ids.length === 1
              ? t("common.email_permanently_deleted")
              : t("common.emails_permanently_deleted", {
                  count: all_ids.length,
                }),
          action_type: "trash",
          email_ids: all_ids,
          conversation_ids: [email.id],
        });
      } else {
        restore_emails(restore_entries);
        invalidate_mail_stats();
        show_toast(t("common.failed_to_permanently_delete"), "error");
      }

      return;
    }

    const deltas = compute_trash_deltas(email);
    const grouped_ids =
      email.grouped_email_ids && email.grouped_email_ids.length > 1
        ? email.grouped_email_ids
        : [email.id];

    if (grouped_ids.length > 1) {
      remove_emails(grouped_ids);
    } else {
      remove_email(email.id);
    }
    apply_stat_deltas(deltas);

    const thread_token = trashes_whole_thread(
      email,
      preferences.conversation_grouping,
    )
      ? email.thread_token
      : undefined;
    const removed_thread_ids = thread_token
      ? remove_thread_entries(thread_token)
      : [];
    const trashed_index_ids = Array.from(
      new Set([...grouped_ids, ...removed_thread_ids]),
    );

    remove_index_ids(grouped_ids);

    if (thread_token) {
      note_flag_intents(grouped_ids, { is_trashed: true });

      const result = await set_thread_trashed(thread_token, grouped_ids, true);

      if (result.data) {
        for (const id of grouped_ids) {
          emit_mail_item_updated({ id, is_trashed: true });
        }
        show_action_toast({
          message: t("common.conversation_moved_to_trash"),
          action_type: "trash",
          email_ids: grouped_ids,
          conversation_ids: [email.id],
          on_undo: async () => {
            const undo_result = await set_thread_trashed(
              thread_token,
              grouped_ids,
              false,
            );

            if (!undo_result.data) throw new Error("undo trash failed");

            note_flag_intents(grouped_ids, { is_trashed: false });
            revert_stat_deltas(deltas);
            reindex_ids(trashed_index_ids);
            for (const id of grouped_ids) {
              emit_mail_item_updated({ id, is_trashed: false });
            }
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      } else {
        clear_flag_intents(grouped_ids, { is_trashed: true });
        revert_stat_deltas(deltas);
        reindex_ids(trashed_index_ids);
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        show_toast(t("common.failed_to_delete_emails"), "error");
      }
    } else {
      const result = await bulk_update_metadata_by_ids(grouped_ids, {
        is_trashed: true,
      }).catch(() => null);

      if (result?.success) {
        for (const id of grouped_ids) {
          emit_mail_item_updated({ id, is_trashed: true });
        }
        show_action_toast({
          message:
            grouped_ids.length > 1
              ? t("common.conversation_moved_to_trash")
              : t("common.message_moved_to_trash"),
          action_type: "trash",
          email_ids: grouped_ids,
          conversation_ids: [email.id],
          on_undo: async () => {
            const undo_result = await bulk_update_metadata_by_ids(grouped_ids, {
              is_trashed: false,
            });

            if (!undo_result.success) throw new Error("undo trash failed");

            revert_stat_deltas(deltas);
            reindex_ids(trashed_index_ids);
            for (const id of grouped_ids) {
              emit_mail_item_updated({ id, is_trashed: false });
            }
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
      } else {
        revert_stat_deltas(deltas);
        reindex_ids(trashed_index_ids);
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        show_toast(t("common.failed_to_delete_emails"), "error");
      }
    }
  };

  const handle_archive = async (email: InboxEmail) => {
    const deltas = compute_archive_deltas(email);
    const all_ids =
      email.grouped_email_ids && email.grouped_email_ids.length > 1
        ? email.grouped_email_ids
        : [email.id];

    const keeps_row = archive_keeps_row(current_view);

    if (keeps_row) update_email(email.id, { is_archived: true });
    else remove_email(email.id);
    apply_stat_deltas(deltas);

    const archives_thread =
      !!email.thread_token &&
      trashes_whole_thread(email, preferences.conversation_grouping);
    const archived_thread_ids = archives_thread
      ? remove_thread_entries(email.thread_token!)
      : [];

    remove_index_ids(all_ids);
    note_flag_intents(all_ids, { is_archived: true });

    const archive_ids =
      archives_thread && !archive_source_folder(current_view)
        ? await resolve_conversation_archive_ids(
            email,
            all_ids,
            archived_thread_ids,
          )
        : all_ids;
    const archived_index_ids = Array.from(
      new Set([...archive_ids, ...archived_thread_ids]),
    );

    const result = await batch_archive({ ids: archive_ids, tier: "hot" });

    if (result.data?.success) {
      await leave_source_folder_on_archive(archive_ids, current_view);
      await bulk_update_metadata_by_ids(archive_ids, {
        is_archived: true,
      }).catch((caught) =>
        ignore_error(
          "components/email/inbox/inbox_context_menu_actions_core:handle_archive",
          caught,
        ),
      );
      for (const eid of archive_ids) {
        emit_mail_item_updated({ id: eid, is_archived: true });
      }
      invalidate_mail_stats();
      show_action_toast({
        message: t("common.conversation_archived"),
        action_type: "archive",
        email_ids: archive_ids,
        conversation_ids: [email.id],
        on_undo: async () => {
          const undo_result = await batch_unarchive({ ids: archive_ids });

          if (undo_result.error || !undo_result.data?.success) {
            throw new Error("undo archive failed");
          }
          await return_to_source_folder_on_unarchive(archive_ids, current_view);
          await bulk_update_metadata_by_ids(archive_ids, {
            is_archived: false,
          }).catch((caught) =>
            ignore_error(
              "components/email/inbox/inbox_context_menu_actions_core:handle_archive",
              caught,
            ),
          );
          revert_stat_deltas(deltas);
          reindex_ids(archived_index_ids);
          for (const eid of archive_ids) {
            emit_mail_item_updated({ id: eid, is_archived: false });
          }
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    } else {
      revert_stat_deltas(deltas);
      reindex_ids(archived_index_ids);
      if (keeps_row) update_email(email.id, { is_archived: false });
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      show_toast(t("common.failed_to_archive_emails"), "error");
    }
  };

  const handle_spam = async (email: InboxEmail) => {
    if (!is_spam_reportable(email)) return;
    const sender = email.sender_email;
    const same_sender_emails =
      sender && !is_outgoing && email.item_type !== "sent"
        ? spam_reportable_only(get_emails()).filter(
            (e) => e.sender_email === sender && e.id !== email.id && !e.is_spam,
          )
        : [];

    const deltas = compute_removal_deltas(email);
    const same_sender_deltas = same_sender_emails.map(compute_removal_deltas);
    const all_ids =
      email.grouped_email_ids && email.grouped_email_ids.length > 1
        ? email.grouped_email_ids
        : [email.id];

    const same_sender_ids = same_sender_emails.flatMap((e) =>
      e.grouped_email_ids && e.grouped_email_ids.length > 1
        ? e.grouped_email_ids
        : [e.id],
    );

    const combined_ids = [...all_ids, ...same_sender_ids];
    const spam_restore_entries = collect_restore_entries(get_emails(), [
      email.id,
      ...same_sender_emails.map((e) => e.id),
    ]);

    remove_email(email.id);
    for (const e of same_sender_emails) {
      remove_email(e.id);
    }
    apply_stat_deltas(deltas);
    for (const d of same_sender_deltas) {
      apply_stat_deltas(d);
    }

    const spam_thread_ids = [email, ...same_sender_emails].flatMap((e) =>
      e.thread_token ? remove_thread_entries(e.thread_token) : [],
    );
    const spam_index_ids = Array.from(
      new Set([...combined_ids, ...spam_thread_ids]),
    );

    remove_index_ids(combined_ids);

    const spam_thread_tokens = [email, ...same_sender_emails]
      .filter((e) => trashes_whole_thread(e, preferences.conversation_grouping))
      .map((e) => e.thread_token);

    const result = await bulk_update_metadata_by_ids(combined_ids, {
      is_spam: true,
      is_trashed: false,
    }).catch(() => null);

    if (result?.success) {
      await sync_thread_spam(spam_thread_tokens, true);
      for (const id of combined_ids) {
        emit_mail_item_updated({ id, is_spam: true });
      }
      const retract_report =
        sender && !is_outgoing ? report_spam_with_retract(sender) : null;
      show_action_toast({
        message:
          same_sender_emails.length > 0
            ? t("common.n_conversations_marked_as_spam", {
                count: same_sender_emails.length + 1,
              })
            : t("common.conversation_marked_as_spam"),
        action_type: "spam",
        email_ids: combined_ids,
        conversation_ids: [email.id, ...same_sender_emails.map((e) => e.id)],
        on_undo: async () => {
          const undo_result = await bulk_update_metadata_by_ids(combined_ids, {
            is_spam: false,
          });

          if (!undo_result.success) throw new Error("undo spam failed");

          await sync_thread_spam(spam_thread_tokens, false);
          revert_stat_deltas(deltas);
          for (const d of same_sender_deltas) {
            revert_stat_deltas(d);
          }
          reindex_ids(spam_index_ids);
          for (const id of combined_ids) {
            emit_mail_item_updated({ id, is_spam: false });
          }
          void retract_report?.();
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    } else {
      revert_stat_deltas(deltas);
      for (const d of same_sender_deltas) {
        revert_stat_deltas(d);
      }
      reindex_ids(spam_index_ids);
      restore_emails(spam_restore_entries);
      emit_mail_changed();
      show_toast(t("common.failed_to_mark_as_spam"), "error");
    }
  };

  const handle_toggle_read = async (email: InboxEmail) => {
    if (is_drafts_view || is_scheduled_view) return;

    const new_state = !email.is_read;
    const is_received = email.item_type === "received";
    const conversation_options = {
      thread_token: email.thread_token,
      thread_message_count: email.thread_message_count,
      grouped_count: email.grouped_email_ids?.length,
      conversation_grouping: preferences.conversation_grouping,
      acted_id: email.id,
    };
    const should_adjust_unread =
      is_received &&
      (new_state
        ? read_clears_conversation(conversation_options)
        : !conversation_has_unread_sibling(conversation_options));

    const read_ticket = begin_read_change([email.id]);

    const conversation_intent_ids =
      new_state && is_received
        ? note_conversation_read_intent(
            conversation_options,
            email.grouped_email_ids,
          )
        : [];

    set_ids_read([email.id], new_state);
    update_email(email.id, { is_read: new_state });
    emit_mail_item_updated({ id: email.id, is_read: new_state });
    if (should_adjust_unread) {
      adjust_stats_unread(new_state ? -1 : 1);
    }
    const result = await update_item_metadata(
      email.id,
      {
        encrypted_metadata: email.encrypted_metadata,
        metadata_nonce: email.metadata_nonce,
        metadata_version: email.metadata_version,
      },
      { is_read: new_state },
    );

    if (!is_read_ticket_current(email.id, read_ticket)) return;

    if (result.success) {
      emit_mail_item_updated({
        id: email.id,
        is_read: new_state,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      set_ids_read([email.id], new_state);
      if (new_state && is_received) {
        mark_conversation_read(conversation_options);
      }
      show_action_toast({
        message: new_state
          ? t("common.marked_as_read_toast")
          : t("common.marked_as_unread_toast"),
        action_type: "read",
        email_ids: [email.id],
        on_undo: async () => {
          const undo_ticket = begin_read_change([email.id]);

          if (should_adjust_unread) {
            adjust_stats_unread(new_state ? 1 : -1);
          }
          const undo_result = await update_item_metadata(
            email.id,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_read: !new_state },
          );

          if (!is_read_ticket_current(email.id, undo_ticket)) return;

          if (!undo_result.success) {
            if (should_adjust_unread) {
              adjust_stats_unread(new_state ? -1 : 1);
            }
            throw new Error("undo mark read failed");
          }

          set_ids_read([email.id], !new_state);
          emit_mail_item_updated({
            id: email.id,
            is_read: !new_state,
            encrypted_metadata: undo_result.encrypted?.encrypted_metadata,
            metadata_nonce: undo_result.encrypted?.metadata_nonce,
          });
        },
      });
    } else {
      clear_read_intent(conversation_intent_ids, true);
      set_ids_read([email.id], email.is_read);
      update_email(email.id, { is_read: email.is_read });
      emit_mail_item_updated({ id: email.id, is_read: email.is_read });
      if (should_adjust_unread) {
        adjust_stats_unread(new_state ? 1 : -1);
      }
      show_toast(
        new_state
          ? t("common.failed_to_mark_as_read")
          : t("common.failed_to_mark_as_unread"),
        "error",
      );
    }
  };

  const handle_toggle_pin = async (email: InboxEmail) => {
    if (is_drafts_view || is_scheduled_view) return;

    const new_state = !email.is_pinned;

    update_email(email.id, { is_pinned: new_state });
    emit_mail_item_updated({ id: email.id, is_pinned: new_state });
    const result = await update_item_metadata(
      email.id,
      {
        encrypted_metadata: email.encrypted_metadata,
        metadata_nonce: email.metadata_nonce,
        metadata_version: email.metadata_version,
      },
      { is_pinned: new_state },
    );

    if (result.success) {
      emit_mail_item_updated({
        id: email.id,
        is_pinned: new_state,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      show_action_toast({
        message: new_state
          ? t("common.pinned_toast")
          : t("common.unpinned_toast"),
        action_type: "pin",
        email_ids: [email.id],
        on_undo: async () => {
          const undo_result = await update_item_metadata(
            email.id,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_pinned: !new_state },
          );

          if (!undo_result.success) throw new Error("undo pin failed");

          emit_mail_item_updated({
            id: email.id,
            is_pinned: !new_state,
            encrypted_metadata: undo_result.encrypted?.encrypted_metadata,
            metadata_nonce: undo_result.encrypted?.metadata_nonce,
          });
        },
      });
    } else {
      update_email(email.id, { is_pinned: !new_state });
      emit_mail_item_updated({ id: email.id, is_pinned: !new_state });
      show_toast(t("common.failed_to_update"), "error");
    }
  };

  const handle_toggle_star = async (email: InboxEmail) => {
    if (is_drafts_view || is_scheduled_view) return;

    const new_state = !email.is_starred;

    update_email(email.id, { is_starred: new_state });
    emit_mail_item_updated({ id: email.id, is_starred: new_state });
    adjust_stats_starred(new_state ? 1 : -1);

    const result = await update_item_metadata(
      email.id,
      {
        encrypted_metadata: email.encrypted_metadata,
        metadata_nonce: email.metadata_nonce,
        metadata_version: email.metadata_version,
      },
      { is_starred: new_state },
    );

    if (result.success) {
      emit_mail_item_updated({
        id: email.id,
        is_starred: new_state,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      show_action_toast({
        message: new_state
          ? t("common.starred_toast")
          : t("common.unstarred_toast"),
        action_type: "star",
        email_ids: [email.id],
        on_undo: async () => {
          adjust_stats_starred(new_state ? -1 : 1);
          const undo_result = await update_item_metadata(
            email.id,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_starred: !new_state },
          );

          if (!undo_result.success) {
            adjust_stats_starred(new_state ? 1 : -1);
            throw new Error("undo star failed");
          }

          emit_mail_item_updated({
            id: email.id,
            is_starred: !new_state,
            encrypted_metadata: undo_result.encrypted?.encrypted_metadata,
            metadata_nonce: undo_result.encrypted?.metadata_nonce,
          });
        },
      });
    } else {
      update_email(email.id, { is_starred: !new_state });
      emit_mail_item_updated({ id: email.id, is_starred: !new_state });
      adjust_stats_starred(new_state ? -1 : 1);
      show_toast(t("common.failed_to_update"), "error");
    }
  };

  return {
    perform_delete,
    handle_archive,
    handle_spam,
    handle_toggle_read,
    handle_toggle_pin,
    handle_toggle_star,
  };
}
