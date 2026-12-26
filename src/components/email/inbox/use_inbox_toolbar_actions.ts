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
import type { UserPreferences } from "@/services/api/preferences";
import type { InboxEmail, ConfirmationDialogState } from "@/types/email";
import type { TranslationKey } from "@/lib/i18n/types";
import type { RestoredEmailEntry } from "@/hooks/email_list_helpers";
import type { BulkDeleteOptions } from "@/hooks/email_list_types";

import { useState, useCallback } from "react";

import { use_delete_actions } from "./use_delete_actions";
import { use_folder_tag_actions } from "./use_folder_tag_actions";
import { use_archive_snooze_actions } from "./use_archive_snooze_actions";

import {
  hide_action_toast,
  show_action_toast,
  update_progress_toast,
} from "@/components/toast/action_toast";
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
  invalidate_mail_stats,
} from "@/hooks/use_mail_stats";
import { conversation_read_delta } from "@/hooks/unread_read_delta";
import { invalidate_mail_cache } from "@/hooks/email_list_cache";
import { request_cache } from "@/services/api/request_cache";
import {
  compute_removal_deltas,
  compute_restore_deltas,
  compute_untrash_deltas,
  apply_stat_deltas,
  revert_stat_deltas,
} from "@/hooks/use_stat_helpers";
import {
  bulk_update_metadata_by_ids,
  bulk_update_items_metadata,
} from "@/services/crypto/mail_metadata";
import {
  empty_spam,
  report_spam_sender,
  remove_spam_sender,
} from "@/services/api/mail";
import { set_thread_trashed, sync_thread_spam } from "@/services/trash_state";
import { emit_mail_soft_refresh } from "@/hooks/email_action_types";
import {
  collect_restore_entries,
  expand_email_ids,
  is_outgoing_view,
  trashes_whole_thread,
} from "@/hooks/email_list_helpers";
import { ignore_error } from "@/lib/ignore_error";
import { with_not_spam_notice } from "@/lib/not_spam_notice";
import {
  collect_conversation_thread_tokens,
  mark_conversation_threads_read,
} from "@/hooks/mark_conversation_read";
import {
  bulk_action_result,
  show_bulk_result_toast,
  type BulkActionResult,
} from "@/hooks/bulk_action_result";
import {
  remove_ids as remove_index_ids,
  remove_thread_entries,
  reindex_ids,
  set_ids_read,
} from "@/services/category_index";
import {
  begin_read_change,
  is_read_ticket_current,
} from "@/services/read_intent";
import { report_spam_with_retract } from "@/components/email/viewer_shared/report_phishing";
import { is_spam_reportable, spam_reportable_only } from "@/lib/utils";

const EMIT_UPDATED_MAX = 200;

async function run_bulk_metadata_update(
  emails: InboxEmail[],
  updates: { is_read?: boolean; is_starred?: boolean },
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
): Promise<Set<string>> {
  const total = emails.length;
  let result;

  try {
    result = await bulk_update_items_metadata(
      emails.map((email) => ({
        id: email.id,
        encrypted_metadata: email.encrypted_metadata,
        metadata_nonce: email.metadata_nonce,
        metadata_version: email.metadata_version,
      })),
      updates,
      total > 5
        ? {
            on_progress: (completed) =>
              update_progress_toast(completed, total, t),
          }
        : undefined,
    );
  } catch (caught) {
    if (total > 5) hide_action_toast();
    ignore_error(
      "components/email/inbox/use_inbox_toolbar_actions:run_bulk_metadata_update",
      caught,
    );

    return new Set(emails.map((email) => email.id));
  }
  const failed_id_set = new Set(result.failed_ids);

  if (total - failed_id_set.size > EMIT_UPDATED_MAX) {
    emit_mail_soft_refresh();
  } else {
    for (const email of emails) {
      if (failed_id_set.has(email.id)) continue;
      const encrypted = result.encrypted_by_id.get(email.id);

      emit_mail_item_updated({
        id: email.id,
        ...updates,
        ...(encrypted
          ? {
              encrypted_metadata: encrypted.encrypted_metadata,
              metadata_nonce: encrypted.metadata_nonce,
            }
          : {}),
      });
    }
  }

  return failed_id_set;
}

