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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { PreloadedEmail } from "@/components/email/hooks/preload_cache";
import type { ExternalContentReport } from "@/lib/html_sanitizer";
import type { UndoSendEvent } from "@/hooks/use_undo_send";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";

import { expected_conversation_size } from "@/lib/alias_sender_match";
import { use_guarded_trash_actions } from "@/components/email/use_permanent_delete_confirm";
import { use_popup_drag_resize } from "@/components/email/hooks/popup_viewer_drag";
import { REPLY_ARRIVAL_POLL_DELAYS_MS } from "@/components/email/use_email_viewer";
import { get_mail_item, type MailItem } from "@/services/api/mail";
import { request_cache } from "@/services/api/request_cache";
import { is_missing_mail_item } from "@/lib/stale_open_email";
import { ignore_error } from "@/lib/ignore_error";
import {
  get_draft_by_thread,
  type DraftWithContent,
} from "@/services/api/multi_drafts";
import {
  update_item_metadata,
  decrypt_mail_metadata,
} from "@/services/crypto/mail_metadata";
import {
  MAIL_EVENTS,
  emit_mail_item_updated,
  type MailItemUpdatedEventDetail,
  type ThreadReplySentEventDetail,
  type ThreadReplyOptimisticEventDetail,
  type ThreadReplyCancelledEventDetail,
} from "@/hooks/mail_events";
import { get_external_content_mode } from "@/components/email/viewer_shared";
import { use_auth } from "@/contexts/auth_context";
import { is_inline_sentinel } from "@/services/account_data_conversion";
import { note_password_sealed_failure } from "@/services/locked_sent_mail_store";
import {
  note_locked_message,
  note_message_opened,
} from "@/services/locked_attachment_store";
import { use_preferences } from "@/contexts/preferences_context";
import { use_remote_content_grants } from "@/hooks/use_remote_content_grants";
import { use_i18n } from "@/lib/i18n/context";
import { adjust_stats_unread } from "@/hooks/use_mail_stats";
import { get_read_intent } from "@/services/read_intent";
import {
  current_opened_mail_scope,
  revert_user_opened_mail,
} from "@/services/user_opened_mail";
import { read_clears_conversation } from "@/hooks/unread_read_delta";
import { use_conversation_catch_up_read } from "@/hooks/use_conversation_catch_up_read";
import { mark_conversation_read } from "@/hooks/mark_conversation_read";
import { use_date_format } from "@/hooks/use_date_format";
import { detect_unsubscribe_info } from "@/utils/unsubscribe_detector";
import { use_email_extraction } from "@/components/email/hooks/use_email_extraction";
import { get_email_username } from "@/lib/utils";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import { extract_reply_to } from "@/utils/reply_to";
import {
  process_envelope_body,
  build_preview_text,
  build_single_thread_message,
} from "@/components/email/shared/build_email_from_envelope";
import {
  format_snooze_remaining,
  format_snooze_target,
} from "@/utils/date_format";
import { has_new_server_message } from "@/services/thread_older_pages";
import {
  fetch_and_decrypt_thread_messages,
  fetch_and_decrypt_virtual_group,
} from "@/services/thread_service";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import {
  capture_decrypt_readiness,
  on_pending_decrypt_retry,
  settle_decrypt_failure,
  settle_decrypt_success,
} from "@/services/crypto/decrypt_readiness";
import { is_pending_decrypt_body } from "@/utils/undecryptable_body";
import { use_message_open_priority } from "@/components/email/hooks/use_message_open_priority";
import { arm_load_deadline } from "@/services/load_deadline";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";
import {
  keep_readable_bodies,
  keep_unchanged_messages,
  merge_loaded_thread,
} from "@/components/email/thread_message_merge";
import {
  create_thread_partial_relay,
  pending_besides_opened,
  show_partial_thread,
} from "@/components/email/thread_partial_relay";
import { has_passphrase_in_memory } from "@/services/crypto/memory_key_store";
import {
  await_preloaded_email,
  delete_preloaded_email,
} from "@/components/email/hooks/preload_cache";
import {
  await_opened_preload,
  pending_after_opened,
} from "@/components/email/hooks/preload_opened";
import { get_recipient_hint } from "@/stores/recipient_hint_store";
import {
  type DecryptedEmail,
  type EmailPopupViewerProps,
} from "@/components/email/hooks/popup_viewer_types";
import { use_popup_viewer_actions } from "@/components/email/hooks/popup_viewer_actions";
import { register_popup_email } from "@/components/email/hooks/popup_email_registry";
import { viewer_still_showing } from "@/components/email/thread_reply_target";
import { use_thread_draft_removal } from "@/components/email/hooks/use_thread_draft_removal";
import {
  saved_reply_draft,
  type SavedReplyDraft,
} from "@/components/email/viewer_shared/saved_reply_draft";
import { use_pending_reply_messages } from "@/hooks/pending_reply_messages";
import {
  is_offline_load_failure,
  offline_cached_copy,
} from "@/components/email/hooks/offline_reopen";
import { use_reactions_seen } from "@/hooks/use_reactions_seen";
import { use_thread_decrypt_hold } from "@/hooks/use_thread_decrypt_hold";
import { UNDO_SEND_PREVIEW_ID } from "@/components/email/email_viewer_types";
import { with_message_read } from "@/components/email/hooks/detail_read_state";
import {
  claim_auto_read,
  is_read_ticket_current,
  peek_read_ticket,
} from "@/services/read_intent";
import { use_close_when_folder_locked } from "@/hooks/use_folder_unlock_state";

export type {
  EmailRecipient,
  DecryptedEmail,
  LocalEmailData,
  EmailPopupViewerProps,
  PopupSize,
} from "@/components/email/hooks/popup_viewer_types";

export {
  POPUP_MARGIN,
  FULLSCREEN_MARGIN,
} from "@/components/email/hooks/popup_viewer_types";

