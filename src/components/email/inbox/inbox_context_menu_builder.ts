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
import {
  capture_sent_state,
  restore_sent_state,
  sent_move_scope,
} from "@/services/sent_moves";
import type { InboxEmail } from "@/types/email";
import {
  move_destination_message,
  resolve_destination_folder_token,
} from "@/hooks/email_actions/move_destination";
import type { BinSource } from "@/hooks/email_actions/move_out_of_bin";
import type {
  ContextMenuActions,
  UseContextMenuActionsParams,
} from "./inbox_context_menu_types";

import { build_core_context_menu_actions } from "./inbox_context_menu_actions_core";
import { undo_snooze } from "@/components/email/inbox/undo_snooze";
import { is_list_email_in_trash } from "@/components/email/viewer_shared/trash_placement";

import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import {
  MAIL_EVENTS,
  emit_mail_item_updated,
  emit_mail_items_removed,
} from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import {
  compute_untrash_deltas,
  compute_restore_deltas,
  apply_stat_deltas,
  revert_stat_deltas,
} from "@/hooks/use_stat_helpers";
import { emit_mail_changed } from "@/hooks/email_action_types";
import {
  collect_restore_entries,
  expand_email_ids,
  trashes_whole_thread,
} from "@/hooks/email_list_helpers";
import {
  bin_source_of,
  move_out_of_bin,
} from "@/hooks/email_actions/move_out_of_bin";
import {
  leaves_view_on_folder_move,
  unarchive_keeps_row,
} from "@/hooks/view_membership";
import { reindex_ids } from "@/services/category_index";
import {
  bulk_add_folder,
  bulk_remove_folder,
  report_spam_sender,
  remove_spam_sender,
} from "@/services/api/mail";
import {
  inbox_email_reportable,
  report_not_phishing_message,
} from "@/lib/phishing_blocklist";
import { set_thread_trashed, sync_thread_spam } from "@/services/trash_state";
import { bulk_add_tag, bulk_remove_tag } from "@/services/api/tags";
import { open_email_in_new_window } from "@/utils/open_email_window";
import {
  update_item_metadata,
  bulk_update_metadata_by_ids,
} from "@/services/crypto/mail_metadata";
import { batch_archive, batch_unarchive } from "@/services/api/archive";
import { ignore_error } from "@/lib/ignore_error";
import { with_not_spam_notice } from "@/lib/not_spam_notice";
import { build_sender_mail_query } from "@/utils/contact_mail_search";
import { is_spam_reportable } from "@/lib/utils";