interface UseInboxToolbarActionsOptions {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  current_view: string;
  email_state: {
    emails: InboxEmail[];
    total_messages: number;
  };
  get_selected_ids: (emails: InboxEmail[]) => string[];
  update_email: (id: string, updates: Partial<InboxEmail>) => void;
  remove_email: (id: string) => void;
  remove_emails: (ids: string[]) => void;
  restore_emails: (entries: RestoredEmailEntry[]) => void;
  bulk_delete: (
    ids: string[],
    options?: BulkDeleteOptions,
  ) => Promise<BulkActionResult>;
  schedule_delete_drafts: (ids: string[]) => () => void;
  cancel_scheduled: (id: string) => Promise<boolean>;
  bulk_cancel_scheduled: (ids: string[]) => Promise<boolean>;
  bulk_archive: (ids: string[]) => Promise<BulkActionResult>;
  bulk_unarchive: (ids: string[]) => Promise<BulkActionResult>;
  bulk_snooze_action: (
    ids: string[],
    snooze_until: Date,
  ) => Promise<{ snoozed_count: number; failed_count: number }>;
  folders_lookup: Map<string, { name: string; color?: string }>;
  tags_lookup: Map<string, { name: string; color?: string; icon?: string }>;
  preferences: {
    confirm_before_delete: boolean;
    confirm_before_permanent_delete?: boolean;
    confirm_before_spam: boolean;
    confirm_before_archive: boolean;
    conversation_grouping?: boolean;
  };
  update_preference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K],
    immediate?: boolean,
  ) => void;
  save_now: () => Promise<void>;
  is_drafts_view: boolean;
  is_scheduled_view: boolean;
}