export function use_popup_viewer({
  email_id,
  local_email: incoming_local_email,
  on_close,
  on_advance,
  on_reply,
  on_forward,
  snoozed_until,
  grouped_email_ids,
}: Pick<
  EmailPopupViewerProps,
  | "email_id"
  | "local_email"
  | "on_close"
  | "on_advance"
  | "on_reply"
  | "on_forward"
  | "snoozed_until"
  | "grouped_email_ids"
>) {
  const on_close_ref = useRef(on_close);

  on_close_ref.current = on_close;

  const local_email =
    email_id === UNDO_SEND_PREVIEW_ID ? incoming_local_email : undefined;
  const { user } = use_auth();
  const account_id_ref = useRef<string | null>(null);

  account_id_ref.current = user?.id ?? null;
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const { format_email_detail } = use_date_format();
  const [loaded_email, set_email] = useState<DecryptedEmail | null>(null);
  const email = loaded_email?.id === email_id ? loaded_email : null;
  const shown_email_ref = useRef<DecryptedEmail | null>(null);

  useEffect(() => {
    shown_email_ref.current = email;
  }, [email]);
  const [loaded_item, set_mail_item] = useState<MailItem | null>(null);
  const mail_item = loaded_item?.id === email_id ? loaded_item : null;

  use_close_when_folder_locked(mail_item, () => on_close_ref.current());
  const [error, set_error] = useState<string | null>(null);
  const [offline_id, set_offline_id] = useState<string | null>(null);
  const [unavailable_id, set_unavailable_id] = useState<string | null>(null);
  const [decrypt_failure, set_decrypt_failure] = useState<{
    id: string;
    created_at: string | null;
  } | null>(null);
  const [is_read, set_is_read] = useState(true);
  const [is_pinned, set_is_pinned] = useState(false);
  const [is_archive_loading, set_is_archive_loading] = useState(false);
  const [is_spam_loading, set_is_spam_loading] = useState(false);
  const [is_trash_loading, set_is_trash_loading] = useState(false);
  const [is_pin_loading, set_is_pin_loading] = useState(false);
  const drag = use_popup_drag_resize(preferences.open_popup_maximized === true);
  const [loaded_messages, set_thread_messages] = useState<
    DecryptedThreadMessage[]
  >([]);
  const thread_messages = useMemo(
    () => (loaded_email && !email ? [] : loaded_messages),
    [loaded_email, email, loaded_messages],
  );
  const [current_thread_token, set_current_thread_token] = useState<
    string | null
  >(null);
  const [pending_thread_count, set_pending_thread_count] = useState(0);

  use_message_open_priority(
    email_id,
    (!email && !error) || pending_thread_count > 0,
  );
  const [thread_draft, set_thread_draft] = useState<DraftWithContent | null>(
    null,
  );

  use_thread_draft_removal(current_thread_token, set_thread_draft);
  use_pending_reply_messages({
    thread_token: current_thread_token,
    email_id,
    enabled: preferences.conversation_grouping !== false,
    thread_messages,
    set_thread_messages,
  });
  use_reactions_seen({
    email_id: email?.id === email_id ? email_id : undefined,
    thread_token: current_thread_token,
    thread_messages,
  });
  use_thread_decrypt_hold(current_thread_token);
  const [external_content_state, set_external_content_state] = useState<{
    mode: "blocked" | "loaded" | "dismissed";
    report: ExternalContentReport | null;
  }>(() => {
    const cached = email_id ? get_external_content_mode(email_id) : undefined;

    return { mode: cached || "blocked", report: null };
  });
  const timestamp_date = useRef<Date | null>(null);
  const fetch_seq_ref = useRef(0);
  const mark_as_read_timeout = useRef<number | null>(null);
  const open_email_id_ref = useRef<string | null>(email_id);
  const open_thread_token_ref = useRef<string | null>(null);
  const requested_email_id_ref = useRef<string | null>(null);
  const grouped_email_ids_ref = useRef(grouped_email_ids);
  const grouped_email_ids_key = grouped_email_ids?.join(",");

  useEffect(() => {
    open_email_id_ref.current = email_id;
    if (!email_id) requested_email_id_ref.current = null;
  }, [email_id]);

  useEffect(() => {
    grouped_email_ids_ref.current = grouped_email_ids;
  }, [grouped_email_ids]);

  use_conversation_catch_up_read({
    email_id,
    is_read,
    is_loading: !email,
    item_id: mail_item?.id,
    thread_token: mail_item?.thread_token,
    thread_message_count: mail_item?.thread_message_count,
    thread_messages,
    grouped_count_ref: grouped_email_ids_ref,
    mark_as_read_delay: preferences.mark_as_read_delay,
    conversation_grouping: preferences.conversation_grouping,
  });

  useEffect(() => {
    open_thread_token_ref.current = current_thread_token ?? null;
  }, [current_thread_token]);

  const still_showing = useCallback(
    (thread_token: string, original_email_id?: string | null): boolean =>
      viewer_still_showing(
        {
          email_id: open_email_id_ref.current,
          thread_token: open_thread_token_ref.current,
        },
        { thread_token, original_email_id },
      ),
    [],
  );

  useEffect(() => {
    return () => {
      if (mark_as_read_timeout.current !== null) {
        window.clearTimeout(mark_as_read_timeout.current);
        mark_as_read_timeout.current = null;
      }
    };
  }, [email_id]);

  const unsubscribe_info = useMemo(() => {
    if (!email) return null;
    if (email.unsubscribe_info) return email.unsubscribe_info;

    return detect_unsubscribe_info(email.body, email.body);
  }, [email]);

  const extraction_result = use_email_extraction(
    email
      ? {
          email_id: email.id,
          subject: email.subject,
          body_text: email.body,
          body_html: undefined,
          from_email: email.sender_email,
          from_name: email.sender,
        }
      : null,
  );

  const handle_external_content_detected = useCallback(
    (report: ExternalContentReport) => {
      if (report.blocked_count > 0) {
        set_external_content_state((prev) => {
          if (prev.mode === "loaded") return prev;
          const merged_report: ExternalContentReport = prev.report
            ? {
                has_remote_images:
                  prev.report.has_remote_images || report.has_remote_images,
                has_remote_fonts:
                  prev.report.has_remote_fonts || report.has_remote_fonts,
                has_remote_css:
                  prev.report.has_remote_css || report.has_remote_css,
                has_tracking_pixels:
                  prev.report.has_tracking_pixels || report.has_tracking_pixels,
                blocked_count: prev.report.blocked_count + report.blocked_count,
                blocked_items: [
                  ...(prev.report.blocked_items || []),
                  ...(report.blocked_items || []),
                ],
                cleaned_links: [
                  ...(prev.report.cleaned_links || []),
                  ...(report.cleaned_links || []),
                ],
              }
            : report;

          return { mode: "blocked", report: merged_report };
        });
      }
    },
    [],
  );

  const { remote_content_grants, grant_remote_content } =
    use_remote_content_grants(email_id);

  const handle_dismiss_external_content = useCallback(() => {
    set_external_content_state((prev) => ({ ...prev, mode: "dismissed" }));
  }, []);

  const external_content_mode: "always" | undefined =
    external_content_state.mode === "loaded" ? "always" : undefined;

  useEffect(() => {
    const cached = email_id ? get_external_content_mode(email_id) : undefined;

    set_external_content_state({ mode: cached || "blocked", report: null });
  }, [email_id]);

  const actions = use_popup_viewer_actions({
    email_id,
    email,
    timestamp_date,
    mail_item,
    is_read,
    is_pinned,
    is_archive_loading,
    is_spam_loading,
    is_trash_loading,
    is_pin_loading,
    thread_messages,
    current_thread_token,
    set_is_read,
    set_is_pinned,
    set_is_archive_loading,
    set_is_spam_loading,
    set_is_trash_loading,
    set_is_pin_loading,
    set_mail_item,
    set_thread_messages,
    on_close,
    on_advance,
    on_reply,
    on_forward,
    t,
    preferences_default_reply_behavior: preferences.default_reply_behavior,
    preferences_conversation_grouping: preferences.conversation_grouping,
  });

  const guarded_trash = use_guarded_trash_actions({
    email_id,
    mail_item,
    handle_trash: actions.handle_trash,
    handle_per_message_trash: actions.handle_per_message_trash,
  });

  const shown_email_id_ref = useRef<string | null>(null);

  shown_email_id_ref.current = email?.id ?? null;

  const load_popup_email = useCallback(async () => {
    if (!email_id) {
      return;
    }

    const fetch_seq = ++fetch_seq_ref.current;
    const is_same_email = requested_email_id_ref.current === email_id;

    requested_email_id_ref.current = email_id;

    let keeps_shown = is_same_email && shown_email_id_ref.current === email_id;

    const schedule_mark_as_read = (
      mail_data: MailItem,
      already_read: boolean,
    ) => {
      if (already_read || preferences.mark_as_read_delay === "never") return;

      const current_email_id = email_id;
      const is_received = mail_data.item_type === "received";
      const armed_read_ticket = peek_read_ticket(current_email_id);
      const mark_read = async () => {
        const read_ticket = claim_auto_read(
          current_email_id,
          armed_read_ticket,
        );

        if (read_ticket === null) return;
        const conversation_options = {
          thread_token: mail_data.thread_token,
          thread_message_count: mail_data.thread_message_count,
          grouped_count: grouped_email_ids_ref.current?.length,
          conversation_grouping: preferences.conversation_grouping,
          acted_id: mail_data.id,
        };
        const owned = get_read_intent(current_email_id) !== true;
        const scope = current_opened_mail_scope();
        const clears_conversation =
          owned && read_clears_conversation(conversation_options);

        if (is_received && clears_conversation) {
          adjust_stats_unread(-1);
        }
        set_is_read(true);
        if (owned) {
          emit_mail_item_updated({ id: current_email_id, is_read: true });
        }
        const result = await update_item_metadata(
          current_email_id,
          {
            encrypted_metadata: mail_data.encrypted_metadata,
            metadata_nonce: mail_data.metadata_nonce,
            metadata_version: mail_data.metadata_version,
          },
          { is_read: true },
        );

        if (scope !== current_opened_mail_scope()) return;
        if (!is_read_ticket_current(current_email_id, read_ticket)) return;
        const still_open = open_email_id_ref.current === current_email_id;

        if (result.success) {
          if (still_open) set_is_read(true);
          set_thread_messages((prev) =>
            with_message_read(prev, current_email_id, true),
          );
          if (result.encrypted && still_open) {
            set_mail_item((prev) =>
              prev
                ? {
                    ...prev,
                    encrypted_metadata: result.encrypted!.encrypted_metadata,
                    metadata_nonce: result.encrypted!.metadata_nonce,
                    metadata: prev.metadata
                      ? { ...prev.metadata, is_read: true }
                      : undefined,
                  }
                : prev,
            );
          }
          if (owned) {
            emit_mail_item_updated({
              id: current_email_id,
              is_read: true,
              encrypted_metadata: result.encrypted?.encrypted_metadata,
              metadata_nonce: result.encrypted?.metadata_nonce,
            });
            if (is_received) {
              mark_conversation_read(conversation_options);
            }
          }
        } else {
          if (still_open) set_is_read(false);
          if (owned) {
            emit_mail_item_updated({ id: current_email_id, is_read: false });
          }
          if (is_received && clears_conversation) {
            adjust_stats_unread(1);
          }
        }
      };

      if (preferences.mark_as_read_delay === "immediate") {
        void mark_read();
      } else {
        const delay_ms =
          preferences.mark_as_read_delay === "1_second" ? 1000 : 3000;

        if (mark_as_read_timeout.current !== null) {
          window.clearTimeout(mark_as_read_timeout.current);
        }
        mark_as_read_timeout.current = window.setTimeout(mark_read, delay_ms);
      }
    };

    set_error(null);
    set_unavailable_id(null);

    if (!is_same_email) {
      set_email(null);
      set_mail_item(null);
      set_thread_messages([]);
      set_pending_thread_count(0);
      set_current_thread_token(null);
      set_thread_draft(null);
    }

    const groups_conversations = preferences.conversation_grouping !== false;
    const preload_request = await_preloaded_email(
      email_id,
      groups_conversations,
      { fresh_only: true, user_email: user?.email },
    );
    const opened = is_same_email
      ? null
      : await Promise.race([
          await_opened_preload(email_id, groups_conversations, user?.email),
          preload_request.then(() => null),
        ]);

    if (fetch_seq !== fetch_seq_ref.current) return;

    const show_preloaded = (
      preloaded: PreloadedEmail,
      is_offline_copy: boolean,
    ) => {
      const pe = preloaded.email;

      timestamp_date.current = new Date(preloaded.mail_item.created_at);

      const decrypted: DecryptedEmail = {
        id: pe.id,
        sender: pe.sender,
        sender_email: pe.sender_email,
        display_sender_name: pe.display_sender_name,
        display_sender_email: pe.display_sender_email,
        forwarding_service: pe.forwarding_service,
        is_external: pe.is_external,
        system_origin: pe.system_origin,
        sender_identity: pe.sender_identity,
        e2e_verified: !!pe.e2e_verified,
        e2e_sender_bound: !!pe.e2e_sender_bound,
        e2e_details_sealed: !!pe.e2e_details_sealed,
        sent_encryption_scope: pe.sent_encryption_scope,
        sender_verification: pe.sender_verification,
        send_status: pe.send_status,
        send_error: pe.send_error,
        subject: pe.subject,
        preview: pe.preview,
        timestamp: format_email_detail(timestamp_date.current),
        is_read: pe.is_read,
        is_starred: pe.is_starred,
        body: pe.html_content || pe.body,
        html_content: pe.html_content,
        unsubscribe_info: pe.unsubscribe_info,
        raw_headers: pe.raw_headers,
        reply_to: pe.reply_to
          ? { name: pe.reply_to.name ?? "", email: pe.reply_to.email }
          : undefined,
        to: pe.to?.length
          ? pe.to.map((r) => ({ name: r.name || "", email: r.email }))
          : get_recipient_hint(email_id).map((e) => ({ name: "", email: e })),
        cc:
          pe.cc?.map((r) => ({ name: r.name || "", email: r.email || "" })) ||
          [],
        bcc:
          pe.bcc?.map((r) => ({ name: r.name || "", email: r.email || "" })) ||
          [],
        expires_at: preloaded.mail_item.expires_at,
      };

      set_email(decrypted);
      set_mail_item(preloaded.mail_item);
      set_is_read(get_read_intent(preloaded.mail_item.id) ?? pe.is_read);
      set_is_pinned(preloaded.mail_item.metadata?.is_pinned ?? false);
      set_thread_messages((prev) =>
        keep_readable_bodies(prev, preloaded.thread_messages),
      );
      set_pending_thread_count(0);
      set_current_thread_token(preloaded.mail_item.thread_token || null);
      set_offline_id(is_offline_copy ? email_id : null);
      if (!is_offline_copy)
        schedule_mark_as_read(preloaded.mail_item, pe.is_read);
    };

    const load_preloaded_draft = async (preloaded: PreloadedEmail) => {
      if (preloaded.mail_item.thread_token) {
        const { get_vault_from_memory, wait_for_keys_ready, are_keys_ready } =
          await import("@/services/crypto/memory_key_store");

        if (fetch_seq !== fetch_seq_ref.current) return;

        if (!are_keys_ready()) {
          await wait_for_keys_ready();
        }

        if (fetch_seq !== fetch_seq_ref.current) return;

        const current_vault = get_vault_from_memory();

        if (current_vault) {
          const draft_result = await get_draft_by_thread(
            preloaded.mail_item.thread_token,
            current_vault,
          );

          if (draft_result.data && fetch_seq === fetch_seq_ref.current) {
            set_thread_draft(draft_result.data);
          }
        }
      }
    };

    if (opened) {
      show_preloaded(opened, false);
      set_pending_thread_count(pending_after_opened(opened));
      keeps_shown = true;
    }

    const preloaded = await preload_request;

    if (fetch_seq !== fetch_seq_ref.current) return;

    if (preloaded) {
      if (opened) {
        set_thread_messages((prev) =>
          keep_unchanged_messages(
            prev,
            keep_readable_bodies(prev, preloaded.thread_messages),
          ),
        );
        set_pending_thread_count(0);
      } else {
        show_preloaded(preloaded, false);
      }
      await load_preloaded_draft(preloaded);

      return;
    }

    if (opened) set_pending_thread_count(0);

    const response = await get_mail_item(email_id);

    if (fetch_seq !== fetch_seq_ref.current) return;

    if (response.error && is_offline_load_failure(response)) {
      const offline_copy = offline_cached_copy(
        email_id,
        preferences.conversation_grouping !== false,
        user?.email,
      );

      set_offline_id(email_id);
      if (offline_copy) {
        show_preloaded(offline_copy, true);
        await load_preloaded_draft(offline_copy);

        return;
      }
    }

    if (response.error) {
      if (keeps_shown && !is_missing_mail_item(response)) return;

      requested_email_id_ref.current = null;
      if (!is_same_email) revert_user_opened_mail(email_id);
      if (is_missing_mail_item(response)) {
        on_close_ref.current();

        return;
      }

      set_error(response.error);

      return;
    }

    if (response.data?.payload_unavailable === true) {
      if (!keeps_shown) {
        requested_email_id_ref.current = null;
        set_unavailable_id(email_id);
        set_error(t("common.message_temporarily_unavailable"));
      }

      return;
    }

    if (response.data) {
      const item = response.data;

      set_offline_id(null);
      const should_load_thread =
        preferences.conversation_grouping !== false && !!item.thread_token;
      const thread_partial = create_thread_partial_relay();
      const request_thread = () =>
        fetch_and_decrypt_thread_messages(item.thread_token!, user?.email, {
          is_trashed: !!item.is_trashed,
          is_spam: !!item.is_spam,
          on_partial: thread_partial.report,
        }).catch((caught) => {
          ignore_error(
            "components/email/hooks/use_popup_viewer:thread_messages",
            caught,
          );

          return null;
        });
      const early_thread_request =
        should_load_thread && has_passphrase_in_memory()
          ? request_thread()
          : null;

      const readiness_before = capture_decrypt_readiness();
      const envelope_request = decrypt_mail_envelope(
        response.data.encrypted_envelope,
        response.data.envelope_nonce,
        response.data.id,
      );

      envelope_request.catch(() => {});

      let decrypted_metadata = response.data.metadata ?? null;

      if (
        !decrypted_metadata &&
        response.data.encrypted_metadata &&
        response.data.metadata_nonce
      ) {
        decrypted_metadata = await decrypt_mail_metadata(
          response.data.encrypted_metadata,
          response.data.metadata_nonce,
          response.data.metadata_version,
        );
        if (fetch_seq !== fetch_seq_ref.current) return;
      }

      const item_with_metadata = {
        ...response.data,
        metadata: decrypted_metadata ?? undefined,
      };

      const is_read_on_server =
        response.data.is_read ?? decrypted_metadata?.is_read ?? false;

      set_mail_item(item_with_metadata);
      set_is_read(get_read_intent(response.data.id) ?? is_read_on_server);
      set_is_pinned(decrypted_metadata?.is_pinned ?? false);

      const envelope = await envelope_request;

      if (fetch_seq !== fetch_seq_ref.current) return;

      if (
        !envelope &&
        settle_decrypt_failure(response.data.id, readiness_before) === "pending"
      ) {
        return;
      }

      if (!envelope && is_inline_sentinel(response.data.envelope_nonce)) {
        note_password_sealed_failure(account_id_ref.current);
      } else if (!envelope) {
        note_locked_message(account_id_ref.current, response.data.id);
      } else {
        note_message_opened(account_id_ref.current, response.data.id);
      }

      if (!envelope && !is_same_email) {
        requested_email_id_ref.current = null;
        set_error(t("common.failed_to_decrypt_email"));
        set_decrypt_failure({
          id: email_id,
          created_at: response.data.created_at ?? null,
        });

        return;
      }

      if (envelope) {
        timestamp_date.current = new Date(
          envelope.sent_at || response.data.created_at,
        );

        const {
          body_text,
          safe_html,
          unsubscribe_info: unsubscribe,
          e2e_verified,
          e2e_sender_bound,
          e2e_details_sealed,
          sent_encryption_scope,
          decrypted_content_tag,
          sender_identity,
          body_was_encrypted,
        } = await process_envelope_body(
          envelope,
          user?.email,
          response.data.id,
          response.data.dkim_result,
          response.data.created_at,
          response.data,
          envelope_source_id(response.data),
        );

        if (fetch_seq !== fetch_seq_ref.current) return;
        if (is_pending_decrypt_body(body_text)) return;
        settle_decrypt_success(response.data.id);

        const decrypted: DecryptedEmail = {
          id: response.data.id,
          sender: envelope.from.name || get_email_username(envelope.from.email),
          sender_email: envelope.from.email,
          ...(resolve_forwarding_display(
            envelope.from,
            envelope.raw_headers,
            response.data,
          ) ?? {}),
          subject: envelope.subject || t("mail.no_subject"),
          preview: build_preview_text(body_text, safe_html),
          timestamp: format_email_detail(timestamp_date.current),
          is_read: is_read_on_server,
          is_starred: decrypted_metadata?.is_starred ?? false,
          body: safe_html || body_text,
          html_content: safe_html,
          unsubscribe_info: unsubscribe,
          to: envelope.to?.length
            ? envelope.to
            : get_recipient_hint(email_id).map((e) => ({ name: "", email: e })),
          cc: envelope.cc || [],
          bcc: envelope.bcc || [],
          expires_at: response.data.expires_at,
          raw_headers: envelope.raw_headers,
          reply_to: (() => {
            const parsed = extract_reply_to(envelope.raw_headers);

            return parsed
              ? { name: parsed.name ?? "", email: parsed.email }
              : undefined;
          })(),
          sender_verification: envelope.sender_verification,
          is_external: response.data.is_external,
          system_origin: response.data.system_origin,
          sender_identity,
          e2e_verified,
          e2e_sender_bound,
          e2e_details_sealed,
          sent_encryption_scope,
          send_status: response.data.send_status,
          send_error: response.data.send_error,
        };

        set_email(decrypted);

        set_current_thread_token(response.data.thread_token || null);

        const single_message = build_single_thread_message(
          response.data,
          envelope,
          body_text,
          safe_html,
          decrypted_metadata,
          e2e_verified,
          sent_encryption_scope,
          e2e_sender_bound,
          e2e_details_sealed,
          decrypted_content_tag,
          sender_identity,
          body_was_encrypted,
        );

        if (should_load_thread) {
          if (!is_same_email) {
            set_thread_messages([single_message]);
            set_pending_thread_count(
              Math.max(0, (item.thread_message_count ?? 1) - 1),
            );
            thread_partial.attach((progress) => {
              if (fetch_seq !== fetch_seq_ref.current) return;
              set_thread_messages((prev) =>
                keep_unchanged_messages(
                  prev,
                  show_partial_thread(prev, progress, single_message),
                ),
              );
              set_pending_thread_count(
                pending_besides_opened(progress, single_message.id),
              );
            });
          }
          schedule_mark_as_read(response.data, is_read_on_server);

          const thread_result = await (early_thread_request ??
            request_thread());

          thread_partial.detach();

          if (fetch_seq !== fetch_seq_ref.current) return;

          if (thread_result) {
            set_thread_messages((prev) =>
              keep_unchanged_messages(
                prev,
                merge_loaded_thread(
                  prev,
                  thread_result.messages,
                  single_message,
                ),
              ),
            );
          }
          set_pending_thread_count(0);
        } else if (
          preferences.conversation_grouping !== false &&
          grouped_email_ids_ref.current &&
          grouped_email_ids_ref.current.length > 1 &&
          grouped_email_ids_ref.current.includes(email_id)
        ) {
          const group_messages = await fetch_and_decrypt_virtual_group(
            grouped_email_ids_ref.current,
            user?.email,
          );

          if (fetch_seq !== fetch_seq_ref.current) return;

          if (group_messages.length > 0) {
            set_thread_messages((prev) =>
              keep_unchanged_messages(
                prev,
                keep_readable_bodies(prev, group_messages),
              ),
            );
          } else {
            set_thread_messages((prev) =>
              prev.length > 0 ? prev : [single_message],
            );
          }
          schedule_mark_as_read(response.data, is_read_on_server);
        } else {
          set_thread_messages((prev) =>
            keep_readable_bodies(prev, [single_message]),
          );
          schedule_mark_as_read(response.data, is_read_on_server);
        }

        if (response.data.thread_token) {
          const { get_vault_from_memory, wait_for_keys_ready, are_keys_ready } =
            await import("@/services/crypto/memory_key_store");

          if (fetch_seq !== fetch_seq_ref.current) return;

          if (!are_keys_ready()) {
            await wait_for_keys_ready();
          }

          if (fetch_seq !== fetch_seq_ref.current) return;

          const current_vault = get_vault_from_memory();

          if (current_vault) {
            const draft_result = await get_draft_by_thread(
              response.data.thread_token,
              current_vault,
            );

            if (fetch_seq !== fetch_seq_ref.current) return;

            if (draft_result.data) {
              set_thread_draft(draft_result.data);
            }
          }
        }
      }
    }
  }, [
    email_id,
    format_email_detail,
    preferences.mark_as_read_delay,
    preferences.conversation_grouping,
    grouped_email_ids_key,
    user?.email,
    t,
  ]);

  const fetch_email = useCallback(async () => {
    const was_same_email = requested_email_id_ref.current === email_id;
    const pending = load_popup_email();
    const my_seq = fetch_seq_ref.current;
    const disarm_load_deadline = was_same_email
      ? () => {}
      : arm_load_deadline(() => {
          if (fetch_seq_ref.current !== my_seq) return;
          if (shown_email_ref.current) return;
          requested_email_id_ref.current = null;
          set_error(t("common.failed_to_load_email"));
        });

    try {
      await pending;
    } catch (caught) {
      ignore_error(
        "components/email/hooks/use_popup_viewer:fetch_email",
        caught,
      );

      if (fetch_seq_ref.current !== my_seq) return;

      if (!was_same_email) {
        requested_email_id_ref.current = null;
        set_error(
          is_crypto_module_load_error(caught)
            ? t("errors.crypto_module_unavailable")
            : t("common.failed_to_load_email"),
        );
      }
    } finally {
      disarm_load_deadline();
    }

    if (fetch_seq_ref.current === my_seq) set_pending_thread_count(0);
  }, [email_id, load_popup_email, t]);

  const retry_load = useCallback(() => {
    if (!email_id) return;
    request_cache.invalidate(`/mail/v1/messages/${email_id}`);
    requested_email_id_ref.current = null;
    void fetch_email();
  }, [email_id, fetch_email]);

  useEffect(() => {
    if (local_email) {
      requested_email_id_ref.current = null;
      const s_email = local_email.sender_email || user?.email || "me";
      const s_name = local_email.sender_name || s_email || t("common.me");
      const now_str = format_email_detail(new Date());

      const decrypted: DecryptedEmail = {
        id: UNDO_SEND_PREVIEW_ID,
        sender: s_name,
        sender_email: s_email,
        subject: local_email.subject || t("mail.no_subject"),
        preview: "",
        timestamp: now_str,
        is_read: true,
        is_starred: false,
        body: local_email.body,
        html_content: local_email.body,
        to: local_email.to.map((e) => ({ name: "", email: e })),
        cc: (local_email.cc || []).map((e) => ({ name: "", email: e })),
        bcc: (local_email.bcc || []).map((e) => ({ name: "", email: e })),
      };

      set_email(decrypted);
      set_error(null);

      const msg: DecryptedThreadMessage = {
        id: UNDO_SEND_PREVIEW_ID,
        item_type: "sent",
        sender_name: s_name,
        sender_email: s_email,
        subject: local_email.subject || t("mail.no_subject"),
        body: local_email.body,
        html_content: local_email.body,
        timestamp: new Date().toISOString(),
        is_read: true,
        is_starred: false,
        is_deleted: false,
        is_external: false,
        is_sending: true,
        to_recipients: local_email.to.map((e) => ({ name: "", email: e })),
        cc_recipients: (local_email.cc || []).map((e) => ({
          name: "",
          email: e,
        })),
        bcc_recipients: (local_email.bcc || []).map((e) => ({
          name: "",
          email: e,
        })),
      };

      set_thread_messages([msg]);
      timestamp_date.current = new Date();

      return;
    }
  }, [local_email, user, format_email_detail, t]);

  useEffect(() => {
    if (local_email) return;
    if (!email_id || requested_email_id_ref.current === email_id) return;

    fetch_email();
  }, [email_id, fetch_email, local_email]);

  useEffect(() => {
    if (!email_id) return;

    const handle_mail_item_updated = (event: Event) => {
      const detail = (event as CustomEvent<MailItemUpdatedEventDetail>).detail;

      if (!detail) return;

      if (detail.is_read !== undefined) {
        const next_read = detail.is_read;

        set_thread_messages((prev) =>
          with_message_read(prev, detail.id, next_read),
        );
      }

      if (detail.id !== email_id) return;

      if (detail.is_read !== undefined) {
        set_is_read(detail.is_read);
      }
      if (detail.is_pinned !== undefined) {
        set_is_pinned(detail.is_pinned);
      }
    };

    window.addEventListener(
      MAIL_EVENTS.MAIL_ITEM_UPDATED,
      handle_mail_item_updated,
    );

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.MAIL_ITEM_UPDATED,
        handle_mail_item_updated,
      );
    };
  }, [email_id]);

  useEffect(() => {
    let refetch_timeout: number | null = null;

    const handle_email_sent = () => {
      refetch_timeout = window.setTimeout(() => {
        fetch_email();
      }, 500);
    };

    window.addEventListener("astermail:email-sent", handle_email_sent);

    return () => {
      window.removeEventListener("astermail:email-sent", handle_email_sent);
      if (refetch_timeout !== null) {
        window.clearTimeout(refetch_timeout);
      }
    };
  }, [fetch_email]);

  const thread_message_ids_ref = useRef<string[]>([]);

  useEffect(() => {
    thread_message_ids_ref.current = thread_messages.map(
      (message) => message.id,
    );
  }, [thread_messages]);

  useEffect(() => {
    if (!email_id || local_email) return;

    return on_pending_decrypt_retry((ids) => {
      const affected =
        ids.has(email_id) ||
        thread_message_ids_ref.current.some((id) => ids.has(id));

      if (!affected) return;
      delete_preloaded_email(email_id);
      fetch_email();
    });
  }, [email_id, fetch_email, local_email]);

  useEffect(() => {
    const handle_refresh = () => {
      fetch_email();
    };

    window.addEventListener(MAIL_EVENTS.REFRESH_REQUESTED, handle_refresh);

    return () => {
      window.removeEventListener(MAIL_EVENTS.REFRESH_REQUESTED, handle_refresh);
    };
  }, [fetch_email]);

  const is_offline_copy = !!email_id && offline_id === email_id && !error;

  useEffect(() => {
    if ((!error && !is_offline_copy) || !email_id || local_email) return;

    const handle_online = () => {
      fetch_email();
    };

    window.addEventListener("online", handle_online);

    return () => {
      window.removeEventListener("online", handle_online);
    };
  }, [error, is_offline_copy, email_id, local_email, fetch_email]);

  useEffect(() => {
    const handle_thread_reply = async (event: Event) => {
      const custom_event = event as CustomEvent<ThreadReplySentEventDetail>;
      const detail = custom_event.detail;

      const matches_thread =
        current_thread_token && detail.thread_token === current_thread_token;
      const matches_email =
        detail.original_email_id && detail.original_email_id === email_id;

      if (!matches_thread && !matches_email) {
        return;
      }

      if (preferences.conversation_grouping === false) return;

      const prev_messages = thread_messages;

      const delays_ms = REPLY_ARRIVAL_POLL_DELAYS_MS;
      let thread_result: Awaited<
        ReturnType<typeof fetch_and_decrypt_thread_messages>
      > = { messages: [], thread_data: null, truncated: false };

      for (const delay of delays_ms) {
        await new Promise((resolve) => setTimeout(resolve, delay));

        if (!still_showing(detail.thread_token, detail.original_email_id)) {
          return;
        }

        thread_result = await fetch_and_decrypt_thread_messages(
          detail.thread_token,
          user?.email,
        );

        if (has_new_server_message(prev_messages, thread_result.messages)) {
          break;
        }
      }

      if (!still_showing(detail.thread_token, detail.original_email_id)) {
        return;
      }

      if (thread_result.messages.length > 0) {
        set_thread_messages((prev) => {
          const server_ids = new Set(thread_result.messages.map((m) => m.id));
          const grew = has_new_server_message(
            prev_messages,
            thread_result.messages,
          );
          const still_sending = prev.filter(
            (m) =>
              m.is_sending &&
              !server_ids.has(m.id) &&
              (grew ? m.id !== detail.optimistic_id : true),
          );
          const merged = grew
            ? still_sending
            : still_sending.map((m) =>
                m.id === detail.optimistic_id ? { ...m, is_sending: false } : m,
              );

          return [
            ...keep_readable_bodies(prev, thread_result.messages),
            ...merged,
          ];
        });

        if (!current_thread_token) {
          set_current_thread_token(detail.thread_token);
        }
      }

      set_thread_draft(null);
    };

    window.addEventListener(MAIL_EVENTS.THREAD_REPLY_SENT, handle_thread_reply);

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.THREAD_REPLY_SENT,
        handle_thread_reply,
      );
    };
  }, [
    current_thread_token,
    email_id,
    thread_messages,
    user?.email,
    preferences.conversation_grouping,
    still_showing,
  ]);

  useEffect(() => {
    const handle_optimistic = (event: Event) => {
      const detail = (event as CustomEvent<ThreadReplyOptimisticEventDetail>)
        .detail;

      const matches_thread =
        current_thread_token && detail.thread_token === current_thread_token;
      const matches_email =
        detail.original_email_id && detail.original_email_id === email_id;

      if (!matches_thread && !matches_email) return;
      if (preferences.conversation_grouping === false) return;

      const optimistic_message: DecryptedThreadMessage = {
        id: detail.optimistic_id,
        item_type: "sent",
        sender_name: detail.sender_name,
        sender_email: detail.sender_email,
        subject: detail.subject,
        body: detail.body,
        html_content: detail.body,
        timestamp: new Date().toISOString(),
        is_read: true,
        is_starred: false,
        is_deleted: false,
        is_external: false,
        is_sending: true,
        to_recipients: detail.to_recipients,
        cc_recipients: detail.cc_recipients ?? [],
      };

      set_thread_messages((prev) =>
        prev.some((msg) => msg.id === optimistic_message.id)
          ? prev
          : [...prev, optimistic_message],
      );

      if (!current_thread_token) {
        set_current_thread_token(detail.thread_token);
      }

      set_thread_draft(null);
    };

    const handle_cancelled = (event: Event) => {
      const detail = (event as CustomEvent<ThreadReplyCancelledEventDetail>)
        .detail;

      const matches_thread =
        current_thread_token && detail.thread_token === current_thread_token;

      if (!matches_thread) return;

      set_thread_messages((prev) =>
        prev.filter((msg) => msg.id !== detail.optimistic_id),
      );
    };

    const handle_undo_send = (event: Event) => {
      const { pending } = (event as CustomEvent<UndoSendEvent>).detail;

      if (!pending.optimistic_id || !pending.thread_token) return;

      const matches_thread =
        current_thread_token && pending.thread_token === current_thread_token;

      if (!matches_thread) return;

      set_thread_messages((prev) =>
        prev.filter((msg) => msg.id !== pending.optimistic_id),
      );
    };

    window.addEventListener(
      MAIL_EVENTS.THREAD_REPLY_OPTIMISTIC,
      handle_optimistic,
    );
    window.addEventListener(
      MAIL_EVENTS.THREAD_REPLY_CANCELLED,
      handle_cancelled,
    );
    window.addEventListener(MAIL_EVENTS.UNDO_SEND, handle_undo_send);

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.THREAD_REPLY_OPTIMISTIC,
        handle_optimistic,
      );
      window.removeEventListener(
        MAIL_EVENTS.THREAD_REPLY_CANCELLED,
        handle_cancelled,
      );
      window.removeEventListener(MAIL_EVENTS.UNDO_SEND, handle_undo_send);
    };
  }, [current_thread_token, email_id, preferences.conversation_grouping]);

  useEffect(() => {
    if (!email_id) return;

    return register_popup_email(email_id);
  }, [email_id]);

  useEffect(() => {
    const handle_keyboard_reply = (e: Event) =>
      actions.handle_reply({
        reply_all:
          (e as CustomEvent<{ reply_all?: boolean }>).detail?.reply_all ===
          true,
      });
    const handle_keyboard_forward = () => actions.handle_forward();

    const handle_keyboard_archive = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail;

      if (detail.id === email_id) {
        e.stopImmediatePropagation();
        actions.handle_archive();
      }
    };

    const handle_keyboard_delete = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail;

      if (detail.id === email_id) {
        e.stopImmediatePropagation();
        void guarded_trash.handle_trash();
      }
    };

    const handle_keyboard_spam = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail;

      if (detail.id === email_id) {
        e.stopImmediatePropagation();
        actions.handle_spam();
      }
    };

    const handle_keyboard_mark_read = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail;

      if (detail.id === email_id && !is_read) {
        e.stopImmediatePropagation();
        actions.handle_read_toggle();
      }
    };

    const handle_keyboard_mark_unread = (e: Event) => {
      const detail = (e as CustomEvent<{ id: string }>).detail;

      if (detail.id === email_id && is_read) {
        e.stopImmediatePropagation();
        actions.handle_read_toggle();
      }
    };

    window.addEventListener(
      "astermail:keyboard-reply",
      handle_keyboard_reply,
      true,
    );
    window.addEventListener(
      "astermail:keyboard-forward",
      handle_keyboard_forward,
      true,
    );
    window.addEventListener(
      "astermail:keyboard-archive",
      handle_keyboard_archive,
      true,
    );
    window.addEventListener(
      "astermail:keyboard-delete",
      handle_keyboard_delete,
      true,
    );
    window.addEventListener(
      "astermail:keyboard-spam",
      handle_keyboard_spam,
      true,
    );
    window.addEventListener(
      "astermail:keyboard-mark-read",
      handle_keyboard_mark_read,
      true,
    );
    window.addEventListener(
      "astermail:keyboard-mark-unread",
      handle_keyboard_mark_unread,
      true,
    );

    return () => {
      window.removeEventListener(
        "astermail:keyboard-reply",
        handle_keyboard_reply,
        true,
      );
      window.removeEventListener(
        "astermail:keyboard-forward",
        handle_keyboard_forward,
        true,
      );
      window.removeEventListener(
        "astermail:keyboard-archive",
        handle_keyboard_archive,
        true,
      );
      window.removeEventListener(
        "astermail:keyboard-delete",
        handle_keyboard_delete,
        true,
      );
      window.removeEventListener(
        "astermail:keyboard-spam",
        handle_keyboard_spam,
        true,
      );
      window.removeEventListener(
        "astermail:keyboard-mark-read",
        handle_keyboard_mark_read,
        true,
      );
      window.removeEventListener(
        "astermail:keyboard-mark-unread",
        handle_keyboard_mark_unread,
        true,
      );
    };
  }, [
    actions.handle_reply,
    actions.handle_forward,
    actions.handle_archive,
    guarded_trash.handle_trash,
    actions.handle_spam,
    actions.handle_read_toggle,
    email_id,
    is_read,
  ]);

  const handle_draft_saved = useCallback(
    (draft: SavedReplyDraft) => {
      if (!mail_item?.id) return;

      set_thread_draft(saved_reply_draft(draft, mail_item.thread_token));
    },
    [mail_item?.id, mail_item?.thread_token],
  );

  const payload_unavailable = error !== null && unavailable_id === email_id;
  const decrypt_failed =
    error !== null && decrypt_failure?.id === email_id && !payload_unavailable;

  return {
    t,
    user,
    email,
    mail_item,
    error,
    payload_unavailable,
    retry_load,
    is_offline_copy: is_offline_copy && !!email,
    decrypt_failed,
    decrypt_failed_created_at: decrypt_failed
      ? (decrypt_failure?.created_at ?? null)
      : null,
    is_read,
    is_pinned,
    is_archive_loading,
    is_spam_loading,
    is_trash_loading,
    is_pin_loading,
    popup_size: drag.popup_size,
    position: drag.position,
    is_dragging: drag.is_dragging,
    is_fullscreen: drag.is_fullscreen,
    is_exiting_fullscreen: drag.is_exiting_fullscreen,
    dimensions: drag.dimensions,
    popup_ref: drag.popup_ref,
    timestamp_date,
    thread_messages,
    conversation_size: expected_conversation_size(mail_item, grouped_email_ids),
    pending_thread_count,
    thread_draft,
    handle_draft_saved,
    unsubscribe_info,
    extraction_result,
    external_content_state,
    external_content_mode,
    snoozed_until,
    format_snooze_target: (date: Date) => format_snooze_target(date, t),
    format_snooze_remaining: (date: Date) => format_snooze_remaining(date, t),
    handle_drag_start: drag.handle_drag_start,
    toggle_size: drag.toggle_size,
    handle_fullscreen: drag.handle_fullscreen,
    handle_read_toggle: actions.handle_read_toggle,
    handle_archive: actions.handle_archive,
    handle_unarchive: actions.handle_unarchive,
    handle_spam: actions.handle_spam,
    handle_not_spam: actions.handle_not_spam,
    handle_trash: guarded_trash.handle_trash,
    permanent_delete_dialog: guarded_trash.permanent_delete_dialog,
    handle_pin_toggle: actions.handle_pin_toggle,
    handle_reply: actions.handle_reply,
    handle_forward: actions.handle_forward,
    handle_print: actions.handle_print,
    handle_unsubscribe: () => actions.handle_unsubscribe(unsubscribe_info),
    handle_external_content_detected,
    handle_load_external_content: grant_remote_content,
    handle_dismiss_external_content,
    remote_content_grants,
    handle_per_message_reply: actions.handle_per_message_reply,
    handle_per_message_reply_all: actions.handle_per_message_reply_all,
    handle_per_message_forward: actions.handle_per_message_forward,
    handle_per_message_archive: actions.handle_per_message_archive,
    handle_per_message_trash: guarded_trash.handle_per_message_trash,
    handle_per_message_print: actions.handle_per_message_print,
    handle_per_message_report_phishing:
      actions.handle_per_message_report_phishing,
    handle_per_message_spam: actions.handle_per_message_spam,
    handle_per_message_not_spam: actions.handle_per_message_not_spam,
    handle_toggle_message_read: actions.handle_toggle_message_read,
  };
}
