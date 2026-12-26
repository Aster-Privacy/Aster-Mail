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
import type {
  DecryptedEmail,
  EmailPopupViewerProps,
} from "@/components/email/hooks/popup_viewer_types";

import type { MutableRefObject } from "react";
import { quotable_source } from "@/lib/html_text";
import { useCallback, useEffect, useRef } from "react";

import {
  is_system_email,
  is_astermail_sender,
  is_spam_reportable,
} from "@/lib/utils";
import { extract_reply_to } from "@/utils/reply_to";
import { build_reply_recipient } from "@/components/email/build_reply_recipient";
import { build_reply_from_address } from "@/components/email/build_reply_from_address";
import { resolve_delivery_reply_address } from "@/components/email/delivery_reply_address";
import { build_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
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
import {
  MAIL_EVENTS,
  emit_mail_item_updated,
  emit_mail_items_removed,
} from "@/hooks/mail_events";
import {
  preload_print_email,
  print_email,
  print_thread,
} from "@/utils/print_email_loader";
import { build_thread_print_data } from "@/utils/thread_print_data";
import { preload_when_idle } from "@/utils/lazy_with_retry";
import { execute_unsubscribe } from "@/utils/unsubscribe_detector";
import { show_unsubscribe_toast } from "@/utils/unsubscribe_toast";
import { persist_unsubscribe } from "@/hooks/use_unsubscribed_senders";
import { adjust_stats_unread } from "@/hooks/use_mail_stats";
import {
  conversation_has_unread_sibling,
  read_clears_conversation,
} from "@/hooks/unread_read_delta";
import { mark_conversation_read } from "@/hooks/mark_conversation_read";
import { remove_spam_sender } from "@/services/api/mail";
import {
  mark_message_not_spam,
  report_phishing_with_undo,
  report_single_message_spam,
} from "@/components/email/viewer_shared/report_phishing";
import {
  is_mail_item_in_trash,
  is_thread_message_in_trash,
  permanently_delete_message_ids,
  trashed_conversation_ids,
} from "@/components/email/viewer_shared/trash_placement";
import { reindex_ids } from "@/services/category_index";
import { sync_thread_spam } from "@/services/trash_state";
import { set_forward_mail_id } from "@/services/forward_store";
import {
  remember_forward_from,
  remember_forward_from_message,
} from "@/components/email/delivery_reply_address";
import mail_logo_url from "@/assets/mail_logo.webp";
import { ignore_error } from "@/lib/ignore_error";
import { with_not_spam_notice } from "@/lib/not_spam_notice";
import {
  app_locale,
  format_print_timestamp,
  get_display_time_zone,
} from "@/utils/date_format";
import { resolve_reply_references } from "@/lib/reply_references";
import {
  begin_read_change,
  is_read_ticket_current,
} from "@/services/read_intent";
import { report_spam_with_retract } from "@/components/email/viewer_shared/report_phishing";

export interface PopupActionsDeps {
  email_id: string | null;
  email: DecryptedEmail | null;
  timestamp_date: MutableRefObject<Date | null>;
  mail_item: MailItem | null;
  is_read: boolean;
  is_pinned: boolean;
  is_archive_loading: boolean;
  is_spam_loading: boolean;
  is_trash_loading: boolean;
  is_pin_loading: boolean;
  thread_messages: DecryptedThreadMessage[];
  current_thread_token: string | null;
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
  on_close: () => void;
  on_advance?: () => boolean;
  on_reply?: EmailPopupViewerProps["on_reply"];
  on_forward?: EmailPopupViewerProps["on_forward"];
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  preferences_default_reply_behavior: string;
  preferences_conversation_grouping?: boolean;
}

export function use_popup_viewer_actions(deps: PopupActionsDeps) {
  const open_id_ref = useRef(deps.email_id);

  open_id_ref.current = deps.email_id;

  const close_or_advance = useCallback(
    (acted_id: string | null) => {
      if (open_id_ref.current !== acted_id) return;
      if (deps.on_advance?.()) return;

      deps.on_close();
    },
    [deps.on_advance, deps.on_close],
  );

  const read_toggle_in_flight = useRef(false);

  const handle_read_toggle = useCallback(async () => {
    if (!deps.email_id || !deps.mail_item || read_toggle_in_flight.current) {
      return;
    }

    read_toggle_in_flight.current = true;

    const current_mail_item = deps.mail_item;
    const new_state = !deps.is_read;
    const is_received = deps.mail_item.item_type === "received";

    deps.set_is_read(new_state);
    emit_mail_item_updated({ id: deps.email_id, is_read: new_state });

    const thread_has_other_unread = deps.thread_messages.some(
      (m) => m.id !== deps.email_id && !m.is_read && m.item_type === "received",
    );
    const conversation_options = {
      thread_token: deps.mail_item.thread_token,
      thread_message_count: deps.mail_item.thread_message_count,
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

    const acted_id = deps.email_id;
    const read_ticket = begin_read_change([acted_id]);
    const result = await update_item_metadata(
      acted_id,
      {
        encrypted_metadata: deps.mail_item.encrypted_metadata,
        metadata_nonce: deps.mail_item.metadata_nonce,
        metadata_version: deps.mail_item.metadata_version,
      },
      { is_read: new_state },
    ).finally(() => {
      read_toggle_in_flight.current = false;
    });

    if (!is_read_ticket_current(acted_id, read_ticket)) return;
    const still_open = open_id_ref.current === acted_id;

    if (!result.success) {
      if (still_open) deps.set_is_read(!new_state);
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
                metadata: prev.metadata
                  ? { ...prev.metadata, is_read: new_state }
                  : undefined,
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
      if (!new_state && still_open) {
        deps.on_close();
      }
    }
  }, [
    deps.email_id,
    deps.is_read,
    deps.mail_item,
    deps.on_close,
    deps.preferences_conversation_grouping,
    deps.t,
  ]);

  const handle_archive = useCallback(async () => {
    if (!deps.email_id || deps.is_archive_loading) return;

    deps.set_is_archive_loading(true);

    const result = await batch_archive({ ids: [deps.email_id], tier: "hot" });

    deps.set_is_archive_loading(false);

    if (result.data?.success) {
      const metadata_result = await bulk_update_metadata_by_ids(
        [deps.email_id],
        { is_archived: true },
      );

      if (!metadata_result.success) {
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      }
      emit_mail_items_removed({ ids: [deps.email_id] });
      emit_mail_item_updated({ id: deps.email_id, is_archived: true });
      show_action_toast({
        message: deps.t("common.message_archived"),
        action_type: "archive",
        email_ids: [deps.email_id],
        on_undo: async () => {
          const undo_result = await batch_unarchive({ ids: [deps.email_id!] });

          if (undo_result.error || !undo_result.data?.success) {
            reindex_ids([deps.email_id!]);
            throw new Error("undo unarchive failed");
          }
          await bulk_update_metadata_by_ids([deps.email_id!], {
            is_archived: false,
          });
          reindex_ids([deps.email_id!]);
          emit_mail_item_updated({ id: deps.email_id!, is_archived: false });
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
      close_or_advance(deps.email_id);
    } else {
      show_toast(deps.t("common.failed_to_archive_emails"), "error");
    }
  }, [deps.email_id, deps.is_archive_loading, close_or_advance, deps.t]);

  const handle_unarchive = useCallback(async () => {
    if (!deps.email_id || deps.is_archive_loading) return;

    deps.set_is_archive_loading(true);

    const result = await batch_unarchive({ ids: [deps.email_id] });

    deps.set_is_archive_loading(false);

    if (result.data?.success) {
      const metadata_result = await bulk_update_metadata_by_ids(
        [deps.email_id],
        { is_archived: false },
      );

      if (!metadata_result.success) {
        window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
      }
      emit_mail_item_updated({ id: deps.email_id, is_archived: false });
      reindex_ids([deps.email_id]);
      show_toast(deps.t("common.moved_to_inbox_toast"), "success");
      close_or_advance(deps.email_id);
    } else {
      show_toast(deps.t("common.failed_to_unarchive_emails"), "error");
    }
  }, [deps.email_id, deps.is_archive_loading, close_or_advance, deps.t]);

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
            "components/email/hooks/popup_viewer_actions:use_popup_viewer_actions",
            caught,
          ),
        );
      }
      emit_mail_items_removed({ ids: [deps.email_id] });
      reindex_ids([deps.email_id]);
      emit_mail_item_updated({ id: deps.email_id, is_spam: false });
      show_toast(
        with_not_spam_notice(deps.t, deps.t("common.marked_as_not_spam")),
        "success",
      );
      close_or_advance(deps.email_id);
    } else {
      show_toast(deps.t("common.failed_to_update_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.email?.sender_email,
    deps.is_spam_loading,
    deps.mail_item,
    close_or_advance,
    deps.t,
  ]);

  const handle_spam = useCallback(async () => {
    if (!deps.email_id || deps.is_spam_loading || !deps.mail_item) return;
    if (!is_spam_reportable(deps.mail_item)) return;

    deps.set_is_spam_loading(true);

    const prev_is_trashed = deps.mail_item.is_trashed ?? false;
    const spam_thread_token = deps.mail_item.thread_token;
    const result = await update_item_metadata(
      deps.email_id,
      {
        encrypted_metadata: deps.mail_item.encrypted_metadata,
        metadata_nonce: deps.mail_item.metadata_nonce,
        metadata_version: deps.mail_item.metadata_version,
      },
      { is_spam: true, is_trashed: false },
    );

    if (result.success) {
      await sync_thread_spam([spam_thread_token], true);
    }
    deps.set_is_spam_loading(false);

    if (result.success) {
      const sender = deps.email?.sender_email;

      const retract_report = sender ? report_spam_with_retract(sender) : null;
      emit_mail_items_removed({ ids: [deps.email_id] });
      emit_mail_item_updated({ id: deps.email_id, is_spam: true });
      show_action_toast({
        message: deps.t("common.message_marked_as_spam"),
        action_type: "spam",
        email_ids: [deps.email_id],
        on_undo: async () => {
          const undo_result = await update_item_metadata(
            deps.email_id!,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_spam: false, is_trashed: prev_is_trashed },
          );

          if (!undo_result.success) throw new Error("undo spam failed");
          await sync_thread_spam([spam_thread_token], false);
          reindex_ids([deps.email_id!]);
          emit_mail_item_updated({
            id: deps.email_id!,
            is_spam: false,
            is_trashed: prev_is_trashed,
          });
          void retract_report?.();
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
      close_or_advance(deps.email_id);
    } else {
      show_toast(deps.t("common.failed_to_mark_as_spam"), "error");
    }
  }, [
    deps.email_id,
    deps.email?.sender_email,
    deps.is_spam_loading,
    close_or_advance,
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
        close_or_advance(deps.email_id);
      } else {
        show_toast(deps.t("common.failed_to_permanently_delete"), "error");
      }

      return;
    }

    deps.set_is_trash_loading(true);

    const result = await update_item_metadata(
      deps.email_id,
      {
        encrypted_metadata: deps.mail_item.encrypted_metadata,
        metadata_nonce: deps.mail_item.metadata_nonce,
        metadata_version: deps.mail_item.metadata_version,
      },
      { is_trashed: true },
    );

    deps.set_is_trash_loading(false);

    if (result.success) {
      emit_mail_items_removed({ ids: [deps.email_id] });
      emit_mail_item_updated({ id: deps.email_id, is_trashed: true });
      show_action_toast({
        message: deps.t("common.message_moved_to_trash"),
        action_type: "trash",
        email_ids: [deps.email_id],
        on_undo: async () => {
          const undo_result = await update_item_metadata(
            deps.email_id!,
            {
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            },
            { is_trashed: false },
          );

          if (!undo_result.success) throw new Error("undo trash failed");
          reindex_ids([deps.email_id!]);
          emit_mail_item_updated({ id: deps.email_id!, is_trashed: false });
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        },
      });
      close_or_advance(deps.email_id);
    } else {
      show_toast(deps.t("common.failed_to_delete_emails"), "error");
    }
  }, [
    deps.email_id,
    deps.is_trash_loading,
    close_or_advance,
    deps.mail_item,
    deps.thread_messages,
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

  const handle_reply = useCallback(
    (options?: { reply_all?: boolean }) => {
      if (!deps.email || !deps.on_reply) return;
      const is_reply_all =
        options?.reply_all === true ||
        deps.preferences_default_reply_behavior === "reply_all";
      const is_own_message = deps.mail_item?.item_type === "sent";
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
          received_on_alias: resolve_delivery_reply_address(
            deps.mail_item?.routing_token,
          ),
        },
        is_own_message,
      );

      const data: Parameters<NonNullable<typeof deps.on_reply>>[0] = {
        recipient_name,
        recipient_email,
        recipient_avatar: is_astermail_sender(
          deps.email.sender,
          deps.email.sender_email,
        )
          ? mail_logo_url
          : "",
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
        thread_token: deps.current_thread_token || undefined,
        original_email_id: deps.email.id,
        is_external: !!deps.mail_item?.is_external,
        original_to: to_emails,
        reply_from_address,
        original_rfc_message_id: resolve_reply_references(
          deps.email,
          deps.thread_messages,
        ),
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
      deps.current_thread_token,
      deps.preferences_default_reply_behavior,
      deps.mail_item,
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
      sender_avatar: is_astermail_sender(
        deps.email.sender,
        deps.email.sender_email,
      )
        ? mail_logo_url
        : "",
      email_subject: deps.email.subject,
      email_body: deps.email.body,
      email_timestamp: deps.email.timestamp,
      is_external: !!deps.mail_item?.is_external,
      original_mail_id: deps.email.id,
    });
  }, [deps.email, deps.on_forward, deps.mail_item]);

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
          deps.timestamp_date.current,
          deps.email.timestamp,
        ),
        body: deps.email.html_content || deps.email.body,
        message_id: deps.email.id,
      },
      deps.t,
    );
  }, [deps.email, deps.thread_messages, deps.timestamp_date, deps.t]);

  const handle_unsubscribe = useCallback(
    async (
      unsubscribe_info: {
        unsubscribe_link?: string;
        unsubscribe_mailto?: string;
        has_unsubscribe?: boolean;
        method?: string;
        list_unsubscribe_header?: string;
        list_unsubscribe_post?: string;
      } | null,
    ): Promise<void> => {
      if (!unsubscribe_info) return;

      try {
        const result = await execute_unsubscribe(
          unsubscribe_info as never,
          build_unsubscribe_delivery(deps.mail_item, deps.email),
        );

        const record = () => {
          if (!deps.email) return;
          persist_unsubscribe(
            deps.email.sender_email,
            deps.email.sender || "",
            {
              unsubscribe_link: unsubscribe_info.unsubscribe_link,
              list_unsubscribe_header: unsubscribe_info.list_unsubscribe_header,
            },
          );
        };

        show_unsubscribe_toast({
          outcome: result,
          info: unsubscribe_info as never,
          t: deps.t,
          on_page_opened: record,
        });
        if (result === "api") record();
      } catch {
        show_unsubscribe_toast({
          outcome: "error",
          info: unsubscribe_info as never,
          t: deps.t,
        });
      }
    },
    [deps.t, deps.email, deps.mail_item],
  );

  const build_popup_reply_data = useCallback(
    (msg: DecryptedThreadMessage, is_reply_all: boolean) => {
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

      const data: Parameters<NonNullable<typeof deps.on_reply>>[0] = {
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
        thread_token: deps.current_thread_token || undefined,
        original_email_id: msg.id,
        is_external: msg.is_external,
        original_to: to_emails,
        reply_from_address,
        original_rfc_message_id: resolve_reply_references(
          msg,
          deps.thread_messages,
        ),
      };

      if (is_reply_all) {
        data.reply_all = true;
        data.original_cc = cc_emails;
      }

      return data;
    },
    [deps.current_thread_token, deps.thread_messages],
  );

  const handle_per_message_reply = useCallback(
    (msg: DecryptedThreadMessage) => {
      if (!deps.on_reply || is_system_email(msg)) return;
      const is_reply_all =
        deps.preferences_default_reply_behavior === "reply_all";

      deps.on_reply(build_popup_reply_data(msg, is_reply_all));
    },
    [
      deps.on_reply,
      deps.preferences_default_reply_behavior,
      build_popup_reply_data,
    ],
  );

  const handle_per_message_reply_all = useCallback(
    (msg: DecryptedThreadMessage) => {
      if (!deps.on_reply || is_system_email(msg)) return;
      deps.on_reply(build_popup_reply_data(msg, true));
    },
    [deps.on_reply, build_popup_reply_data],
  );

  const handle_per_message_forward = useCallback(
    (msg: DecryptedThreadMessage) => {
      if (!deps.on_forward) return;
      set_forward_mail_id(msg.id);
      remember_forward_from_message(
        msg,
        msg.id === deps.mail_item?.id
          ? deps.mail_item?.routing_token
          : undefined,
      );
      deps.on_forward({
        sender_name: msg.sender_name,
        sender_email: msg.sender_email,
        sender_avatar: "",
        email_subject: msg.subject,
        email_body: quotable_source(msg),
        email_timestamp: new Date(msg.timestamp).toLocaleString(app_locale(), {
          timeZone: get_display_time_zone(),
        }),
        is_external: msg.is_external,
        original_mail_id: msg.id,
      });
    },
    [deps.on_forward, deps.mail_item],
  );

  const handle_per_message_archive = useCallback(
    async (msg: DecryptedThreadMessage) => {
      const result = await batch_archive({ ids: [msg.id], tier: "hot" });

      if (result.data?.success) {
        const metadata_result = await bulk_update_metadata_by_ids([msg.id], {
          is_archived: true,
        });

        if (!metadata_result.success) {
          window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
        }
        emit_mail_items_removed({ ids: [msg.id] });
        emit_mail_item_updated({ id: msg.id, is_archived: true });
        if (msg.id === deps.email_id) close_or_advance(deps.email_id);
        show_action_toast({
          message: deps.t("common.message_archived"),
          action_type: "archive",
          email_ids: [msg.id],
          conversation_ids: [],
          on_undo: async () => {
            const undo_result = await batch_unarchive({ ids: [msg.id] });

            if (undo_result.error || !undo_result.data?.success) {
              throw new Error("undo unarchive failed");
            }
            await bulk_update_metadata_by_ids([msg.id], {
              is_archived: false,
            });
            reindex_ids([msg.id]);
            emit_mail_item_updated({ id: msg.id, is_archived: false });
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
      } else {
        show_toast(deps.t("common.failed_to_archive_emails"), "error");
      }
    },
    [deps.t, deps.email_id, close_or_advance],
  );

  const handle_per_message_trash = useCallback(
    async (msg: DecryptedThreadMessage) => {
      if (is_thread_message_in_trash(msg, deps.email_id, deps.mail_item)) {
        const deleted = await permanently_delete_message_ids([msg.id]);

        if (deleted) {
          show_toast(deps.t("common.email_permanently_deleted"), "success");
          if (msg.id === deps.email_id) close_or_advance(deps.email_id);
        } else {
          show_toast(deps.t("common.failed_to_permanently_delete"), "error");
        }

        return;
      }

      const result = await update_item_metadata(
        msg.id,
        {
          encrypted_metadata: msg.encrypted_metadata,
          metadata_nonce: msg.metadata_nonce,
        },
        { is_trashed: true },
      );

      if (result.success) {
        emit_mail_items_removed({ ids: [msg.id] });
        emit_mail_item_updated({ id: msg.id, is_trashed: true });
        if (msg.id === deps.email_id) close_or_advance(deps.email_id);
        show_action_toast({
          message: deps.t("common.message_moved_to_trash"),
          action_type: "trash",
          email_ids: [msg.id],
          conversation_ids: [],
          on_undo: async () => {
            const undo_result = await update_item_metadata(
              msg.id,
              {
                encrypted_metadata: result.encrypted?.encrypted_metadata,
                metadata_nonce: result.encrypted?.metadata_nonce,
              },
              { is_trashed: false },
            );

            if (!undo_result.success) throw new Error("undo trash failed");
            reindex_ids([msg.id]);
            emit_mail_item_updated({ id: msg.id, is_trashed: false });
            window.dispatchEvent(
              new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH),
            );
          },
        });
      } else {
        show_toast(deps.t("common.failed_to_delete_emails"), "error");
      }
    },
    [deps.t, deps.email_id, deps.mail_item, close_or_advance],
  );

  const handle_per_message_print = useCallback(
    (msg: DecryptedThreadMessage) => {
      print_email(
        {
          subject: msg.subject,
          sender: msg.display_sender_name || msg.sender_name,
          sender_email: msg.display_sender_email || msg.sender_email,
          to: msg.to_recipients || [],
          cc: msg.cc_recipients,
          timestamp: new Date(msg.timestamp).toLocaleString(app_locale(), {
            timeZone: get_display_time_zone(),
          }),
          body: msg.html_content || msg.body,
          message_id: msg.id,
        },
        deps.t,
      );
    },
    [deps.t],
  );

  const handle_per_message_report_phishing = useCallback(
    async (msg: DecryptedThreadMessage) => {
      const outcome = await report_phishing_with_undo(msg, deps.t);

      if (outcome === "moved" && msg.id === deps.email_id) {
        close_or_advance(deps.email_id);
      }
    },
    [close_or_advance, deps.email_id, deps.t],
  );

  const handle_per_message_spam = useCallback(
    async (msg: DecryptedThreadMessage) => {
      await report_single_message_spam({
        msg,
        t: deps.t,
        thread_messages: deps.thread_messages,
        set_thread_messages: deps.set_thread_messages,
        open_id: deps.email_id,
        on_leave: () => close_or_advance(deps.email_id),
      });
    },
    [
      close_or_advance,
      deps.email_id,
      deps.t,
      deps.thread_messages,
      deps.set_thread_messages,
    ],
  );

  const handle_per_message_not_spam = useCallback(
    async (msg: DecryptedThreadMessage) => {
      const moved = await mark_message_not_spam(msg, deps.t);

      if (moved && msg.id === deps.email_id) close_or_advance(deps.email_id);
    },
    [close_or_advance, deps.email_id, deps.t],
  );

  const handle_toggle_message_read = useCallback(
    (message_id: string) => {
      const msg = deps.thread_messages.find((m) => m.id === message_id);

      if (!msg) return;

      const new_read = !msg.is_read;
      const is_received = msg.item_type === "received";

      const other_unread_in_thread = deps.thread_messages.some(
        (m) => m.id !== message_id && !m.is_read && m.item_type === "received",
      );
      const main_is_unread_received =
        deps.mail_item?.item_type === "received" &&
        !deps.is_read &&
        deps.mail_item?.id !== message_id;
      const should_adjust =
        is_received &&
        !conversation_has_unread_sibling({
          thread_token: deps.mail_item?.thread_token,
          acted_id: message_id,
          sibling_unread: other_unread_in_thread || main_is_unread_received,
        });

      deps.set_thread_messages((prev) =>
        prev.map((m) =>
          m.id === message_id ? { ...m, is_read: new_read } : m,
        ),
      );

      if (should_adjust) {
        adjust_stats_unread(new_read ? -1 : 1);
      }

      if (!new_read && message_id === deps.email_id) {
        deps.on_close();
      }

      const read_ticket = begin_read_change([message_id]);

      update_item_metadata(
        message_id,
        {
          encrypted_metadata: msg.encrypted_metadata,
          metadata_nonce: msg.metadata_nonce,
        },
        { is_read: new_read },
      ).then((result) => {
        if (!is_read_ticket_current(message_id, read_ticket)) return;
        if (!result.success) {
          deps.set_thread_messages((prev) =>
            prev.map((m) =>
              m.id === message_id ? { ...m, is_read: !new_read } : m,
            ),
          );
          if (should_adjust) {
            adjust_stats_unread(new_read ? 1 : -1);
          }
          show_toast(deps.t("common.failed_to_update"), "error");
        } else {
          if (result.encrypted) {
            deps.set_thread_messages((prev) =>
              prev.map((m) =>
                m.id === message_id
                  ? {
                      ...m,
                      encrypted_metadata: result.encrypted!.encrypted_metadata,
                      metadata_nonce: result.encrypted!.metadata_nonce,
                    }
                  : m,
              ),
            );
          }
          emit_mail_item_updated({
            id: message_id,
            is_read: new_read,
            encrypted_metadata: result.encrypted?.encrypted_metadata,
            metadata_nonce: result.encrypted?.metadata_nonce,
          });
          show_read_state_toast({
            t: deps.t,
            is_read: new_read,
            email_ids: [message_id],
          });
        }
      });
    },
    [deps.thread_messages, deps.on_close, deps.mail_item, deps.is_read, deps.t],
  );

  return {
    handle_read_toggle,
    handle_archive,
    handle_unarchive,
    handle_spam,
    handle_not_spam,
    handle_trash,
    handle_pin_toggle,
    handle_reply,
    handle_forward,
    handle_print,
    handle_unsubscribe,
    handle_per_message_reply,
    handle_per_message_reply_all,
    handle_per_message_forward,
    handle_per_message_archive,
    handle_per_message_trash,
    handle_per_message_print,
    handle_per_message_report_phishing,
    handle_per_message_spam,
    handle_per_message_not_spam,
    handle_toggle_message_read,
  };
}