export function use_inbox_toolbar_actions({
  t,
  current_view,
  email_state,
  get_selected_ids,
  update_email,
  remove_email,
  remove_emails,
  restore_emails,
  bulk_delete,
  schedule_delete_drafts,
  cancel_scheduled,
  bulk_cancel_scheduled,
  bulk_archive,
  bulk_unarchive,
  bulk_snooze_action,
  folders_lookup,
  tags_lookup,
  preferences,
  update_preference,
  save_now,
  is_drafts_view,
  is_scheduled_view,
}: UseInboxToolbarActionsOptions) {
  const [confirmations, set_confirmations] = useState<ConfirmationDialogState>({
    show_delete: false,
    show_archive: false,
    show_spam: false,
  });
  const [dont_ask_delete, set_dont_ask_delete] = useState(false);
  const [dont_ask_archive, set_dont_ask_archive] = useState(false);
  const [dont_ask_spam, set_dont_ask_spam] = useState(false);
  const [show_empty_spam_dialog, set_show_empty_spam_dialog] = useState(false);
  const [is_emptying_spam, set_is_emptying_spam] = useState(false);
  const [show_empty_trash_dialog, set_show_empty_trash_dialog] =
    useState(false);
  const [is_emptying_trash, set_is_emptying_trash] = useState(false);
  const [pending_delete_email, set_pending_delete_email] =
    useState<InboxEmail | null>(null);
  const [show_single_delete_confirm, set_show_single_delete_confirm] =
    useState(false);
  const [pending_spam_email, set_pending_spam_email] =
    useState<InboxEmail | null>(null);
  const [show_single_spam_confirm, set_show_single_spam_confirm] =
    useState(false);
  const [pending_archive_email, set_pending_archive_email] =
    useState<InboxEmail | null>(null);
  const [show_single_archive_confirm, set_show_single_archive_confirm] =
    useState(false);
  const [dont_ask_single_delete, set_dont_ask_single_delete] = useState(false);
  const [dont_ask_single_spam, set_dont_ask_single_spam] = useState(false);
  const [dont_ask_single_archive, set_dont_ask_single_archive] =
    useState(false);

  const delete_actions = use_delete_actions({
    t,
    current_view,
    email_state,
    get_selected_ids,
    remove_email,
    remove_emails,
    restore_emails,
    bulk_delete,
    schedule_delete_drafts,
    cancel_scheduled,
    bulk_cancel_scheduled,
    preferences,
    update_preference,
    save_now,
    is_drafts_view,
    is_scheduled_view,
    set_confirmations,
    dont_ask_delete,
    set_dont_ask_delete,
    pending_delete_email,
    set_pending_delete_email,
    set_show_single_delete_confirm,
    dont_ask_single_delete,
    set_dont_ask_single_delete,
    set_show_empty_trash_dialog,
    set_is_emptying_trash,
  });

  const folder_tag_actions = use_folder_tag_actions({
    t,
    current_view,
    email_state,
    update_email,
    remove_email,
    restore_emails,
    conversation_grouping: preferences.conversation_grouping,
    folders_lookup,
    tags_lookup,
    is_drafts_view,
    is_scheduled_view,
  });

  const archive_snooze_actions = use_archive_snooze_actions({
    t,
    current_view,
    email_state,
    get_selected_ids,
    update_email,
    remove_email,
    restore_emails,
    bulk_archive,
    bulk_unarchive,
    bulk_snooze_action,
    preferences,
    update_preference,
    save_now,
    set_confirmations,
    dont_ask_archive,
    set_dont_ask_archive,
    pending_archive_email,
    set_pending_archive_email,
    set_show_single_archive_confirm,
    dont_ask_single_archive,
    set_dont_ask_single_archive,
  });

  const confirm_single_spam = useCallback(async (): Promise<void> => {
    if (!pending_spam_email) return;
    if (dont_ask_single_spam) {
      update_preference("confirm_before_spam", false, true);
    }
    const email = pending_spam_email;

    if (!is_spam_reportable(email)) return;
    const sender = email.sender_email;
    const is_outgoing =
      is_outgoing_view(current_view) || email.item_type === "sent";
    const same_sender_emails =
      sender && !is_outgoing
        ? spam_reportable_only(email_state.emails).filter(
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
    const spam_restore_entries = collect_restore_entries(email_state.emails, [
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

    remove_index_ids(combined_ids);

    const removed_thread_ids = [email, ...same_sender_emails].flatMap((e) =>
      e.thread_token ? remove_thread_entries(e.thread_token) : [],
    );

    const spam_thread_tokens = [email, ...same_sender_emails]
      .filter((e) => trashes_whole_thread(e, preferences.conversation_grouping))
      .map((e) => e.thread_token);

    const result = await bulk_update_metadata_by_ids(combined_ids, {
      is_spam: true,
      is_trashed: false,
    }).catch(() => null);

    if (result?.success) {
      await sync_thread_spam(spam_thread_tokens, true);
      const uncovered_thread_ids = removed_thread_ids.filter(
        (id) => !combined_ids.includes(id),
      );

      if (uncovered_thread_ids.length > 0) {
        const uncovered_result = await bulk_update_metadata_by_ids(
          uncovered_thread_ids,
          {
            is_spam: true,
            is_trashed: false,
          },
        ).catch(() => null);

        if (!uncovered_result?.success) {
          reindex_ids(uncovered_thread_ids);
        }
      }
      const retract_report =
        sender && !is_outgoing ? report_spam_with_retract(sender) : null;
      show_action_toast({
        message:
          same_sender_emails.length > 0
            ? t("common.conversations_marked_as_spam_bulk", {
                count: same_sender_emails.length + 1,
              })
            : t("common.conversation_marked_as_spam"),
        action_type: "spam",
        email_ids: combined_ids,
        conversation_ids: [email.id, ...same_sender_emails.map((e) => e.id)],
        on_undo: async () => {
          revert_stat_deltas(deltas);
          for (const d of same_sender_deltas) {
            revert_stat_deltas(d);
          }
          await bulk_update_metadata_by_ids(
            Array.from(new Set([...combined_ids, ...removed_thread_ids])),
            { is_spam: false },
          );
          await sync_thread_spam(spam_thread_tokens, false);
          reindex_ids(
            Array.from(new Set([...combined_ids, ...removed_thread_ids])),
          );
          void retract_report?.();
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
    } else {
      revert_stat_deltas(deltas);
      for (const d of same_sender_deltas) {
        revert_stat_deltas(d);
      }
      reindex_ids(
        Array.from(new Set([...combined_ids, ...removed_thread_ids])),
      );
      restore_emails(spam_restore_entries);
      emit_mail_changed();
      show_toast(t("common.failed_to_mark_as_spam"), "error");
    }
    set_show_single_spam_confirm(false);
    set_pending_spam_email(null);
    set_dont_ask_single_spam(false);
  }, [
    pending_spam_email,
    dont_ask_single_spam,
    remove_email,
    restore_emails,
    current_view,
    update_preference,
    save_now,
    email_state.emails,
    t,
    preferences.conversation_grouping,
  ]);

  const cancel_single_spam = useCallback((): void => {
    set_show_single_spam_confirm(false);
    set_pending_spam_email(null);
    set_dont_ask_single_spam(false);
  }, []);

  const handle_empty_spam = useCallback((): void => {
    set_show_empty_spam_dialog(true);
  }, []);

  const confirm_empty_spam = useCallback(async (): Promise<void> => {
    set_is_emptying_spam(true);

    const settle_caches = (): void => {
      request_cache.invalidate("/mail/v1/messages");
      invalidate_mail_cache("spam");
      invalidate_mail_cache("all");
      invalidate_mail_cache("starred");
      invalidate_mail_stats();
    };

    try {
      const spam_emails = email_state.emails.filter((e) => e.is_spam);
      const spam_ids = spam_emails.map((e) => e.id);
      const result = await empty_spam();

      if (result.data?.success) {
        for (const id of spam_ids) {
          remove_email(id);
        }
        settle_caches();
        emit_mail_items_removed({ ids: spam_ids });
        remove_index_ids(spam_ids);
        show_action_toast({
          message: t("common.spam_emails_permanently_deleted", {
            count: result.data.deleted_count,
          }),
          action_type: "trash",
          email_ids: [],
        });
      } else {
        settle_caches();
        show_toast(t("common.spam_empty_failed"), "error");
      }
    } catch {
      settle_caches();
      show_toast(t("common.spam_empty_failed"), "error");
    } finally {
      set_is_emptying_spam(false);
      set_show_empty_spam_dialog(false);
    }
  }, [email_state.emails, remove_email, t]);

  const cancel_empty_spam = useCallback((): void => {
    set_show_empty_spam_dialog(false);
  }, []);

  const handle_toolbar_mark_read = useCallback(async (): Promise<void> => {
    if (is_drafts_view || is_scheduled_view) return;
    const selected = email_state.emails.filter((e) => e.is_selected);

    if (selected.length === 0) return;
    const new_state = true;
    const unread_count_delta = conversation_read_delta(
      selected,
      new_state,
      preferences.conversation_grouping,
    );

    for (const email of selected) {
      update_email(email.id, { is_read: new_state });
      emit_mail_item_updated({ id: email.id, is_read: new_state });
    }
    if (unread_count_delta !== 0) {
      adjust_stats_unread(unread_count_delta);
    }
    const total = selected.length;

    if (total > 5) {
      show_action_toast({
        message: t("common.processing_count", { completed: 0, total }),
        action_type: "progress",
        email_ids: selected.map((e) => e.id),
        progress: { completed: 0, total },
      });
    }

    const read_ids = Array.from(
      new Set(
        selected.flatMap((email) => [email.id, ...expand_email_ids(email)]),
      ),
    );
    const read_ticket = begin_read_change(read_ids);
    const is_live = (email: InboxEmail): boolean =>
      is_read_ticket_current(email.id, read_ticket);
    const failed_id_set = await run_bulk_metadata_update(
      selected,
      { is_read: new_state },
      t,
    );

    if (new_state) {
      const thread_candidates = selected.filter(
        (email) => !failed_id_set.has(email.id) && is_live(email),
      );
      const thread_tokens = collect_conversation_thread_tokens(
        thread_candidates,
        preferences.conversation_grouping,
      );
      const thread_result = await mark_conversation_threads_read(thread_tokens);
      const failed_tokens = new Set(thread_result.failed_ids);

      for (const email of thread_candidates) {
        if (email.thread_token && failed_tokens.has(email.thread_token)) {
          failed_id_set.add(email.id);
        }
      }
    }
    const failed = selected.filter((email) => failed_id_set.has(email.id));
    const live_failed = failed.filter(is_live);

    if (live_failed.length > 0) {
      for (const email of live_failed) {
        update_email(email.id, { is_read: email.is_read });
        emit_mail_item_updated({ id: email.id, is_read: email.is_read });
      }
      const failed_delta = conversation_read_delta(
        live_failed,
        new_state,
        preferences.conversation_grouping,
      );

      if (failed_delta !== 0) {
        adjust_stats_unread(-failed_delta);
      }
    }

    const succeeded_message_ids = Array.from(
      new Set(
        selected
          .filter((email) => !failed_id_set.has(email.id) && is_live(email))
          .flatMap(expand_email_ids),
      ),
    );

    if (succeeded_message_ids.length > 0) {
      set_ids_read(succeeded_message_ids, new_state);
    }

    const result = bulk_action_result(
      selected.map((email) => email.id),
      failed.map((email) => email.id),
    );

    show_bulk_result_toast({
      result,
      t,
      success_message: new_state
        ? t("common.conversations_marked_as_read_bulk", {
            count: selected.length,
          })
        : t("common.conversations_marked_as_unread_bulk", {
            count: selected.length,
          }),
      error_message: new_state
        ? t("common.failed_to_mark_as_read")
        : t("common.failed_to_mark_as_unread"),
      action_type: "read",
    });
  }, [
    email_state.emails,
    update_email,
    is_drafts_view,
    is_scheduled_view,
    preferences.conversation_grouping,
    t,
  ]);

  const handle_toolbar_mark_unread = useCallback(async (): Promise<void> => {
    if (is_drafts_view || is_scheduled_view) return;
    const selected = email_state.emails.filter((e) => e.is_selected);

    if (selected.length === 0) return;
    const unread_count_delta = conversation_read_delta(
      selected,
      false,
      preferences.conversation_grouping,
    );

    for (const email of selected) {
      update_email(email.id, { is_read: false });
      emit_mail_item_updated({ id: email.id, is_read: false });
    }
    if (unread_count_delta !== 0) {
      adjust_stats_unread(unread_count_delta);
    }
    const total = selected.length;

    if (total > 5) {
      show_action_toast({
        message: t("common.processing_count", { completed: 0, total }),
        action_type: "progress",
        email_ids: selected.map((e) => e.id),
        progress: { completed: 0, total },
      });
    }

    const read_ids = Array.from(
      new Set(
        selected.flatMap((email) => [email.id, ...expand_email_ids(email)]),
      ),
    );
    const read_ticket = begin_read_change(read_ids);
    const is_live = (email: InboxEmail): boolean =>
      is_read_ticket_current(email.id, read_ticket);
    const failed_id_set = await run_bulk_metadata_update(
      selected,
      { is_read: false },
      t,
    );
    const failed = selected.filter((email) => failed_id_set.has(email.id));
    const live_failed = failed.filter(is_live);

    if (live_failed.length > 0) {
      for (const email of live_failed) {
        update_email(email.id, { is_read: email.is_read });
        emit_mail_item_updated({ id: email.id, is_read: email.is_read });
      }
      const failed_delta = conversation_read_delta(
        live_failed,
        false,
        preferences.conversation_grouping,
      );

      if (failed_delta !== 0) {
        adjust_stats_unread(-failed_delta);
      }
    }

    const succeeded_unread_ids = Array.from(
      new Set(
        selected
          .filter((email) => !failed_id_set.has(email.id) && is_live(email))
          .flatMap(expand_email_ids),
      ),
    );

    if (succeeded_unread_ids.length > 0) {
      set_ids_read(succeeded_unread_ids, false);
    }

    show_bulk_result_toast({
      result: bulk_action_result(
        selected.map((email) => email.id),
        failed.map((email) => email.id),
      ),
      t,
      success_message: t("common.conversations_marked_as_unread_bulk", {
        count: selected.length,
      }),
      error_message: t("common.failed_to_mark_as_unread"),
      action_type: "read",
    });
  }, [
    email_state.emails,
    update_email,
    is_drafts_view,
    is_scheduled_view,
    preferences.conversation_grouping,
    t,
  ]);

  const handle_toolbar_toggle_star = useCallback(async (): Promise<void> => {
    if (is_drafts_view || is_scheduled_view) return;
    const selected = email_state.emails.filter((e) => e.is_selected);

    if (selected.length === 0) return;
    const new_state = selected.some((e) => !e.is_starred);
    const changed = selected.filter((e) => e.is_starred !== new_state);

    if (changed.length === 0) return;

    for (const email of changed) {
      update_email(email.id, { is_starred: new_state });
      emit_mail_item_updated({ id: email.id, is_starred: new_state });
    }
    adjust_stats_starred(new_state ? changed.length : -changed.length);

    const total = changed.length;

    if (total > 5) {
      show_action_toast({
        message: t("common.processing_count", { completed: 0, total }),
        action_type: "progress",
        email_ids: changed.map((e) => e.id),
        progress: { completed: 0, total },
      });
    }

    const failed_id_set = await run_bulk_metadata_update(
      changed,
      { is_starred: new_state },
      t,
    );
    const failed = changed.filter((email) => failed_id_set.has(email.id));

    if (failed.length > 0) {
      for (const email of failed) {
        update_email(email.id, { is_starred: email.is_starred });
        emit_mail_item_updated({ id: email.id, is_starred: email.is_starred });
      }
      adjust_stats_starred(new_state ? -failed.length : failed.length);
    }

    show_bulk_result_toast({
      result: bulk_action_result(
        changed.map((email) => email.id),
        failed.map((email) => email.id),
      ),
      t,
      success_message: new_state
        ? t("common.conversations_starred_bulk", { count: changed.length })
        : t("common.conversations_unstarred_bulk", { count: changed.length }),
      error_message: t("common.failed_to_update_emails"),
      action_type: "star",
    });
  }, [email_state.emails, update_email, is_drafts_view, is_scheduled_view, t]);

  const perform_toolbar_spam = useCallback(async (): Promise<void> => {
    if (is_drafts_view || is_scheduled_view) return;
    const selected = spam_reportable_only(
      email_state.emails.filter((e) => e.is_selected),
    );

    if (selected.length === 0) return;

    const expanded_ids = Array.from(
      new Set(selected.flatMap(expand_email_ids)),
    );

    remove_index_ids(expanded_ids);

    const thread_removed_ids = new Map<string, string[]>();

    for (const email of selected) {
      if (email.thread_token && !thread_removed_ids.has(email.thread_token)) {
        thread_removed_ids.set(
          email.thread_token,
          remove_thread_entries(email.thread_token),
        );
      }
    }

    const message_ids_of = (email: InboxEmail): string[] =>
      Array.from(
        new Set([
          ...expand_email_ids(email),
          ...(email.thread_token
            ? (thread_removed_ids.get(email.thread_token) ?? [])
            : []),
        ]),
      );
    const all_spam_ids = Array.from(new Set(selected.flatMap(message_ids_of)));

    let failed_message_ids: string[];

    try {
      const update_result = await bulk_update_metadata_by_ids(all_spam_ids, {
        is_spam: true,
        is_trashed: false,
      });

      failed_message_ids = update_result.failed_ids;
    } catch {
      failed_message_ids = all_spam_ids;
    }

    const failed_message_set = new Set(failed_message_ids);
    const failed_emails = selected.filter((email) =>
      message_ids_of(email).some((id) => failed_message_set.has(id)),
    );
    const failed_email_ids = new Set(failed_emails.map((email) => email.id));
    const succeeded_emails = selected.filter(
      (email) => !failed_email_ids.has(email.id),
    );

    if (failed_emails.length > 0) {
      reindex_ids(Array.from(new Set(failed_emails.flatMap(message_ids_of))));
    }
    const succeeded_spam_tokens = succeeded_emails
      .filter((e) => trashes_whole_thread(e, preferences.conversation_grouping))
      .map((e) => e.thread_token);

    await sync_thread_spam(succeeded_spam_tokens, true);
    const unique_senders = new Set(
      succeeded_emails.map((e) => e.sender_email).filter(Boolean),
    );

    for (const sender of unique_senders) {
      report_spam_sender(sender).catch((caught) =>
        ignore_error(
          "components/email/inbox/use_inbox_toolbar_actions:message_ids_of",
          caught,
        ),
      );
    }
    const succeeded_deltas = succeeded_emails.map(compute_removal_deltas);

    for (const email of succeeded_emails) {
      remove_email(email.id);
    }
    for (const d of succeeded_deltas) {
      apply_stat_deltas(d);
    }

    const succeeded_message_ids = Array.from(
      new Set(succeeded_emails.flatMap(message_ids_of)),
    );

    show_bulk_result_toast({
      result: bulk_action_result(
        selected.map((email) => email.id),
        failed_email_ids,
      ),
      t,
      success_message: t("common.conversations_marked_as_spam_bulk", {
        count: succeeded_emails.length,
      }),
      error_message: t("common.failed_to_mark_as_spam"),
      action_type: "spam",
      email_ids: succeeded_message_ids,
      conversation_ids: succeeded_emails.map((email) => email.id),
      on_undo: async () => {
        for (const d of succeeded_deltas) {
          revert_stat_deltas(d);
        }
        const reverted = await bulk_update_metadata_by_ids(
          succeeded_message_ids,
          {
            is_spam: false,
          },
        );
        await sync_thread_spam(succeeded_spam_tokens, false);
        reindex_ids(succeeded_message_ids);
        for (const sender of unique_senders) {
          remove_spam_sender(sender).catch((caught) =>
            ignore_error(
              "components/email/inbox/use_inbox_toolbar_actions:message_ids_of",
              caught,
            ),
          );
        }
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        if (reverted?.failed_ids?.length)
          throw new Error("spam undo incomplete");
      },
    });
  }, [email_state.emails, remove_email, is_drafts_view, is_scheduled_view, t]);

  const handle_toolbar_spam = useCallback((): void => {
    if (!email_state.emails.some((e) => e.is_selected && is_spam_reportable(e)))
      return;
    if (!preferences.confirm_before_spam) {
      perform_toolbar_spam();
    } else {
      set_confirmations((prev) => ({ ...prev, show_spam: true }));
    }
  }, [
    email_state.emails,
    preferences.confirm_before_spam,
    perform_toolbar_spam,
  ]);

  const confirm_spam = useCallback(async (): Promise<void> => {
    if (dont_ask_spam) {
      update_preference("confirm_before_spam", false, true);
    }
    await perform_toolbar_spam();
    set_confirmations((prev) => ({ ...prev, show_spam: false }));
    set_dont_ask_spam(false);
  }, [dont_ask_spam, perform_toolbar_spam, update_preference, save_now]);

  const cancel_spam = useCallback((): void => {
    set_confirmations((prev) => ({ ...prev, show_spam: false }));
    set_dont_ask_spam(false);
  }, []);

  const handle_toolbar_restore = useCallback(
    async (force_spam_restore = false): Promise<void> => {
      const selected = email_state.emails.filter((e) => e.is_selected);

      if (selected.length === 0) return;
      const is_spam_restore = force_spam_restore || current_view === "spam";
      const total = selected.length;

      if (total > 5) {
        show_action_toast({
          message: t("common.processing_count", { completed: 0, total }),
          action_type: "progress",
          email_ids: selected.map((e) => e.id),
          progress: { completed: 0, total },
        });
      }

      const restores_thread = (e: InboxEmail): boolean =>
        !is_spam_restore &&
        (e.thread_message_count ?? 0) > 1 &&
        trashes_whole_thread(e, preferences.conversation_grouping);
      const thread_tokens = Array.from(
        new Set(
          selected.filter(restores_thread).map((e) => e.thread_token as string),
        ),
      );
      const singleton_emails = selected.filter((e) => !restores_thread(e));
      const singleton_ids = singleton_emails.flatMap((e) =>
        expand_email_ids(e),
      );

      const thread_ids_of = (tok: string): string[] =>
        selected
          .filter((e) => e.thread_token === tok)
          .flatMap((e) => expand_email_ids(e));
      const thread_results = await Promise.all(
        thread_tokens.map((tok) =>
          set_thread_trashed(tok, thread_ids_of(tok), false),
        ),
      );
      const bulk_result =
        singleton_ids.length > 0
          ? await bulk_update_metadata_by_ids(
              singleton_ids,
              is_spam_restore ? { is_spam: false } : { is_trashed: false },
            ).catch(() => null)
          : { success: true, updated_count: 0, failed_ids: [] };

      if (total > 5) update_progress_toast(total, total, t);

      const failed_threads = new Set(
        thread_tokens.filter((_, index) => !thread_results[index]?.data),
      );
      const failed_ids = new Set(
        bulk_result ? bulk_result.failed_ids : singleton_ids,
      );
      const singleton_set = new Set(singleton_emails.map((e) => e.id));
      const restored = selected.filter((e) =>
        singleton_set.has(e.id)
          ? !expand_email_ids(e).some((id) => failed_ids.has(id))
          : !failed_threads.has(e.thread_token as string),
      );

      const undo_threads = thread_tokens.filter(
        (tok) => !failed_threads.has(tok),
      );
      const undo_ids = restored
        .filter((e) => singleton_set.has(e.id))
        .flatMap((e) => expand_email_ids(e));

      if (restored.length === 0) {
        if (total > 5) hide_action_toast();
        show_toast(t("common.failed_to_restore_conversations"), "error");
        emit_mail_changed();

        return;
      }
      if (is_spam_restore) {
        const unique_senders = new Set(
          restored.map((e) => e.sender_email).filter(Boolean),
        );

        for (const sender of unique_senders) {
          remove_spam_sender(sender).catch((caught) =>
            ignore_error(
              "components/email/inbox/use_inbox_toolbar_actions:message_ids_of",
              caught,
            ),
          );
        }
      }
      for (const email of restored) {
        if (is_spam_restore) {
          const deltas = compute_restore_deltas(email);

          remove_email(email.id);
          apply_stat_deltas(deltas);
        } else {
          const deltas = compute_untrash_deltas(email);

          remove_email(email.id);
          apply_stat_deltas(deltas);
        }
      }
      const restored_ids = Array.from(
        new Set(restored.flatMap((e) => expand_email_ids(e))),
      );
      const restore_flag = is_spam_restore ? "is_spam" : "is_trashed";

      reindex_ids(restored_ids);
      for (const id of restored_ids) {
        emit_mail_item_updated({ id, [restore_flag]: false });
      }
      emit_mail_changed();
      const restored_message = t("common.conversations_restored_bulk", {
        count: restored.length,
      });

      show_action_toast({
        message: is_spam_restore
          ? with_not_spam_notice(t, restored_message)
          : restored_message,
        action_type: "restore",
        has_not_spam_notice: is_spam_restore,
        email_ids: restored.map((e) => e.id),
        on_undo: async () => {
          if (is_spam_restore) {
            const unique_senders = new Set(
              spam_reportable_only(restored)
                .map((e) => e.sender_email)
                .filter(Boolean),
            );

            for (const sender of unique_senders) {
              report_spam_sender(sender).catch((caught) =>
                ignore_error(
                  "components/email/inbox/use_inbox_toolbar_actions:message_ids_of",
                  caught,
                ),
              );
            }
          }
          const undo_update = is_spam_restore
            ? { is_spam: true }
            : { is_trashed: true };

          const exempt_ids = new Set(
            is_spam_restore
              ? restored
                  .filter((e) => !is_spam_reportable(e))
                  .flatMap(expand_email_ids)
              : [],
          );
          const reapply_ids = undo_ids.filter((id) => !exempt_ids.has(id));

          const [thread_undo_results, bulk_undo_result] = await Promise.all([
            Promise.all(
              undo_threads.map((tok) =>
                set_thread_trashed(tok, thread_ids_of(tok), true),
              ),
            ),
            reapply_ids.length > 0
              ? bulk_update_metadata_by_ids(reapply_ids, undo_update).catch(
                  () => null,
                )
              : Promise.resolve({ success: true, failed_ids: [] as string[] }),
          ]);
          const failed_undo = new Set<string>(
            bulk_undo_result ? bulk_undo_result.failed_ids : reapply_ids,
          );

          undo_threads.forEach((tok, index) => {
            if (!thread_undo_results[index]?.data) {
              for (const id of thread_ids_of(tok)) failed_undo.add(id);
            }
          });
          const undone_ids = restored_ids.filter(
            (id) => !failed_undo.has(id) && !exempt_ids.has(id),
          );

          for (const id of undone_ids) {
            emit_mail_item_updated({ id, [restore_flag]: true });
          }
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
          if (undone_ids.length < restored_ids.length) {
            throw new Error("undo restore failed");
          }
        },
      });
    },
    [
      email_state.emails,
      current_view,
      preferences.conversation_grouping,
      remove_email,
      apply_stat_deltas,
      t,
    ],
  );

  return {
    confirmations,
    dont_ask_delete,
    set_dont_ask_delete,
    dont_ask_archive,
    set_dont_ask_archive,
    dont_ask_spam,
    set_dont_ask_spam,
    show_empty_spam_dialog,
    is_emptying_spam,
    show_empty_trash_dialog,
    is_emptying_trash,
    show_single_delete_confirm,
    show_single_spam_confirm,
    show_single_archive_confirm,
    dont_ask_single_delete,
    set_dont_ask_single_delete,
    dont_ask_single_spam,
    set_dont_ask_single_spam,
    dont_ask_single_archive,
    set_dont_ask_single_archive,
    set_pending_delete_email,
    set_show_single_delete_confirm,
    set_pending_spam_email,
    set_show_single_spam_confirm,
    set_pending_archive_email,
    set_show_single_archive_confirm,
    handle_toolbar_delete: delete_actions.handle_toolbar_delete,
    selection_has_trashed: delete_actions.selection_has_trashed,
    pending_delete_is_permanent: delete_actions.pending_delete_is_permanent,
    handle_toolbar_archive: archive_snooze_actions.handle_toolbar_archive,
    handle_toolbar_unarchive: archive_snooze_actions.handle_toolbar_unarchive,
    handle_toolbar_toggle_folder:
      folder_tag_actions.handle_toolbar_toggle_folder,
    handle_toolbar_move_out_of_bin:
      folder_tag_actions.handle_toolbar_move_out_of_bin,
    handle_toolbar_toggle_tag: folder_tag_actions.handle_toolbar_toggle_tag,
    confirm_delete: delete_actions.confirm_delete,
    confirm_archive: archive_snooze_actions.confirm_archive,
    cancel_delete: delete_actions.cancel_delete,
    cancel_archive: archive_snooze_actions.cancel_archive,
    confirm_single_delete: delete_actions.confirm_single_delete,
    cancel_single_delete: delete_actions.cancel_single_delete,
    confirm_single_spam,
    cancel_single_spam,
    confirm_single_archive: archive_snooze_actions.confirm_single_archive,
    cancel_single_archive: archive_snooze_actions.cancel_single_archive,
    handle_empty_spam,
    confirm_empty_spam,
    cancel_empty_spam,
    handle_empty_trash: delete_actions.handle_empty_trash,
    confirm_empty_trash: delete_actions.confirm_empty_trash,
    cancel_empty_trash: delete_actions.cancel_empty_trash,
    dont_ask_empty_trash: delete_actions.dont_ask_empty_trash,
    set_dont_ask_empty_trash: delete_actions.set_dont_ask_empty_trash,
    handle_toolbar_mark_read,
    handle_toolbar_mark_unread,
    handle_toolbar_toggle_star,
    handle_toolbar_spam,
    confirm_spam,
    cancel_spam,
    handle_toolbar_restore,
    handle_toolbar_snooze: archive_snooze_actions.handle_toolbar_snooze,
  };
}