export function build_context_menu_actions(
  params: UseContextMenuActionsParams,
): ContextMenuActions {
  const {
    t,
    current_view,
    get_emails,
    update_email,
    remove_email,
    remove_emails,
    restore_emails,
    handle_open_compose,
    folders_lookup,
    tags_lookup,
    preferences,
    set_pending_delete_email,
    set_show_single_delete_confirm,
    set_pending_spam_email,
    set_show_single_spam_confirm,
    set_pending_archive_email,
    set_show_single_archive_confirm,
    is_drafts_view,
    is_scheduled_view,
  } = params;
  const {
    perform_delete,
    handle_archive,
    handle_spam,
    handle_toggle_read,
    handle_toggle_pin,
    handle_toggle_star,
  } = build_core_context_menu_actions(params);

  const handle_reply = (email: InboxEmail) => {
    handle_open_compose("reply", email);
  };

  const handle_reply_all = (email: InboxEmail) => {
    handle_open_compose("reply_all", email);
  };

  const handle_forward = (email: InboxEmail) => {
    handle_open_compose("forward", email);
  };

  const handle_find_from_sender = (email: InboxEmail) => {
    const query = build_sender_mail_query(email.sender_email);

    if (!query) return;
    window.dispatchEvent(
      new CustomEvent("astermail:open-search-with-query", {
        detail: { query },
      }),
    );
  };

  const handle_open_in_new_window = (email: InboxEmail) => {
    if (!open_email_in_new_window(email.id)) {
      show_toast(t("common.something_went_wrong"), "error");
    }
  };

  const move_email_out_of_bin = async (
    email: InboxEmail,
    source: BinSource,
    target_folder_token: string | null,
  ) => {
    const all_ids = expand_email_ids(email);
    const folder_data = target_folder_token
      ? folders_lookup.get(target_folder_token)
      : undefined;
    const folder_name = folder_data?.name || t("common.folder_fallback");
    const next_folders = target_folder_token
      ? [
          {
            folder_token: target_folder_token,
            name: folder_name,
            color: folder_data?.color,
          },
        ]
      : [];
    const deltas = target_folder_token
      ? {
          unread: 0,
          inbox: 0,
          sent: 0,
          trash: source === "trash" ? -1 : 0,
          archived: 0,
        }
      : source === "trash"
        ? compute_untrash_deltas(email)
        : compute_restore_deltas(email);
    const cleared_flag =
      source === "trash" ? { is_trashed: false } : { is_spam: false };
    const restored_flag =
      source === "trash"
        ? { is_trashed: true }
        : { is_spam: is_spam_reportable(email) };

    if (all_ids.length > 1) {
      remove_emails(all_ids);
    } else {
      remove_email(email.id);
    }
    apply_stat_deltas(deltas);

    const result = await move_out_of_bin({
      emails: [email],
      source,
      target_folder_token,
      conversation_grouping: preferences.conversation_grouping,
    });

    if (result.moved.length === 0) {
      revert_stat_deltas(deltas);
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      show_toast(t("common.failed_to_update_emails"), "error");

      return;
    }

    for (const id of all_ids) {
      emit_mail_item_updated({ id, ...cleared_flag, folders: next_folders });
    }
    emit_mail_changed();
    invalidate_mail_stats();

    const with_notice = (message: string): string =>
      source === "spam" ? with_not_spam_notice(t, message) : message;

    if (result.filing_failed) {
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      show_toast(with_notice(t("common.failed_to_update")), "error");

      return;
    }

    show_action_toast({
      message: with_notice(
        move_destination_message(
          t,
          result.destination_folder_token,
          (token) => folders_lookup.get(token)?.name,
        ),
      ),
      action_type: "restore",
      has_not_spam_notice: source === "spam",
      email_ids: all_ids,
      conversation_ids: [email.id],
      on_undo: async () => {
        revert_stat_deltas(deltas);
        await result.undo();
        for (const id of all_ids) {
          emit_mail_item_updated({
            id,
            ...restored_flag,
            folders: email.folders ?? [],
          });
        }
        emit_mail_changed();
        invalidate_mail_stats();
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      },
    });
  };

  const handle_folder_toggle = async (
    email: InboxEmail,
    folder_token: string,
  ) => {
    if (is_drafts_view || is_scheduled_view) return;

    const bin_source = bin_source_of(email, current_view);

    if (bin_source) {
      await move_email_out_of_bin(email, bin_source, folder_token);

      return;
    }

    const folder_data = folders_lookup.get(folder_token);
    const folder_name = folder_data?.name || t("common.folder_fallback");
    const previous_folders = email.folders || [];
    const is_already_assigned = previous_folders.some(
      (f) => f.folder_token === folder_token,
    );
    const all_ids =
      email.grouped_email_ids && email.grouped_email_ids.length > 1
        ? email.grouped_email_ids
        : [email.id];
    const scope = {
      include_thread: trashes_whole_thread(
        email,
        preferences.conversation_grouping,
      ),
    };

    if (is_already_assigned) {
      const remaining_folders = previous_folders.filter(
        (f) => f.folder_token !== folder_token,
      );

      const sent_state = capture_sent_state(all_ids, current_view);

      update_email(email.id, { folders: remaining_folders });
      const result = await bulk_remove_folder(all_ids, folder_token, scope);

      if (!result.error) {
        emit_mail_item_updated({ id: email.id, folders: remaining_folders });
        show_action_toast({
          message: t("common.removed_from_folder", { folder: folder_name }),
          action_type: "folder",
          email_ids: all_ids,
          on_undo: async () => {
            const undo_results = await restore_sent_state(
              sent_state,
              all_ids,
              (ids, restore) =>
                bulk_add_folder(ids, folder_token, { ...scope, ...restore }),
            );

            if (undo_results.some((undone) => undone.error)) {
              throw new Error("undo folder failed");
            }
            for (const id of all_ids) {
              emit_mail_item_updated({ id, folders: previous_folders });
            }
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
      } else {
        update_email(email.id, { folders: previous_folders });
        show_toast(t("common.failed_to_update"), "error");
      }

      return;
    }

    const new_folder = {
      folder_token,
      name: folder_name,
      color: folder_data?.color,
    };
    const next_folders = [new_folder];
    const leaves_view = leaves_view_on_folder_move(current_view, folder_token);
    const restore_entries = leaves_view
      ? collect_restore_entries(get_emails(), [email.id])
      : [];

    if (leaves_view) {
      emit_mail_items_removed({ ids: [email.id] });
    } else {
      update_email(email.id, { folders: next_folders });
    }
    const sent_state = capture_sent_state(all_ids, current_view);
    const sent_scope = sent_move_scope(current_view);
    const result = await bulk_add_folder(all_ids, folder_token, {
      ...scope,
      ...sent_scope,
    });

    if (!result.error) {
      emit_mail_item_updated({
        id: email.id,
        folders: next_folders,
        ...sent_scope,
      });
      show_action_toast({
        message: t("common.moved_to_folder", { folder: folder_name }),
        action_type: "folder",
        email_ids: all_ids,
        on_undo: async () => {
          const undo_result = await bulk_remove_folder(
            all_ids,
            folder_token,
            scope,
          );

          if (undo_result.error) throw new Error("undo folder failed");
          for (const previous of previous_folders) {
            await restore_sent_state(sent_state, all_ids, (ids, restore) =>
              bulk_add_folder(ids, previous.folder_token, {
                ...scope,
                ...restore,
              }),
            );
          }
          reindex_ids(all_ids);
          for (const id of all_ids) {
            emit_mail_item_updated({ id, folders: previous_folders });
          }
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    } else {
      if (leaves_view) {
        restore_emails(restore_entries);
        reindex_ids(all_ids);
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      } else {
        update_email(email.id, { folders: previous_folders });
      }
      show_toast(t("common.failed_to_update"), "error");
    }
  };

  const handle_tag_toggle = async (email: InboxEmail, tag_token: string) => {
    if (is_drafts_view || is_scheduled_view) return;

    const tag_data = tags_lookup.get(tag_token);
    const tag_name = tag_data?.name || t("common.label_fallback");
    const live_email = get_emails().find((e) => e.id === email.id) ?? email;
    const previous_tags = live_email.tags || [];
    const is_already_assigned = previous_tags.some((t) => t.id === tag_token);
    const all_ids =
      email.grouped_email_ids && email.grouped_email_ids.length > 1
        ? email.grouped_email_ids
        : [email.id];
    const is_tag_view = current_view === `tag-${tag_token}`;

    if (is_already_assigned) {
      const restore_entries = is_tag_view
        ? collect_restore_entries(get_emails(), [email.id])
        : [];

      if (is_tag_view) {
        remove_email(email.id);
      } else {
        update_email(email.id, {
          tags: previous_tags.filter((t) => t.id !== tag_token),
        });
      }
      const result = await bulk_remove_tag(all_ids, tag_token);

      if (!result.error) {
        emit_mail_item_updated({
          id: email.id,
          tags: previous_tags.filter((t) => t.id !== tag_token),
        });
        show_action_toast({
          message: t("common.removed_label", { label: tag_name }),
          action_type: "folder",
          email_ids: all_ids,
          on_undo: async () => {
            const undo_result = await bulk_add_tag(all_ids, tag_token);

            if (undo_result.error) throw new Error(undo_result.error);
            emit_mail_item_updated({ id: email.id, tags: previous_tags });
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
      } else {
        if (is_tag_view) {
          restore_emails(restore_entries);
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        } else {
          update_email(email.id, { tags: previous_tags });
        }
        show_toast(t("common.failed_to_update"), "error");
      }
    } else {
      const new_tag = {
        id: tag_token,
        name: tag_name,
        color: tag_data?.color,
        icon: tag_data?.icon,
      };

      update_email(email.id, { tags: [...previous_tags, new_tag] });
      const result = await bulk_add_tag(all_ids, tag_token);

      if (!result.error) {
        emit_mail_item_updated({
          id: email.id,
          tags: [...previous_tags, new_tag],
        });
        show_action_toast({
          message: t("common.added_label", { label: tag_name }),
          action_type: "folder",
          email_ids: all_ids,
          on_undo: async () => {
            const undo_result = await bulk_remove_tag(all_ids, tag_token);

            if (undo_result.error) throw new Error(undo_result.error);
            emit_mail_item_updated({ id: email.id, tags: previous_tags });
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
      } else {
        update_email(email.id, { tags: previous_tags });
        show_toast(t("common.failed_to_update"), "error");
      }
    }
  };

  const handle_restore = async (email: InboxEmail) => {
    const deltas = compute_untrash_deltas(email);
    const is_thread =
      (email.thread_message_count ?? 0) > 1 &&
      trashes_whole_thread(email, preferences.conversation_grouping);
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

    if (is_thread) {
      const result = await set_thread_trashed(
        email.thread_token!,
        grouped_ids,
        false,
      );

      if (result.data) {
        for (const id of grouped_ids) {
          emit_mail_item_updated({ id, is_trashed: false });
        }
        emit_mail_changed();
        invalidate_mail_stats();

        show_action_toast({
          message: t("common.restored_from_trash"),
          action_type: "restore",
          email_ids: grouped_ids,
          conversation_ids: [email.id],
          on_undo: async () => {
            revert_stat_deltas(deltas);
            await set_thread_trashed(email.thread_token!, grouped_ids, true);
            for (const id of grouped_ids) {
              emit_mail_item_updated({ id, is_trashed: true });
            }
            emit_mail_changed();
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      } else {
        revert_stat_deltas(deltas);
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        show_toast(t("common.failed_to_update_emails"), "error");
      }

      return;
    }

    const result = await update_item_metadata(
      email.id,
      {
        encrypted_metadata: email.encrypted_metadata,
        metadata_nonce: email.metadata_nonce,
        metadata_version: email.metadata_version,
      },
      { is_trashed: false },
    );

    if (result.success) {
      emit_mail_item_updated({
        id: email.id,
        is_trashed: false,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      emit_mail_changed();
      invalidate_mail_stats();

      show_action_toast({
        message: t("common.restored_from_trash"),
        action_type: "restore",
        email_ids: [email.id],
        on_undo: async () => {
          revert_stat_deltas(deltas);
          await update_item_metadata(
            email.id,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_trashed: true },
          );
          emit_mail_item_updated({ id: email.id, is_trashed: true });
          emit_mail_changed();
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    } else {
      revert_stat_deltas(deltas);
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      show_toast(t("common.failed_to_update_emails"), "error");
    }
  };

  const handle_mark_not_spam = async (email: InboxEmail) => {
    const deltas = compute_restore_deltas(email);

    remove_email(email.id);
    apply_stat_deltas(deltas);
    const result = await update_item_metadata(
      email.id,
      {
        encrypted_metadata: email.encrypted_metadata,
        metadata_nonce: email.metadata_nonce,
        metadata_version: email.metadata_version,
      },
      { is_spam: false },
    );

    if (result.success) {
      await sync_thread_spam([email.thread_token], false);
      emit_mail_item_updated({
        id: email.id,
        is_spam: false,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      if (email.sender_email) {
        remove_spam_sender(email.sender_email).catch((caught) =>
          ignore_error(
            "components/email/inbox/inbox_context_menu_builder:handle_mark_not_spam",
            caught,
          ),
        );
      }
      report_not_phishing_message(inbox_email_reportable(email)).catch(
        (caught) =>
          ignore_error(
            "components/email/inbox/inbox_context_menu_builder:report_not_phishing",
            caught,
          ),
      );
      show_action_toast({
        message: with_not_spam_notice(t, t("common.marked_as_not_spam")),
        action_type: "not_spam",
        email_ids: [email.id],
        on_undo: !is_spam_reportable(email)
          ? undefined
          : async () => {
              revert_stat_deltas(deltas);
              await update_item_metadata(
                email.id,
                {
                  encrypted_metadata: result.encrypted?.encrypted_metadata,
                  metadata_nonce: result.encrypted?.metadata_nonce,
                },
                { is_spam: true },
              );
              await sync_thread_spam([email.thread_token], true);
              emit_mail_item_updated({ id: email.id, is_spam: true });
              if (email.sender_email) {
                report_spam_sender(email.sender_email).catch((caught) =>
                  ignore_error(
                    "components/email/inbox/inbox_context_menu_builder:handle_mark_not_spam",
                    caught,
                  ),
                );
              }
              window.dispatchEvent(
                new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
              );
            },
      });
    } else {
      revert_stat_deltas(deltas);
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      show_toast(t("common.failed_to_update_emails"), "error");
    }
  };

  const handle_move_to_inbox = async (email: InboxEmail) => {
    const bin_source = bin_source_of(email, current_view);

    if (bin_source) {
      await move_email_out_of_bin(email, bin_source, null);

      return;
    }

    const deltas = compute_restore_deltas(email);
    const all_ids =
      email.grouped_email_ids && email.grouped_email_ids.length > 1
        ? email.grouped_email_ids
        : [email.id];

    const was_snoozed =
      current_view === "snoozed" ||
      (!!email.snoozed_until &&
        new Date(email.snoozed_until).getTime() > Date.now());
    const keeps_row = unarchive_keeps_row(current_view) && !was_snoozed;

    if (keeps_row) update_email(email.id, { is_archived: false });
    else remove_email(email.id);
    apply_stat_deltas(deltas);
    const result = await batch_unarchive({ ids: all_ids });

    if (result.data?.success) {
      if (was_snoozed) {
        await undo_snooze(all_ids).catch((caught) =>
          ignore_error(
            "components/email/inbox/inbox_context_menu_builder:handle_move_to_inbox",
            caught,
          ),
        );
      }
      await bulk_update_metadata_by_ids(all_ids, { is_archived: false }).catch(
        (caught) =>
          ignore_error(
            "components/email/inbox/inbox_context_menu_builder:handle_move_to_inbox",
            caught,
          ),
      );
      for (const eid of all_ids) {
        emit_mail_item_updated({ id: eid, is_archived: false });
      }
      invalidate_mail_stats();
      const destination_token = await resolve_destination_folder_token(all_ids);

      show_action_toast({
        message: move_destination_message(
          t,
          destination_token,
          (token) => folders_lookup.get(token)?.name,
        ),
        action_type: "restore",
        email_ids: all_ids,
        conversation_ids: [email.id],
        on_undo: async () => {
          revert_stat_deltas(deltas);
          await batch_archive({ ids: all_ids, tier: "hot" });
          await bulk_update_metadata_by_ids(all_ids, {
            is_archived: true,
          }).catch((caught) =>
            ignore_error(
              "components/email/inbox/inbox_context_menu_builder:handle_move_to_inbox",
              caught,
            ),
          );
          for (const eid of all_ids) {
            emit_mail_item_updated({ id: eid, is_archived: true });
          }
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    } else {
      revert_stat_deltas(deltas);
      if (keeps_row) update_email(email.id, { is_archived: true });
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      show_toast(t("common.failed_to_update_emails"), "error");
    }
  };

  const handle_delete_action = (email: InboxEmail) => {
    const is_permanent =
      current_view !== "drafts" &&
      current_view !== "scheduled" &&
      is_list_email_in_trash(email, current_view);
    const needs_confirm =
      current_view === "scheduled" ||
      (is_permanent
        ? preferences.confirm_before_permanent_delete !== false
        : preferences.confirm_before_delete);

    if (needs_confirm) {
      set_pending_delete_email(email);
      set_show_single_delete_confirm(true);
    } else {
      perform_delete(email);
    }
  };

  const handle_spam_action = (email: InboxEmail) => {
    if (!is_spam_reportable(email)) return;
    if (preferences.confirm_before_spam) {
      set_pending_spam_email(email);
      set_show_single_spam_confirm(true);
    } else {
      handle_spam(email);
    }
  };

  const handle_archive_action = (email: InboxEmail) => {
    if (preferences.confirm_before_archive) {
      set_pending_archive_email(email);
      set_show_single_archive_confirm(true);
    } else {
      handle_archive(email);
    }
  };

  return {
    handle_delete: handle_delete_action,
    handle_archive: handle_archive_action,
    handle_spam: handle_spam_action,
    handle_toggle_read,
    handle_toggle_star,
    handle_toggle_pin,
    handle_reply,
    handle_reply_all,
    handle_forward,
    handle_find_from_sender,
    handle_open_in_new_window,
    handle_folder_toggle,
    handle_tag_toggle,
    handle_restore,
    handle_mark_not_spam,
    handle_move_to_inbox,
  };
}
