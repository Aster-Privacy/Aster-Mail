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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { MailItem } from "@/services/api/mail";
import type { TranslationKey } from "@/lib/i18n/types";
import type { DraftWithContent } from "@/services/api/multi_drafts";
import type {
  DecryptedEmail,
  ReplyData,
  ForwardData,
} from "@/components/email/email_viewer_types";

import { quotable_source } from "@/lib/html_text";
import { useCallback, useEffect, useRef } from "react";

import { use_message_actions } from "./email_viewer_message_actions";
import {
  is_mail_item_in_trash,
  permanently_delete_message_ids,
  trashed_conversation_ids,
} from "./viewer_shared/trash_placement";

import {
  has_sender_identity_doubt,
  is_system_email,
  is_spam_reportable,
} from "@/lib/utils";
import { extract_reply_to } from "@/utils/reply_to";
import { build_reply_recipient } from "@/components/email/build_reply_recipient";
import {
  build_reply_from_address,
  resolve_received_on_alias,
} from "@/components/email/build_reply_from_address";
import {
  ensure_aliases_and_domains_loaded,
  get_cached_aliases,
} from "@/components/settings/hooks/use_aliases";
import { open_block_sender_dialog } from "@/components/modals/block_sender_dialog_host";
import { resolve_delivery_reply_address } from "@/components/email/delivery_reply_address";
import { build_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
import {
  get_cached_alias_for_routing_token,
  get_cached_ghost_for_routing_token,
} from "@/hooks/use_sender_aliases";
import {
  update_item_metadata,
  bulk_update_metadata_by_ids,
} from "@/services/crypto/mail_metadata";
import { batch_archive, batch_unarchive } from "@/services/api/archive";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import {
  revert_read_change,
  show_read_state_toast,
} from "@/components/email/read_state_toast";
import { begin_detail_action } from "@/lib/detail_action_gate";
import { restore_detail_rows } from "@/hooks/restore_detail_rows";
import { forget_removed_ids } from "@/services/removed_items";
import {
  emit_mail_changed,
  emit_mail_item_updated,
  emit_mail_items_removed,
  emit_mail_soft_refresh,
} from "@/hooks/mail_events";
import {
  preload_print_email,
  print_email,
  print_thread,
} from "@/utils/print_email_loader";
import { build_thread_print_data } from "@/utils/thread_print_data";
import { preload_when_idle } from "@/utils/lazy_with_retry";
import {
  begin_read_change,
  is_read_ticket_current,
} from "@/services/read_intent";
import { execute_unsubscribe } from "@/utils/unsubscribe_detector";
import { show_unsubscribe_toast } from "@/utils/unsubscribe_toast";
import { persist_unsubscribe } from "@/hooks/use_unsubscribed_senders";
import {
  adjust_stats_spam,
  adjust_stats_unread,
  invalidate_mail_stats,
} from "@/hooks/use_mail_stats";
import {
  conversation_has_unread_sibling,
  read_clears_conversation,
} from "@/hooks/unread_read_delta";
import {
  compute_archive_deltas,
  compute_unarchive_deltas,
  compute_trash_deltas,
  apply_stat_deltas,
  revert_stat_deltas,
} from "@/hooks/use_stat_helpers";
import { remove_spam_sender } from "@/services/api/mail";
import { reindex_ids } from "@/services/category_index";
import { sync_thread_spam } from "@/services/trash_state";
import { mark_conversation_read } from "@/hooks/mark_conversation_read";
import { set_forward_mail_id } from "@/services/forward_store";
import { remember_forward_from } from "@/components/email/delivery_reply_address";
import { add_alias_pin } from "@/services/api/alias_pins";
import { prompt_upgrade } from "@/components/settings/aliases/feature_lock";
import { same_address_ignoring_dots } from "@/utils/address_dots";
import mail_logo_url from "@/assets/mail_logo.webp";
import { ignore_error } from "@/lib/ignore_error";
import { with_not_spam_notice } from "@/lib/not_spam_notice";
import { copy_text, copy_text_or_throw } from "@/utils/copy_text";
import {
  app_locale,
  format_print_timestamp,
  get_display_time_zone,
} from "@/utils/date_format";
import { resolve_reply_references } from "@/lib/reply_references";
import { report_spam_with_retract } from "@/components/email/viewer_shared/report_phishing";

export interface EmailViewerActionsDeps {
  email_id: string;
  email: DecryptedEmail | null;
  mail_item: MailItem | null;
  is_read: boolean;
  is_pinned: boolean;
  is_archive_loading: boolean;
  is_spam_loading: boolean;
  is_trash_loading: boolean;
  is_pin_loading: boolean;
  is_external: boolean;
  thread_messages: DecryptedThreadMessage[];
  current_user_email: string;
  thread_ghost_email: string | undefined;
  set_is_read: (v: boolean) => void;
  set_is_pinned: (v: boolean) => void;
  set_is_archive_loading: (v: boolean) => void;
  set_is_spam_loading: (v: boolean) => void;
  set_is_trash_loading: (v: boolean) => void;
  set_is_pin_loading: (v: boolean) => void;
  set_mail_item: React.Dispatch<React.SetStateAction<MailItem | null>>;
  set_thread_messages: React.Dispatch<
    React.SetStateAction<DecryptedThreadMessage[]>
  >;
  set_thread_draft: (v: DraftWithContent | null) => void;
  set_view_source_message: (v: DecryptedThreadMessage | null) => void;
  on_dismiss: () => void;
  keep_open_on_unread?: boolean;
  on_advance?: () => boolean;
  on_reply?: (data: ReplyData) => void;
  on_forward?: (data: ForwardData) => void;
  on_edit_draft?: (draft: DraftWithContent) => void;
  is_sender_pinning_locked?: boolean;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  format_email_detail: (date: Date) => string;
  preferences_default_reply_behavior: string;
  preferences_conversation_grouping?: boolean;
}

export function use_email_viewer_actions(deps: EmailViewerActionsDeps) {
  const open_id_ref = useRef(deps.email_id);

  open_id_ref.current = deps.email_id;

  const dismiss_or_advance = useCallback(
    (acted_id: string) => {
      if (open_id_ref.current !== acted_id) return;
      if (deps.on_advance?.()) return;

      deps.on_dismiss();
    },
    [deps.on_advance, deps.on_dismiss],
  );

  const copy_to_clipboard = useCallback(
    async (text: string, label: string) => {
      const clear_clipboard_after_timeout = () => {
        setTimeout(async () => {
          try {
            const current_text = await navigator.clipboard.readText();

            if (current_text === text) {
              await copy_text_or_throw("");
            }
          } catch (error) {
            if (import.meta.env.DEV) console.error(error);
          }
        }, 60000);
      };

      if (await copy_text(text)) {
        show_toast(deps.t("common.item_copied", { label }), "success");
        clear_clipboard_after_timeout();
      } else {
        show_toast(deps.t("common.failed_to_copy"), "error");
      }
    },
    [deps.t],
  );

  const handle_reply = useCallback(
    (options?: { reply_all?: boolean }) => {
      if (!deps.email || !deps.on_reply || is_system_email(deps.email)) return;
      const is_reply_all =
        options?.reply_all === true ||
        deps.preferences_default_reply_behavior === "reply_all";
      const opened_id = deps.email.id;
      const is_sender_doubted =
        has_sender_identity_doubt(deps.email) ||
        has_sender_identity_doubt(
          deps.thread_messages.find((message) => message.id === opened_id),
        );
      const is_own_message =
        deps.mail_item?.item_type === "sent" ||
        (!is_sender_doubted &&
          !!deps.current_user_email &&
          same_address_ignoring_dots(
            deps.email.sender_email,
            deps.current_user_email,
          ));
      const is_forwarded = !is_own_message && !!deps.email.display_sender_email;
      const { recipient_name, recipient_email } = build_reply_recipient(
        {
          sender_name: deps.email.sender,
          sender_email: deps.email.sender_email,
          first_to: deps.email.to?.[0],
          reply_to: deps.email.reply_to,
          reply_alias: is_forwarded
            ? { name: deps.email.sender, email: deps.email.sender_email }
            : undefined,
          own_addresses: deps.current_user_email
            ? [deps.current_user_email]
            : undefined,
        },
        is_own_message,
      );

      const to_emails = deps.email.to?.map((r) => r.email) ?? [];
      const cc_emails = deps.email.cc?.map((r) => r.email) ?? [];
      const reply_from_address = build_reply_from_address(
        {
          sender_email: deps.email.sender_email,
          raw_headers: deps.email.raw_headers,
          to_emails,
          cc_emails,
          received_on_alias:
            resolve_received_on_alias(
              deps.mail_item?.routing_token,
              get_cached_aliases(),
            ) ??
            get_cached_alias_for_routing_token(deps.mail_item?.routing_token) ??
            get_cached_ghost_for_routing_token(deps.mail_item?.routing_token),
        },
        is_own_message,
      );

      const rfc_message_id = resolve_reply_references(
        deps.email,
        deps.thread_messages,
      );

      const data: ReplyData = {
        recipient_name,
        recipient_email,
        recipient_avatar: "",
        ...(is_forwarded
          ? {
              quote_sender_name:
                deps.email.display_sender_name || deps.email.sender,
              quote_sender_email: deps.email.display_sender_email,
            }
          : {}),
        original_subject: deps.email.subject,
        original_body: deps.email.body,
        original_timestamp: deps.email.timestamp,
        thread_token: deps.email.thread_token,
        original_email_id: deps.email.id,
        is_external: deps.is_external,
        original_to: to_emails,
        reply_from_address,
        original_rfc_message_id: rfc_message_id,
      };

      if (is_reply_all) {
        data.reply_all = true;
        data.original_cc = cc_emails;
      }

      deps.on_reply(data);
    },
    [
      deps.email,
      deps.on_reply,
      deps.preferences_default_reply_behavior,
      deps.is_external,
      deps.mail_item,
      deps.current_user_email,
      deps.thread_messages,
    ],
  );

  const handle_forward = useCallback(() => {
    if (!deps.email || !deps.on_forward) return;
    set_forward_mail_id(deps.email.id);
    remember_forward_from(deps.email.id, {
      is_own_message: deps.mail_item?.item_type === "sent",
      sender_email: deps.email.sender_email,
      routing_token: deps.mail_item?.routing_token,
      raw_headers: deps.email.raw_headers,
      to_emails: deps.email.to?.map((r) => r.email),
      cc_emails: deps.email.cc?.map((r) => r.email),
    });
    deps.on_forward({
      sender_name: deps.email.sender,
      sender_email: deps.email.sender_email,
      sender_avatar: mail_logo_url,
      email_subject: deps.email.subject,
      email_body: deps.email.body,
      email_timestamp: deps.email.timestamp,
      original_mail_id: deps.email.id,
    });
  }, [deps.email, deps.on_forward, deps.mail_item]);

  const handle_edit_thread_draft = useCallback(
    (draft: DraftWithContent) => {
      if (deps.on_edit_draft) {
        deps.on_edit_draft(draft);
      }
    },
    [deps.on_edit_draft],
  );

  const handle_thread_draft_deleted = useCallback(() => {
    deps.set_thread_draft(null);
  }, []);

  const handle_read_toggle = useCallback(async () => {
    if (!deps.email_id || !deps.mail_item) return;
    const current_mail_item = deps.mail_item;
    const new_state = !deps.is_read;
    const is_received = current_mail_item.item_type === "received";
    const acted_id = deps.email_id;
    const read_ticket = begin_read_change([acted_id]);

    deps.set_is_read(new_state);
    deps.set_mail_item((prev) =>
      prev
        ? {
            ...prev,
            metadata: prev.metadata
              ? { ...prev.metadata, is_read: new_state }
              : undefined,
          }
        : prev,
    );

    const thread_has_other_unread = deps.thread_messages.some(
      (m) => m.id !== deps.email_id && !m.is_read && m.item_type === "received",
    );
    const conversation_options = {
      thread_token: current_mail_item.thread_token,
      thread_message_count: current_mail_item.thread_message_count,
      conversation_grouping: deps.preferences_conversation_grouping,
      acted_id: deps.email_id,
      sibling_unread: thread_has_other_unread,
    };
    const should_adjust_unread =
      is_received &&
      (new_state
        ? read_clears_conversation(conversation_options)
        : !conversation_has_unread_sibling(conversation_options));

    if (should_adjust_unread) {
      adjust_stats_unread(new_state ? -1 : 1);
    }

    const write = update_item_metadata(
      acted_id,
      {
        encrypted_metadata: current_mail_item.encrypted_metadata,
        metadata_nonce: current_mail_item.metadata_nonce,
        metadata_version: current_mail_item.metadata_version,
      },
      { is_read: new_state },
    );

    emit_mail_item_updated({ id: acted_id, is_read: new_state });
    const result = await write;

    if (!is_read_ticket_current(acted_id, read_ticket)) return;
    const still_open = open_id_ref.current === acted_id;

    if (!result.success) {
      if (still_open) {
        deps.set_is_read(!new_state);
        deps.set_mail_item((prev) =>
          prev
            ? {
                ...prev,
                metadata: prev.metadata
                  ? { ...prev.metadata, is_read: !new_state }
                  : undefined,
              }
            : prev,
        );
      }
      if (should_adjust_unread) {
        adjust_stats_unread(new_state ? 1 : -1);
      }
      emit_mail_item_updated({ id: acted_id, is_read: !new_state });
      show_toast(deps.t("common.failed_to_update_emails"), "error");
    } else {
      if (still_open) {
        deps.set_mail_item((prev) =>
          prev
            ? {
                ...prev,
                encrypted_metadata:
                  result.encrypted?.encrypted_metadata ??
                  prev.encrypted_metadata,
                metadata_nonce:
                  result.encrypted?.metadata_nonce ?? prev.metadata_nonce,
              }
            : prev,
        );
      }
      emit_mail_item_updated({
        id: acted_id,
        is_read: new_state,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      if (new_state && is_received) {
        mark_conversation_read(conversation_options);
      }
      show_read_state_toast({
        t: deps.t,
        is_read: new_state,
        email_ids: [acted_id],
        on_undo: () =>
          revert_read_change({
            id: acted_id,
            applied_state: new_state,
            should_adjust_unread,
            encrypted_metadata:
              result.encrypted?.encrypted_metadata ??
              current_mail_item.encrypted_metadata,
            metadata_nonce:
              result.encrypted?.metadata_nonce ??
              current_mail_item.metadata_nonce,
            on_reverted: () => {
              if (open_id_ref.current === acted_id) {
                deps.set_is_read(!new_state);
              }
            },
          }),
      });
      if (!new_state && still_open && !deps.keep_open_on_unread) {
        deps.on_dismiss();
      }
    }
  }, [
    deps.email_id,
    deps.is_read,
    deps.mail_item,
    deps.on_dismiss,
    deps.keep_open_on_unread,
    deps.preferences_conversation_grouping,
    deps.t,
  ]);

  const handle_pin_toggle = useCallback(async () => {
    if (!deps.email_id || deps.is_pin_loading || !deps.mail_item) return;
    const acted_id = deps.email_id;
    const previous_state = deps.is_pinned;
    const new_state = !deps.is_pinned;

    deps.set_is_pinned(new_state);
    deps.set_is_pin_loading(true);
    const result = await update_item_metadata(
      acted_id,
      {
        encrypted_metadata: deps.mail_item.encrypted_metadata,
        metadata_nonce: deps.mail_item.metadata_nonce,
        metadata_version: deps.mail_item.metadata_version,
      },
      { is_pinned: new_state },
    );
    const still_open = open_id_ref.current === acted_id;

    deps.set_is_pin_loading(false);
    if (!result.success) {
      if (still_open) deps.set_is_pinned(previous_state);
      show_toast(deps.t("common.failed_to_update_emails"), "error");
    } else {
      if (still_open) {
        deps.set_mail_item((prev) =>
          prev
            ? {
                ...prev,
                encrypted_metadata:
                  result.encrypted?.encrypted_metadata ??
                  prev.encrypted_metadata,
                metadata_nonce:
                  result.encrypted?.metadata_nonce ?? prev.metadata_nonce,
                metadata: prev.metadata
                  ? { ...prev.metadata, is_pinned: new_state }
                  : undefined,
              }
            : prev,
        );
      }
      emit_mail_item_updated({
        id: acted_id,
        is_pinned: new_state,
        encrypted_metadata: result.encrypted?.encrypted_metadata,
        metadata_nonce: result.encrypted?.metadata_nonce,
      });
      show_action_toast({
        message: new_state
          ? deps.t("common.pinned_to_top")
          : deps.t("common.unpinned_toast"),
        action_type: "pin",
        email_ids: [deps.email_id],
      });
    }
  }, [
    deps.email_id,
    deps.is_pin_loading,
    deps.is_pinned,
    deps.mail_item,
    deps.t,
  ]);

  const handle_archive = useCallback(async () => {
    if (!deps.email_id || deps.is_archive_loading) return;
    if (!begin_detail_action()) return;

    const acted_id = deps.email_id;
    const archive_ids = Array.from(
      new Set([
        acted_id,
        ...deps.thread_messages
          .filter((m) => m.item_type !== "draft" && !m.is_deleted)
          .map((m) => m.id),
      ]),
    );

    const deltas = deps.mail_item
      ? compute_archive_deltas({
          item_type: deps.mail_item.item_type,
          is_read: deps.is_read,
        })
      : null;

    if (deltas) apply_stat_deltas(deltas);

    emit_mail_items_removed({ ids: archive_ids, action: "archive" });
    dismiss_or_advance(acted_id);

    const result = await batch_archive({ ids: archive_ids, tier: "hot" });

    if (result.data?.success) {
      await bulk_update_metadata_by_ids(archive_ids, { is_archived: true });
      invalidate_mail_stats();
      for (const id of archive_ids) {
        emit_mail_item_updated({ id, is_archived: true });
      }
      emit_mail_changed();
      show_action_toast({
        message: deps.t("common.message_archived"),
        action_type: "archive",
        email_ids: archive_ids,
        conversation_ids: [deps.email_id],
        on_undo: async () => {
          if (deltas) revert_stat_deltas(deltas);
          const undo_result = await batch_unarchive({ ids: archive_ids });

          if (undo_result.error || !undo_result.data?.success) {
            reindex_ids(archive_ids);
            throw new Error("undo unarchive failed");
          }
          await bulk_update_metadata_by_ids(archive_ids, {
            is_archived: false,
          });
          invalidate_mail_stats();
          forget_removed_ids(archive_ids);
          for (const id of archive_ids) {
            emit_mail_item_updated({ id, is_archived: false });
          }
          emit_mail_soft_refresh();
        },
      });
    } else {
      if (deltas) revert_stat_deltas(deltas);
      restore_detail_rows(archive_ids, { is_archived: false });
      show_toast(deps.t("common.failed_to_archive_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.thread_messages,
    deps.is_archive_loading,
    dismiss_or_advance,
    deps.t,
    deps.mail_item,
    deps.is_read,
  ]);

  const handle_unarchive = useCallback(async () => {
    if (!deps.email_id || deps.is_archive_loading) return;
    deps.set_is_archive_loading(true);

    const deltas = deps.mail_item
      ? compute_unarchive_deltas({
          item_type: deps.mail_item.item_type,
          is_read: deps.is_read,
        })
      : null;

    if (deltas) apply_stat_deltas(deltas);

    const result = await batch_unarchive({ ids: [deps.email_id] });

    deps.set_is_archive_loading(false);
    if (result.data?.success) {
      await bulk_update_metadata_by_ids([deps.email_id], {
        is_archived: false,
      });
      invalidate_mail_stats();
      emit_mail_item_updated({ id: deps.email_id, is_archived: false });
      reindex_ids([deps.email_id]);
      emit_mail_changed();
      show_action_toast({
        message: deps.t("common.moved_to_inbox_toast"),
        action_type: "restore",
        email_ids: [deps.email_id],
        on_undo: async () => {
          if (deltas) revert_stat_deltas(deltas);
          const undo_result = await batch_archive({
            ids: [deps.email_id],
            tier: "hot",
          });

          if (undo_result.error || !undo_result.data?.success) {
            reindex_ids([deps.email_id]);
            throw new Error("undo archive failed");
          }
          await bulk_update_metadata_by_ids([deps.email_id], {
            is_archived: true,
          });
          invalidate_mail_stats();
          emit_mail_item_updated({ id: deps.email_id, is_archived: true });
          emit_mail_soft_refresh();
        },
      });
      dismiss_or_advance(deps.email_id);
    } else {
      if (deltas) revert_stat_deltas(deltas);
      show_toast(deps.t("common.failed_to_unarchive_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.is_archive_loading,
    dismiss_or_advance,
    deps.t,
    deps.mail_item,
    deps.is_read,
  ]);

  const handle_spam = useCallback(async () => {
    if (!deps.email_id || deps.is_spam_loading || !deps.mail_item) return;
    if (!is_spam_reportable(deps.mail_item)) return;
    if (!begin_detail_action()) return;
    const acted_id = deps.email_id;
    const acted_item = deps.mail_item;
    const prev_is_trashed = deps.mail_item.is_trashed ?? false;
    const spam_thread_token = deps.mail_item.thread_token;
    const is_received = deps.mail_item.item_type === "received";
    const is_unread = !deps.is_read;

    if (is_received) {
      adjust_stats_spam(1);
      if (is_unread) adjust_stats_unread(-1);
    }

    const sender = deps.email?.sender_email;

    emit_mail_items_removed({ ids: [acted_id] });
    dismiss_or_advance(acted_id);

    const result = await update_item_metadata(
      acted_id,
      {
        encrypted_metadata: acted_item.encrypted_metadata,
        metadata_nonce: acted_item.metadata_nonce,
        metadata_version: acted_item.metadata_version,
      },
      { is_spam: true, is_trashed: false },
    );

    if (result.success) {
      await sync_thread_spam([spam_thread_token], true);
    }
    if (result.success) {
      const retract_report = sender ? report_spam_with_retract(sender) : null;

      emit_mail_changed();
      show_action_toast({
        message: deps.t("common.message_marked_as_spam"),
        action_type: "spam",
        email_ids: [acted_id],
        on_undo: async () => {
          if (is_received) {
            adjust_stats_spam(-1);
            if (is_unread) adjust_stats_unread(1);
          }

          const undo_result = await update_item_metadata(
            acted_id,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_spam: false, is_trashed: prev_is_trashed },
          );

          if (!undo_result.success) {
            if (is_received) {
              adjust_stats_spam(1);
              if (is_unread) adjust_stats_unread(-1);
            }
            throw new Error("undo spam failed");
          }
          await sync_thread_spam([spam_thread_token], false);
          reindex_ids([acted_id]);
          emit_mail_item_updated({
            id: acted_id,
            is_spam: false,
            is_trashed: prev_is_trashed,
          });
          void retract_report?.();
          emit_mail_soft_refresh();
        },
      });
    } else {
      if (is_received) {
        adjust_stats_spam(-1);
        if (is_unread) adjust_stats_unread(1);
      }
      restore_detail_rows([acted_id], {
        is_spam: false,
        is_trashed: prev_is_trashed,
      });
      show_toast(deps.t("common.failed_to_update_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.email?.sender_email,
    deps.is_spam_loading,
    dismiss_or_advance,
    deps.mail_item,
    deps.is_read,
    deps.t,
  ]);

  const handle_not_spam = useCallback(async () => {
    if (!deps.email_id || deps.is_spam_loading || !deps.mail_item) return;
    deps.set_is_spam_loading(true);
    const result = await update_item_metadata(
      deps.email_id,
      {
        encrypted_metadata: deps.mail_item.encrypted_metadata,
        metadata_nonce: deps.mail_item.metadata_nonce,
        metadata_version: deps.mail_item.metadata_version,
      },
      { is_spam: false },
    );

    if (result.success) {
      await sync_thread_spam([deps.mail_item.thread_token], false);
    }
    deps.set_is_spam_loading(false);
    if (result.success) {
      const sender = deps.email?.sender_email;

      if (sender) {
        remove_spam_sender(sender).catch((caught) =>
          ignore_error(
            "components/email/email_viewer_actions:clear_clipboard_after_timeout",
            caught,
          ),
        );
      }
      reindex_ids([deps.email_id]);
      emit_mail_changed();
      show_toast(
        with_not_spam_notice(deps.t, deps.t("common.marked_as_not_spam")),
        "success",
      );
      dismiss_or_advance(deps.email_id);
    } else {
      show_toast(deps.t("common.failed_to_update_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.email?.sender_email,
    deps.is_spam_loading,
    dismiss_or_advance,
    deps.mail_item,
    deps.t,
  ]);

  const handle_trash = useCallback(async () => {
    if (!deps.email_id || deps.is_trash_loading || !deps.mail_item) return;

    if (is_mail_item_in_trash(deps.mail_item)) {
      deps.set_is_trash_loading(true);
      const deleted = await permanently_delete_message_ids(
        trashed_conversation_ids(
          deps.email_id,
          deps.mail_item,
          deps.thread_messages,
        ),
      );

      deps.set_is_trash_loading(false);

      if (deleted) {
        show_toast(deps.t("common.email_permanently_deleted"), "success");
        dismiss_or_advance(deps.email_id);
      } else {
        show_toast(deps.t("common.failed_to_permanently_delete"), "error");
      }

      return;
    }

    if (!begin_detail_action()) return;

    const acted_id = deps.email_id;
    const acted_item = deps.mail_item;
    const deltas = compute_trash_deltas({
      item_type: acted_item.item_type,
      is_read: deps.is_read,
    });

    apply_stat_deltas(deltas);

    const other_thread_ids = Array.from(
      new Set(
        deps.thread_messages
          .filter(
            (m) =>
              m.id !== acted_id && m.item_type !== "draft" && !m.is_deleted,
          )
          .map((m) => m.id),
      ),
    );
    const trashed_ids = [acted_id, ...other_thread_ids];

    emit_mail_items_removed({ ids: trashed_ids });
    dismiss_or_advance(acted_id);

    const result = await update_item_metadata(
      acted_id,
      {
        encrypted_metadata: acted_item.encrypted_metadata,
        metadata_nonce: acted_item.metadata_nonce,
        metadata_version: acted_item.metadata_version,
      },
      { is_trashed: true },
    );

    if (result.success && other_thread_ids.length > 0) {
      await bulk_update_metadata_by_ids(other_thread_ids, {
        is_trashed: true,
      });
    }

    if (result.success) {
      emit_mail_changed();
      show_action_toast({
        message: deps.t("common.message_moved_to_trash"),
        action_type: "trash",
        email_ids: trashed_ids,
        conversation_ids: [deps.email_id],
        on_undo: async () => {
          revert_stat_deltas(deltas);

          const undo_result = await update_item_metadata(
            acted_id,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_trashed: false },
          );

          if (!undo_result.success) {
            apply_stat_deltas(deltas);
            throw new Error("undo trash failed");
          }
          if (other_thread_ids.length > 0) {
            await bulk_update_metadata_by_ids(other_thread_ids, {
              is_trashed: false,
            });
          }
          const restored_ids = trashed_ids;

          reindex_ids(restored_ids);
          for (const id of restored_ids) {
            emit_mail_item_updated({ id, is_trashed: false });
          }
          emit_mail_soft_refresh();
        },
      });
    } else {
      revert_stat_deltas(deltas);
      restore_detail_rows(trashed_ids, { is_trashed: false });
      show_toast(deps.t("common.failed_to_delete_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.thread_messages,
    deps.is_trash_loading,
    dismiss_or_advance,
    deps.mail_item,
    deps.is_read,
    deps.t,
  ]);

  useEffect(
    () =>
      preload_when_idle(() => {
        void preload_print_email();
      }),
    [],
  );

  const handle_print = useCallback(() => {
    if (!deps.email) return;
    if (deps.thread_messages.length > 1) {
      const thread_data = build_thread_print_data(
        deps.email.subject,
        deps.thread_messages,
      );

      if (thread_data) {
        print_thread(thread_data, deps.t);

        return;
      }
    }
    print_email(
      {
        subject: deps.email.subject,
        sender: deps.email.display_sender_name || deps.email.sender,
        sender_email:
          deps.email.display_sender_email || deps.email.sender_email,
        to: deps.email.to,
        cc: deps.email.cc,
        bcc: deps.email.bcc,
        timestamp: format_print_timestamp(
          deps.email.timestamp,
          deps.email.timestamp,
        ),
        body: deps.email.html_content || deps.email.body,
        message_id: deps.email.id,
      },
      deps.t,
    );
  }, [deps.email, deps.thread_messages, deps.t]);

  const handle_unsubscribe = useCallback(async () => {
    if (!deps.email?.unsubscribe_info) return;
    const info = deps.email.unsubscribe_info;

    try {
      const result = await execute_unsubscribe(
        info,
        build_unsubscribe_delivery(deps.mail_item, deps.email),
      );

      const record = () => {
        if (!deps.email) return;
        persist_unsubscribe(deps.email.sender_email, deps.email.sender || "", {
          unsubscribe_link: info.unsubscribe_link,
          list_unsubscribe_header: info.list_unsubscribe_header,
        });
      };

      show_unsubscribe_toast({
        outcome: result,
        info,
        t: deps.t,
        on_page_opened: record,
      });
      if (result === "api") record();
    } catch {
      show_unsubscribe_toast({ outcome: "error", info, t: deps.t });
    }
  }, [deps.email, deps.mail_item, deps.t]);

  const build_reply_data = useCallback(
    (msg: DecryptedThreadMessage, is_reply_all: boolean): ReplyData => {
      const is_own_message = msg.item_type === "sent";
      const is_forwarded = !is_own_message && !!msg.display_sender_email;
      const parsed_reply_to = extract_reply_to(msg.raw_headers);
      const { recipient_name, recipient_email } = build_reply_recipient(
        {
          sender_name: msg.sender_name,
          sender_email: msg.sender_email,
          first_to: msg.to_recipients?.[0],
          reply_to: parsed_reply_to
            ? { name: parsed_reply_to.name ?? "", email: parsed_reply_to.email }
            : undefined,
          reply_alias: is_forwarded
            ? { name: msg.sender_name, email: msg.sender_email }
            : undefined,
          own_addresses: deps.current_user_email
            ? [deps.current_user_email]
            : undefined,
        },
        is_own_message,
      );

      const to_emails = msg.to_recipients?.map((r) => r.email) ?? [];
      const cc_emails = msg.cc_recipients?.map((r) => r.email) ?? [];
      const reply_from_address = build_reply_from_address(
        {
          sender_email: msg.sender_email,
          raw_headers: msg.raw_headers,
          to_emails,
          cc_emails,
          received_on_alias: resolve_delivery_reply_address(
            msg.routing_token ?? deps.mail_item?.routing_token,
          ),
        },
        is_own_message,
      );

      const msg_rfc_message_id = resolve_reply_references(
        msg,
        deps.thread_messages,
      );

      const base: ReplyData = {
        recipient_name,
        recipient_email,
        recipient_avatar: "",
        ...(is_forwarded
          ? {
              quote_sender_name: msg.display_sender_name || msg.sender_name,
              quote_sender_email: msg.display_sender_email,
            }
          : {}),
        original_subject: msg.subject,
        original_body: quotable_source(msg),
        original_timestamp: new Date(msg.timestamp).toLocaleString(
          app_locale(),
          { timeZone: get_display_time_zone() },
        ),
        thread_token: deps.email?.thread_token,
        original_email_id: msg.id,
        is_external: msg.is_external || deps.is_external,
        thread_ghost_email: deps.thread_ghost_email,
        original_to: to_emails,
        reply_from_address,
        original_rfc_message_id: msg_rfc_message_id,
      };

      if (is_reply_all) {
        base.reply_all = true;
        base.original_cc = cc_emails;
      }

      return base;
    },
    [
      deps.email?.thread_token,
      deps.is_external,
      deps.thread_ghost_email,
      deps.thread_messages,
    ],
  );

  const {
    handle_per_message_reply,
    handle_per_message_reply_all,
    handle_per_message_forward,
    handle_per_message_archive,
    handle_per_message_trash,
    handle_per_message_print,
    handle_per_message_view_source,
    handle_per_message_report_phishing,
    handle_per_message_spam,
    handle_per_message_not_spam,
    handle_toggle_message_read,
  } = use_message_actions(deps, build_reply_data);

  const is_own_message =
    deps.mail_item?.item_type === "sent" ||
    (!!deps.current_user_email &&
      !!deps.email?.sender_email &&
      same_address_ignoring_dots(
        deps.email.sender_email,
        deps.current_user_email,
      ));

  const handle_block_sender_on_alias = useCallback(async () => {
    const routing_token = deps.mail_item?.routing_token;
    const sender = deps.email?.sender_email;

    if (!routing_token || !sender || is_own_message) return;
    if (!is_spam_reportable(deps.mail_item ?? {})) return;

    if (deps.is_sender_pinning_locked) {
      prompt_upgrade(
        deps.t("settings.feature_requires_upgrade"),
        undefined,
        "has_sender_pinning",
      );

      return;
    }

    const find_alias = () =>
      get_cached_aliases().find((a) => a.alias_address_hash === routing_token);

    if (!find_alias()) await ensure_aliases_and_domains_loaded();

    const matched = find_alias();

    if (!matched) {
      void open_block_sender_dialog({
        email: sender,
        name: deps.email?.sender,
        system_origin: deps.mail_item?.system_origin,
        is_external: deps.mail_item?.is_external,
      });

      return;
    }

    const response = await add_alias_pin(matched.id, sender, true);

    if (response.error) {
      show_toast(deps.t("mail.block_sender_on_alias_failed"), "error");
    } else {
      show_toast(
        deps.t("mail.block_sender_on_alias_success", {
          sender,
          alias: matched.full_address,
        }),
        "success",
      );
    }
  }, [
    deps.mail_item?.routing_token,
    deps.email?.sender_email,
    deps.is_sender_pinning_locked,
    deps.t,
    is_own_message,
  ]);

  return {
    copy_to_clipboard,
    handle_reply,
    handle_forward,
    handle_edit_thread_draft,
    handle_thread_draft_deleted,
    handle_read_toggle,
    handle_pin_toggle,
    handle_archive,
    handle_unarchive,
    handle_spam,
    handle_not_spam,
    handle_trash,
    handle_print,
    handle_unsubscribe,
    handle_per_message_reply,
    handle_per_message_reply_all,
    handle_per_message_forward,
    handle_per_message_archive,
    handle_per_message_trash,
    handle_per_message_print,
    handle_per_message_view_source,
    handle_per_message_report_phishing,
    handle_per_message_spam,
    handle_per_message_not_spam,
    handle_toggle_message_read,
    handle_block_sender_on_alias,
    show_block_sender_on_alias:
      !!deps.mail_item?.routing_token &&
      !is_own_message &&
      is_spam_reportable(deps.mail_item),
  };
}
