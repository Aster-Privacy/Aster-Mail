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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";
import type {
  DecryptedEmail,
  UseEmailViewerOptions,
} from "@/components/email/email_viewer_types";
import type { UndoSendEvent } from "@/hooks/use_undo_send";

import { useState, useEffect, useRef, useCallback } from "react";

import { use_guarded_trash_actions } from "@/components/email/use_permanent_delete_confirm";
import { UNDO_SEND_PREVIEW_ID } from "@/components/email/email_viewer_types";
import { get_mail_item, type MailItem } from "@/services/api/mail";
import { expected_conversation_size } from "@/lib/alias_sender_match";
import { is_missing_mail_item } from "@/lib/stale_open_email";
import { request_cache } from "@/services/api/request_cache";
import { has_passphrase_in_memory } from "@/services/crypto/memory_key_store";
import { update_item_metadata } from "@/services/crypto/mail_metadata";
import {
  emit_mail_item_updated,
  MAIL_EVENTS,
  type MailItemUpdatedEventDetail,
  type ThreadReplySentEventDetail,
  type ThreadReplyOptimisticEventDetail,
  type ThreadReplyCancelledEventDetail,
} from "@/hooks/mail_events";
import { ignore_error } from "@/lib/ignore_error";
import { use_close_when_folder_locked } from "@/hooks/use_folder_unlock_state";
import { get_email_username } from "@/lib/utils";
import { extract_reply_to } from "@/utils/reply_to";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import {
  process_envelope_body,
  build_preview_text,
  build_single_thread_message,
} from "@/components/email/shared/build_email_from_envelope";
import {
  is_ghost_email,
  looks_like_unregistered_ghost_email,
} from "@/stores/ghost_alias_store";
import { use_i18n } from "@/lib/i18n/context";
import { use_date_format } from "@/hooks/use_date_format";
import { use_preferences } from "@/contexts/preferences_context";
import { use_auth } from "@/contexts/auth_context";
import { is_inline_sentinel } from "@/services/account_data_conversion";
import { note_password_sealed_failure } from "@/services/locked_sent_mail_store";
import {
  note_locked_message,
  note_message_opened,
} from "@/services/locked_attachment_store";
import {
  type ThreadMessagesListRef,
  type ThreadExpandState,
} from "@/components/email/thread_message_block";
import {
  fetch_and_decrypt_thread_messages,
  fetch_and_decrypt_virtual_group,
} from "@/services/thread_service";
import { attach_reactions, start_reactions } from "@/services/reaction_preload";
import {
  get_draft_by_thread,
  type DraftWithContent,
} from "@/services/api/multi_drafts";
import {
  await_preloaded_email,
  delete_preloaded_email,
  get_preloaded_email,
  is_preloaded_email_fresh,
  type PreloadedEmail,
  type PreloadedSanitizedContent,
} from "@/components/email/hooks/preload_cache";
import {
  await_opened_preload,
  pending_after_opened,
} from "@/components/email/hooks/preload_opened";
import { adjust_stats_unread } from "@/hooks/use_mail_stats";
import { get_read_intent } from "@/services/read_intent";
import { read_clears_conversation } from "@/hooks/unread_read_delta";
import { mark_conversation_read } from "@/hooks/mark_conversation_read";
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
import { use_email_viewer_actions } from "@/components/email/email_viewer_actions";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { normalize_address_ignoring_dots } from "@/utils/address_dots";
import { viewer_still_showing } from "@/components/email/thread_reply_target";
import { use_thread_draft_removal } from "@/components/email/hooks/use_thread_draft_removal";
import {
  saved_reply_draft,
  type SavedReplyDraft,
} from "@/components/email/viewer_shared/saved_reply_draft";
import {
  get_pending_reply_sent_id,
  use_pending_reply_messages,
} from "@/hooks/pending_reply_messages";
import {
  is_offline_load_failure,
  offline_cached_copy,
} from "@/components/email/hooks/offline_reopen";
import { use_reactions_seen } from "@/hooks/use_reactions_seen";
import {
  carry_local_reply_bodies,
  has_readable_body,
  include_opened_message,
  keep_readable_bodies,
  keep_unchanged_messages,
  merge_loaded_thread,
} from "@/components/email/thread_message_merge";
import {
  create_thread_partial_relay,
  pending_besides_opened,
  show_partial_thread,
} from "@/components/email/thread_partial_relay";
import { sync_client } from "@/services/sync_client";
import { CATCH_UP_WHILE_LIVE_MS } from "@/services/sync_timing";
import { use_thread_decrypt_hold } from "@/hooks/use_thread_decrypt_hold";
import { with_message_read } from "@/components/email/hooks/detail_read_state";
import { register_open_reader } from "@/hooks/open_reader_registry";
import { use_thread_older_pages } from "@/components/email/hooks/use_thread_older_pages";
import { has_new_server_message } from "@/services/thread_older_pages";
import { use_conversation_catch_up_read } from "@/hooks/use_conversation_catch_up_read";
import {
  claim_auto_read,
  is_read_ticket_current,
  peek_read_ticket,
} from "@/services/read_intent";

const THREAD_REFRESH_DEBOUNCE_MS = 800;
const THREAD_REFRESH_MAX_WAIT_MS = 2_500;
const THREAD_POLL_INTERVAL_MS = 60_000;
const THREAD_LIVE_POLL_MS =
  CATCH_UP_WHILE_LIVE_MS - THREAD_POLL_INTERVAL_MS / 2;

export type {
  EmailRecipient,
  DecryptedEmail,
  ReplyData,
  ForwardData,
} from "@/components/email/email_viewer_types";

export const REPLY_ARRIVAL_POLL_DELAYS_MS = [
  500, 800, 1200, 2000, 3000, 5000, 8000, 12000,
];

function reconcile_thread_messages(
  prev: DecryptedThreadMessage[],
  fetched: DecryptedThreadMessage[],
  opened_id?: string,
): DecryptedThreadMessage[] {
  const readable = keep_readable_bodies(prev, fetched);
  const opened = opened_id
    ? prev.find((m) => m.id === opened_id && !m.is_sending)
    : undefined;
  const server = opened ? include_opened_message(readable, opened) : readable;
  const server_ids = new Set(server.map((m) => m.id));
  const pending = prev.filter(
    (m) =>
      !server_ids.has(m.id) &&
      (m.is_sending === true || m.send_status === "pending_server"),
  );

  if (pending.length === 0) return server;

  const prev_ids = new Set(prev.map((m) => m.id));
  const filled = carry_local_reply_bodies(
    pending,
    server,
    prev_ids,
    get_pending_reply_sent_id,
  );
  const new_sent_count = filled.filter(
    (m) => m.item_type === "sent" && !prev_ids.has(m.id),
  ).length;
  const ordered = [...pending].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );
  const survivors = ordered.slice(Math.min(new_sent_count, ordered.length));

  if (survivors.length === 0) return filled;

  return [...filled, ...survivors];
}

function build_preloaded_email(preloaded: PreloadedEmail): DecryptedEmail {
  const pe = preloaded.email;

  return {
    id: pe.id,
    sender: pe.sender,
    sender_email: pe.sender_email,
    system_origin: pe.system_origin,
    is_external: pe.is_external,
    sender_identity: pe.sender_identity,
    display_sender_name: pe.display_sender_name,
    display_sender_email: pe.display_sender_email,
    forwarding_service: pe.forwarding_service,
    subject: pe.subject,
    preview: pe.preview,
    timestamp: preloaded.mail_item.created_at,
    is_read: pe.is_read,
    is_starred: pe.is_starred,
    is_trashed: preloaded.mail_item.is_trashed ?? false,
    is_archived: preloaded.mail_item.is_archived ?? false,
    body: pe.html_content || pe.body,
    html_content: pe.html_content,
    unsubscribe_info: pe.unsubscribe_info,
    thread_token: preloaded.mail_item.thread_token,
    raw_headers: pe.raw_headers,
    reply_to: pe.reply_to
      ? { name: pe.reply_to.name ?? "", email: pe.reply_to.email }
      : undefined,
    to: pe.to?.map((r) => ({ name: r.name || "", email: r.email })) || [],
    cc: pe.cc?.map((r) => ({ name: r.name || "", email: r.email || "" })) || [],
    bcc:
      pe.bcc?.map((r) => ({ name: r.name || "", email: r.email || "" })) || [],
    expires_at: preloaded.mail_item.expires_at,
    e2e_verified: !!pe.e2e_verified,
    e2e_sender_bound: !!pe.e2e_sender_bound,
    e2e_details_sealed: !!pe.e2e_details_sealed,
    body_was_encrypted: pe.body_was_encrypted,
    sent_encryption_scope: pe.sent_encryption_scope,
    sender_verification: pe.sender_verification,
  };
}

function usable_preloaded(
  preloaded: PreloadedEmail | null,
  conversation_grouping: boolean,
): PreloadedEmail | null {
  if (!preloaded || preloaded.is_stale) return null;
  if (preloaded.conversation_grouping !== conversation_grouping) return null;
  if (!has_readable_body(preloaded.email)) return null;

  return preloaded;
}

interface LocalDecryptedEnvelope {
  subject: string;
  body_text: string;
  body_html?: string;
  text_body?: string;
  html_body?: string | null;
  from: { name: string; email: string };
  to: { name: string; email: string }[];
  cc: { name: string; email: string }[];
  bcc: { name: string; email: string }[];
  sent_at: string;
  list_unsubscribe?: string;
  list_unsubscribe_post?: string;
  raw_headers?: { name: string; value: string }[];
  sender_verification?: import("@/types/email").SenderVerificationStatus;
}

export function use_email_viewer({
  email_id,
  local_email: incoming_local_email,
  on_dismiss,
  on_advance,
  on_reply,
  on_forward,
  on_edit_draft,
  use_refresh_listener = false,
  grouped_email_ids,
  keep_open_on_unread = false,
}: UseEmailViewerOptions) {
  const on_dismiss_ref = useRef(on_dismiss);

  on_dismiss_ref.current = on_dismiss;

  const local_email =
    email_id === UNDO_SEND_PREVIEW_ID ? incoming_local_email : undefined;
  const { t } = use_i18n();
  const { format_email_detail } = use_date_format();
  const { preferences } = use_preferences();
  const { user } = use_auth();
  const account_id_ref = useRef<string | null>(null);

  account_id_ref.current = user?.id ?? null;
  const { is_feature_locked } = use_plan_limits();
  const [email, set_email] = useState<DecryptedEmail | null>(null);
  const [mail_item, set_mail_item] = useState<MailItem | null>(null);

  use_close_when_folder_locked(mail_item, () => on_dismiss_ref.current());
  const [is_loading, set_is_loading] = useState(true);
  const is_loading_ref = useRef(true);
  const load_deadline = useRef<{
    cancel: () => void;
    expired: boolean;
  } | null>(null);

  const clear_load_deadline = useCallback(() => {
    load_deadline.current?.cancel();
    load_deadline.current = null;
  }, []);

  useEffect(() => clear_load_deadline, [email_id, user?.id, clear_load_deadline]);

  useEffect(() => {
    is_loading_ref.current = is_loading;
    if (!is_loading && !load_deadline.current?.expired) clear_load_deadline();
  }, [is_loading, clear_load_deadline]);
  const [error, set_error] = useState<string | null>(null);
  const [decrypt_failure, set_decrypt_failure] = useState<{
    id: string;
    created_at: string | null;
  } | null>(null);
  const [unavailable_id, set_unavailable_id] = useState<string | null>(null);
  const [offline_id, set_offline_id] = useState<string | null>(null);
  const [is_read, set_is_read] = useState(false);
  const [is_pinned, set_is_pinned] = useState(false);
  const [is_archive_loading, set_is_archive_loading] = useState(false);
  const [is_spam_loading, set_is_spam_loading] = useState(false);
  const [is_trash_loading, set_is_trash_loading] = useState(false);
  const [is_pin_loading, set_is_pin_loading] = useState(false);
  const [thread_messages, set_thread_messages] = useState<
    DecryptedThreadMessage[]
  >([]);
  const [current_user_email, set_current_user_email] = useState<string>("");
  const [current_user_name, set_current_user_name] = useState<string>("");
  const [is_external, set_is_external] = useState(false);
  const [has_recipient_key, set_has_recipient_key] = useState(false);
  const [has_pq_protection, set_has_pq_protection] = useState(false);
  const [thread_draft, set_thread_draft] = useState<DraftWithContent | null>(
    null,
  );

  use_thread_draft_removal(email?.thread_token, set_thread_draft);
  const older_pages = use_thread_older_pages({
    email_id,
    thread_token: email?.thread_token,
    our_email: current_user_email || undefined,
    is_trashed: !!mail_item?.is_trashed,
    is_spam: !!mail_item?.is_spam,
    set_thread_messages,
  });
  const { note_newest_page, merge_newest_page } = older_pages;

  use_pending_reply_messages({
    thread_token: email?.thread_token,
    email_id,
    enabled: preferences.conversation_grouping !== false,
    thread_messages,
    set_thread_messages,
  });
  use_reactions_seen({
    email_id: email?.id === email_id ? email_id : undefined,
    thread_token: email?.thread_token,
    thread_messages,
  });
  const [sending_message, set_sending_message] =
    useState<DecryptedThreadMessage | null>(null);
  const [view_source_message, set_view_source_message] =
    useState<DecryptedThreadMessage | null>(null);
  const [thread_expand_state, set_thread_expand_state] = useState({
    all_expanded: false,
    all_collapsed: true,
    has_unread: false,
  });
  const [thread_ghost_email, set_thread_ghost_email] = useState<
    string | undefined
  >();
  const [refresh_key, set_refresh_key] = useState(0);
  const [pending_thread_count, set_pending_thread_count] = useState(0);

  use_message_open_priority(email_id, is_loading || pending_thread_count > 0);
  const [committed_email_id, set_committed_email_id] = useState<string | null>(
    null,
  );
  const committed_email_id_ref = useRef(committed_email_id);

  committed_email_id_ref.current = committed_email_id;
  const mark_as_read_timeout = useRef<number | null>(null);

  useEffect(() => {
    if (!email_id) return;

    return register_open_reader(email_id);
  }, [email_id]);

  useEffect(() => {
    return () => {
      if (mark_as_read_timeout.current !== null) {
        window.clearTimeout(mark_as_read_timeout.current);
        mark_as_read_timeout.current = null;
      }
    };
  }, [email_id]);

  const loaded_email_id_ref = useRef<string | null>(null);
  const grouped_email_ids_ref = useRef(grouped_email_ids);
  const was_preloaded_ref = useRef(false);
  const thread_sanitized_ref = useRef<Map<string, PreloadedSanitizedContent>>(
    new Map(),
  );

  grouped_email_ids_ref.current = grouped_email_ids;
  const thread_list_ref = useRef<ThreadMessagesListRef>(null);

  use_conversation_catch_up_read({
    email_id,
    is_read,
    is_loading: is_loading,
    item_id: mail_item?.id,
    thread_token: mail_item?.thread_token,
    thread_message_count: mail_item?.thread_message_count,
    thread_messages,
    grouped_count_ref: grouped_email_ids_ref,
    mark_as_read_delay: preferences.mark_as_read_delay,
    conversation_grouping: preferences.conversation_grouping,
  });

  useEffect(() => {
    if (thread_messages.length === 0 || !current_user_email) {
      set_thread_ghost_email(undefined);

      return;
    }

    const primary = normalize_address_ignoring_dots(current_user_email);

    for (const m of thread_messages) {
      if (m.item_type !== "sent") continue;

      const sender = normalize_address_ignoring_dots(m.sender_email);

      if (sender === primary) continue;

      if (
        is_ghost_email(sender) ||
        looks_like_unregistered_ghost_email(sender)
      ) {
        set_thread_ghost_email(sender);

        return;
      }
    }

    set_thread_ghost_email(undefined);
  }, [thread_messages, current_user_email]);

  const actions = use_email_viewer_actions({
    email_id,
    email,
    mail_item,
    is_read,
    is_pinned,
    is_archive_loading,
    is_spam_loading,
    is_trash_loading,
    is_pin_loading,
    is_external,
    thread_messages,
    current_user_email,
    thread_ghost_email,
    set_is_read,
    set_is_pinned,
    set_is_archive_loading,
    set_is_spam_loading,
    set_is_trash_loading,
    set_is_pin_loading,
    set_mail_item,
    set_thread_messages,
    set_thread_draft,
    set_view_source_message,
    on_dismiss,
    keep_open_on_unread,
    on_advance,
    on_reply,
    on_forward,
    on_edit_draft,
    t,
    format_email_detail,
    preferences_default_reply_behavior: preferences.default_reply_behavior,
    preferences_conversation_grouping: preferences.conversation_grouping,
    is_sender_pinning_locked: is_feature_locked("has_sender_pinning"),
  });

  const guarded_trash = use_guarded_trash_actions({
    email_id,
    mail_item,
    handle_trash: actions.handle_trash,
    handle_per_message_trash: actions.handle_per_message_trash,
  });

  useEffect(() => {
    if (!local_email) return;

    const s_email = local_email.sender_email || user?.email || "me";
    const s_name = local_email.sender_name || s_email || t("common.me");
    const now_str = format_email_detail(new Date());

    set_email({
      id: UNDO_SEND_PREVIEW_ID,
      sender: s_name,
      sender_email: s_email,
      subject: local_email.subject || t("mail.no_subject"),
      preview: "",
      timestamp: now_str,
      is_read: true,
      is_starred: false,
      is_trashed: false,
      is_archived: false,
      body: local_email.body,
      html_content: local_email.body,
      to: local_email.to.map((e) => ({ name: "", email: e })),
      cc: (local_email.cc || []).map((e) => ({ name: "", email: e })),
      bcc: (local_email.bcc || []).map((e) => ({ name: "", email: e })),
    });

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
    set_current_user_email(s_email);
    set_current_user_name(s_name);
    set_is_loading(false);
    set_committed_email_id(UNDO_SEND_PREVIEW_ID);
    set_error(null);
  }, [local_email, user, format_email_detail, t]);

  useEffect(() => {
    if (local_email) {
      loaded_email_id_ref.current = null;

      return;
    }
    let cancelled = false;

    const commit_preloaded_rest = (preloaded: PreloadedEmail) => {
      set_thread_messages((prev) =>
        keep_unchanged_messages(
          prev,
          keep_readable_bodies(prev, preloaded.thread_messages),
        ),
      );
      set_thread_draft((prev) => prev ?? preloaded.thread_draft);
      if (preloaded.current_user_name) {
        set_current_user_name(preloaded.current_user_name);
      }
      set_pending_thread_count(0);
      thread_sanitized_ref.current = preloaded.thread_sanitized;
      loaded_email_id_ref.current = preloaded.email.id;
    };

    const commit_preloaded = (
      preloaded: PreloadedEmail,
      is_opened_only = false,
    ) => {
      clear_load_deadline();
      set_email(build_preloaded_email(preloaded));
      set_is_external(preloaded.mail_item.is_external);
      set_has_recipient_key(!!preloaded.mail_item.has_recipient_key);
      set_has_pq_protection(!!preloaded.mail_item.ephemeral_pq_key);
      set_mail_item(preloaded.mail_item);
      set_is_read(
        get_read_intent(preloaded.mail_item.id) ?? preloaded.email.is_read,
      );
      set_is_pinned(preloaded.mail_item.metadata?.is_pinned ?? false);
      set_thread_messages((prev) =>
        keep_readable_bodies(prev, preloaded.thread_messages),
      );
      set_thread_draft(preloaded.thread_draft);
      set_current_user_email(preloaded.current_user_email);
      if (preloaded.current_user_name) {
        set_current_user_name(preloaded.current_user_name);
      }
      set_error(null);
      set_unavailable_id(null);
      set_offline_id(null);
      set_sending_message(null);
      set_pending_thread_count(
        is_opened_only ? pending_after_opened(preloaded) : 0,
      );
      thread_sanitized_ref.current = preloaded.thread_sanitized;
      was_preloaded_ref.current = true;
      set_is_loading(false);
      set_committed_email_id(preloaded.email.id);
      if (!is_opened_only) loaded_email_id_ref.current = preloaded.email.id;
    };

    async function revalidate_preloaded_thread(preloaded: PreloadedEmail) {
      const thread_token = preloaded.mail_item.thread_token;

      if (!thread_token || preferences.conversation_grouping === false) return;

      try {
        if (!is_preloaded_email_fresh(preloaded)) {
          request_cache.invalidate(
            `messages/threads/${encodeURIComponent(thread_token)}/messages`,
          );
        }
        const thread_result = await fetch_and_decrypt_thread_messages(
          thread_token,
          preloaded.current_user_email || user?.email || undefined,
          {
            is_trashed: !!preloaded.mail_item.is_trashed,
            is_spam: !!preloaded.mail_item.is_spam,
            ...(preloaded.thread_signature
              ? { unchanged_signature: preloaded.thread_signature }
              : {}),
          },
        );

        if (cancelled) return;
        note_newest_page(thread_result.older_cursor, email_id);
        if (thread_result.messages.length === 0) return;

        set_thread_messages((prev) =>
          keep_unchanged_messages(
            prev,
            merge_newest_page(
              prev,
              reconcile_thread_messages(
                prev,
                thread_result.messages,
                preloaded.email.id,
              ),
            ),
          ),
        );
      } catch (caught) {
        if (import.meta.env.DEV) console.error(caught);
      }
    }

    async function load_email(reloading_same_email: boolean) {
      const armed_read_ticket =
        preferences.mark_as_read_delay === "never" ||
        (reloading_same_email && get_read_intent(email_id) === false)
          ? null
          : peek_read_ticket(email_id);
      const cached = usable_preloaded(
        get_preloaded_email(email_id, user?.email),
        preferences.conversation_grouping !== false,
      );

      if (cached) {
        commit_preloaded(cached);
      } else if (!reloading_same_email && !load_deadline.current) {
        set_is_loading(true);
        set_error(null);
        set_unavailable_id(null);
        set_email(null);
        set_mail_item(null);
        set_thread_messages([]);
        set_thread_draft(null);
        set_sending_message(null);
        set_pending_thread_count(0);
        set_committed_email_id(null);
        was_preloaded_ref.current = false;
        thread_sanitized_ref.current = new Map();
        is_loading_ref.current = true;
        const cancel = arm_load_deadline(() => {
          if (!is_loading_ref.current || !load_deadline.current) return;
          load_deadline.current.expired = true;
          set_error(t("common.failed_to_load_email"));
          set_is_loading(false);
        });
        load_deadline.current = { cancel, expired: false };
      }

      const groups_conversations = preferences.conversation_grouping !== false;
      const preload_request = cached
        ? Promise.resolve(cached)
        : await_preloaded_email(email_id, groups_conversations, {
            user_email: user?.email,
          });
      const opened =
        cached || reloading_same_email
          ? null
          : usable_preloaded(
              await Promise.race([
                await_opened_preload(
                  email_id,
                  groups_conversations,
                  user?.email,
                ),
                preload_request.then(() => null),
              ]),
              groups_conversations,
            );
      const shows_opened = !!opened && !cancelled;

      if (shows_opened) commit_preloaded(opened, true);

      const preloaded =
        cached ?? usable_preloaded(await preload_request, groups_conversations);
      const keeps_shown = reloading_same_email || shows_opened;

      if (shows_opened && !preloaded && !cancelled) set_pending_thread_count(0);

      if (preloaded) {
        const pe = preloaded.email;

        if (!cancelled) {
          if (shows_opened) commit_preloaded_rest(preloaded);
          else if (!cached) commit_preloaded(preloaded);

          if (!preloaded.current_user_name) {
            try {
              const { get_current_account } =
                await import("@/services/account_manager");
              const account = await get_current_account();

              if (account) {
                set_current_user_name(
                  account.user.display_name || account.user.email,
                );
                set_current_user_email(account.user.email);
              }
            } catch (e) {
              if (import.meta.env.DEV) console.error(e);
            }
          }

          void revalidate_preloaded_thread(preloaded);
        }

        if (!cancelled && !pe.is_read && armed_read_ticket !== null) {
          const is_received = preloaded.mail_item.item_type === "received";
          const mark_read = async () => {
            const item = preloaded.mail_item;
            const read_ticket = claim_auto_read(item.id, armed_read_ticket);

            if (read_ticket === null) return;
            const conversation_options = {
              thread_token: item.thread_token,
              thread_message_count: item.thread_message_count,
              grouped_count: grouped_email_ids_ref.current?.length,
              conversation_grouping: preferences.conversation_grouping,
              acted_id: item.id,
            };
            const owned = get_read_intent(item.id) !== true;
            const clears_conversation =
              owned && read_clears_conversation(conversation_options);

            if (is_received && clears_conversation) {
              adjust_stats_unread(-1);
            }
            if (!cancelled) {
              set_is_read(true);
            }
            if (owned) {
              emit_mail_item_updated({ id: item.id, is_read: true });
            }
            const result = await update_item_metadata(
              item.id,
              {
                encrypted_metadata: item.encrypted_metadata,
                metadata_nonce: item.metadata_nonce,
                metadata_version: item.metadata_version,
              },
              { is_read: true },
            );

            if (!is_read_ticket_current(item.id, read_ticket)) return;

            if (result.success && !cancelled) {
              set_is_read(true);
              set_thread_messages((prev) =>
                with_message_read(prev, item.id, true),
              );
              if (result.encrypted) {
                set_mail_item((prev) =>
                  prev
                    ? {
                        ...prev,
                        encrypted_metadata:
                          result.encrypted!.encrypted_metadata,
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
                  id: item.id,
                  is_read: true,
                  encrypted_metadata: result.encrypted?.encrypted_metadata,
                  metadata_nonce: result.encrypted?.metadata_nonce,
                });
                if (is_received) {
                  mark_conversation_read(conversation_options);
                }
              }
            } else if (!result.success) {
              if (!cancelled) {
                set_is_read(false);
              }
              if (owned) {
                emit_mail_item_updated({ id: item.id, is_read: false });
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
            mark_as_read_timeout.current = window.setTimeout(
              () => mark_read(),
              delay_ms,
            );
          }
        }

        return;
      }

      const result = await get_mail_item(email_id);

      if (result.error || !result.data) {
        if (!cancelled && is_missing_mail_item(result)) {
          set_is_loading(false);
          on_dismiss_ref.current();

          return;
        }

        if (!cancelled && is_offline_load_failure(result)) {
          const offline_copy = offline_cached_copy(
            email_id,
            preferences.conversation_grouping !== false,
            user?.email,
          );

          if (offline_copy) {
            commit_preloaded(offline_copy);
            set_offline_id(email_id);

            return;
          }

          set_offline_id(email_id);
        }

        if (!cancelled && !keeps_shown) {
          set_error(t("common.failed_to_load_email"));
          set_is_loading(false);
        }

        return;
      }

      const item = result.data;

      if (!cancelled) set_offline_id(null);

      if (item.payload_unavailable === true) {
        if (!cancelled && !keeps_shown) {
          set_unavailable_id(email_id);
          set_error(t("common.message_temporarily_unavailable"));
          set_is_loading(false);
        }

        return;
      }

      if (!item.encrypted_envelope || item.envelope_nonce == null) {
        if (!cancelled && !keeps_shown) {
          set_error(t("common.email_data_missing"));
          set_is_loading(false);
        }

        return;
      }

      const early_reactions = start_reactions(item.reactions, user?.email);

      const should_load_thread =
        preferences.conversation_grouping !== false && !!item.thread_token;
      const thread_partial = create_thread_partial_relay();
      const thread_options = {
        is_trashed: !!item.is_trashed,
        is_spam: !!item.is_spam,
        on_partial: thread_partial.report,
      };
      const request_thread = (our_email?: string) =>
        fetch_and_decrypt_thread_messages(
          item.thread_token!,
          our_email,
          thread_options,
        ).catch((caught) => {
          ignore_error(
            "components/email/use_email_viewer:thread_messages",
            caught,
          );

          return null;
        });
      const early_thread_request =
        should_load_thread && has_passphrase_in_memory()
          ? request_thread()
          : null;

      const account_request = import("@/services/account_manager").then(
        ({ get_current_account }) => get_current_account(),
      );
      const metadata_request =
        !item.metadata && item.encrypted_metadata && item.metadata_nonce
          ? import("@/services/crypto/mail_metadata").then(
              ({ decrypt_mail_metadata }) =>
                decrypt_mail_metadata(
                  item.encrypted_metadata!,
                  item.metadata_nonce!,
                  item.metadata_version,
                ),
            )
          : null;

      account_request.catch(() => {});
      metadata_request?.catch(() => {});

      const readiness_before = capture_decrypt_readiness();
      const envelope = await decrypt_mail_envelope<LocalDecryptedEnvelope>(
        item.encrypted_envelope,
        item.envelope_nonce,
        item.id,
      );

      if (!envelope) {
        const outcome = settle_decrypt_failure(item.id, readiness_before);

        if (outcome === "pending") return;
        if (is_inline_sentinel(item.envelope_nonce)) {
          note_password_sealed_failure(account_id_ref.current);
        } else {
          note_locked_message(account_id_ref.current, item.id);
        }
        if (!cancelled && !keeps_shown) {
          set_error(t("common.failed_to_decrypt_email"));
          set_decrypt_failure({
            id: email_id,
            created_at: item.created_at ?? null,
          });
          set_is_loading(false);
        }

        return;
      }

      note_message_opened(account_id_ref.current, item.id);

      let user_email: string | undefined;

      let user_name: string | undefined;

      try {
        const account = await account_request;

        if (account) {
          user_email = account.user.email;
          user_name = account.user.display_name || account.user.email;
          set_current_user_email(account.user.email);
          set_current_user_name(user_name);
        }
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
      }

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
        user_email,
        item.id,
        item.dkim_result,
        item.created_at,
        item,
        envelope_source_id(item),
      );

      if (is_pending_decrypt_body(body_text)) return;
      settle_decrypt_success(item.id);

      const decrypted_metadata =
        item.metadata ?? (await metadata_request) ?? undefined;

      const item_with_metadata = {
        ...item,
        metadata: decrypted_metadata,
      };
      const is_read_on_server =
        item.is_read ?? decrypted_metadata?.is_read ?? false;

      const parsed_reply_to = extract_reply_to(envelope.raw_headers);

      if (!cancelled) {
        set_email({
          id: item.id,
          sender:
            envelope.from.name ||
            get_email_username(envelope.from.email) ||
            t("common.unknown"),
          sender_email: envelope.from.email || "",
          ...(resolve_forwarding_display(
            envelope.from,
            envelope.raw_headers,
            item,
          ) ?? {}),
          subject: envelope.subject || t("mail.no_subject"),
          preview: build_preview_text(body_text, safe_html),
          timestamp: item.created_at,
          is_read: is_read_on_server,
          is_starred: decrypted_metadata?.is_starred ?? false,
          is_trashed: decrypted_metadata?.is_trashed ?? false,
          is_archived: decrypted_metadata?.is_archived ?? false,
          body: safe_html || body_text,
          html_content: safe_html,
          unsubscribe_info: unsubscribe,
          thread_token: item.thread_token,
          to: envelope.to || [],
          cc: envelope.cc || [],
          bcc: envelope.bcc || [],
          expires_at: item.expires_at,
          raw_headers: envelope.raw_headers,
          reply_to: parsed_reply_to
            ? { name: parsed_reply_to.name ?? "", email: parsed_reply_to.email }
            : undefined,
          sender_verification: envelope.sender_verification,
          is_external: item.is_external,
          system_origin: item.system_origin,
          sender_identity,
          e2e_verified,
          e2e_sender_bound,
          e2e_details_sealed,
          body_was_encrypted,
          sent_encryption_scope,
          sender_verified_domain: item.sender_verified
            ? item.sender_verified_domain
            : undefined,
          sender_aligned: item.sender_aligned,
          send_status: item.send_status,
          send_error: item.send_error,
        });
        set_is_external(item.is_external);
        set_has_recipient_key(!!item.has_recipient_key);
        set_has_pq_protection(!!item.ephemeral_pq_key);
        set_mail_item(item_with_metadata);
        set_is_read(get_read_intent(item.id) ?? is_read_on_server);
        set_is_pinned(decrypted_metadata?.is_pinned ?? false);
      }

      if (!cancelled && !is_read_on_server && armed_read_ticket !== null) {
        const is_received_item = item.item_type === "received";
        const mark_read = async () => {
          const read_ticket = claim_auto_read(item.id, armed_read_ticket);

          if (read_ticket === null) return;
          const conversation_options = {
            thread_token: item.thread_token,
            thread_message_count: item.thread_message_count,
            grouped_count: grouped_email_ids_ref.current?.length,
            conversation_grouping: preferences.conversation_grouping,
            acted_id: item.id,
          };
          const owned = get_read_intent(item.id) !== true;
          const clears_conversation =
            owned && read_clears_conversation(conversation_options);

          if (is_received_item && clears_conversation) {
            adjust_stats_unread(-1);
          }
          if (!cancelled) {
            set_is_read(true);
          }
          if (owned) {
            emit_mail_item_updated({ id: item.id, is_read: true });
          }
          const result = await update_item_metadata(
            item.id,
            {
              encrypted_metadata: item.encrypted_metadata,
              metadata_nonce: item.metadata_nonce,
              metadata_version: item.metadata_version,
            },
            { is_read: true },
          );

          if (!is_read_ticket_current(item.id, read_ticket)) return;

          if (result.success) {
            if (!cancelled) {
              set_is_read(true);
              set_thread_messages((prev) =>
                with_message_read(prev, item.id, true),
              );
              if (result.encrypted) {
                set_mail_item((prev) =>
                  prev
                    ? {
                        ...prev,
                        encrypted_metadata:
                          result.encrypted!.encrypted_metadata,
                        metadata_nonce: result.encrypted!.metadata_nonce,
                        metadata: prev.metadata
                          ? { ...prev.metadata, is_read: true }
                          : undefined,
                      }
                    : prev,
                );
              }
            }
            if (owned) {
              emit_mail_item_updated({
                id: item.id,
                is_read: true,
                encrypted_metadata: result.encrypted?.encrypted_metadata,
                metadata_nonce: result.encrypted?.metadata_nonce,
              });
              if (is_received_item) {
                mark_conversation_read(conversation_options);
              }
            }
          } else if (!result.success) {
            if (!cancelled) {
              set_is_read(false);
            }
            if (owned) {
              emit_mail_item_updated({ id: item.id, is_read: false });
            }
            if (is_received_item && clears_conversation) {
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
          mark_as_read_timeout.current = window.setTimeout(
            () => mark_read(),
            delay_ms,
          );
        }
      }

      const single_message = build_single_thread_message(
        item,
        envelope,
        body_text,
        safe_html,
        decrypted_metadata ?? null,
        e2e_verified,
        sent_encryption_scope,
        e2e_sender_bound,
        e2e_details_sealed,
        decrypted_content_tag,
        sender_identity,
        body_was_encrypted,
      );

      await attach_reactions(single_message, early_reactions);

      const painted_reactions = single_message.reactions;

      void early_reactions?.then((reactions) => {
        if (cancelled || reactions === painted_reactions) return;
        set_thread_messages((prev) =>
          prev.map((message) =>
            message.id === single_message.id &&
            message.reactions === painted_reactions
              ? { ...message, reactions }
              : message,
          ),
        );
      });

      const group_ids =
        !should_load_thread &&
        preferences.conversation_grouping !== false &&
        grouped_email_ids_ref.current &&
        grouped_email_ids_ref.current.length > 1 &&
        grouped_email_ids_ref.current.includes(email_id)
          ? grouped_email_ids_ref.current
          : null;

      if (should_load_thread) {
        if (!cancelled && !keeps_shown) {
          set_thread_messages([single_message]);
          set_pending_thread_count(
            Math.max(0, (item.thread_message_count ?? 1) - 1),
          );
          clear_load_deadline();
          set_error(null);
          set_is_loading(false);
          set_committed_email_id(email_id);
          thread_partial.attach((progress) => {
            if (cancelled) return;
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

        const thread_result = await (early_thread_request ??
          request_thread(user_email));

        thread_partial.detach();

        if (!cancelled && thread_result) {
          note_newest_page(thread_result.older_cursor, email_id);
          set_thread_messages((prev) =>
            keep_unchanged_messages(
              prev,
              merge_newest_page(
                prev,
                merge_loaded_thread(
                  prev,
                  thread_result.messages,
                  single_message,
                ),
              ),
            ),
          );
        }
        if (!cancelled) set_pending_thread_count(0);
      } else if (!cancelled && group_ids) {
        if (!keeps_shown) {
          set_thread_messages([single_message]);
          set_is_loading(false);
          set_committed_email_id(email_id);
        }

        const group_messages = await fetch_and_decrypt_virtual_group(
          group_ids,
          user_email,
        );

        if (!cancelled && group_messages.length > 0) {
          set_thread_messages((prev) =>
            keep_unchanged_messages(
              prev,
              keep_readable_bodies(prev, group_messages),
            ),
          );
        } else if (!cancelled && !keeps_shown) {
          set_thread_messages([single_message]);
        }
      } else if (!cancelled) {
        set_thread_messages((prev) =>
          keep_readable_bodies(prev, [single_message]),
        );
      }

      if (!cancelled) {
        clear_load_deadline();
        if (!keeps_shown) set_error(null);
        set_is_loading(false);
        set_committed_email_id(email_id);
        loaded_email_id_ref.current = email_id;
      }

      if (item.thread_token && !cancelled) {
        const { get_vault_from_memory, wait_for_keys_ready, are_keys_ready } =
          await import("@/services/crypto/memory_key_store");

        if (!are_keys_ready()) {
          await wait_for_keys_ready();
        }

        const current_vault = get_vault_from_memory();

        if (current_vault && !cancelled) {
          const draft_result = await get_draft_by_thread(
            item.thread_token,
            current_vault,
          );

          if (!cancelled && draft_result.data) {
            set_thread_draft(draft_result.data);
          }
        }
      }
    }

    if (loaded_email_id_ref.current !== email_id || refresh_key > 0) {
      const reloading_same_email =
        loaded_email_id_ref.current === email_id ||
        committed_email_id_ref.current === email_id;

      if (!reloading_same_email) loaded_email_id_ref.current = null;
      load_email(reloading_same_email).catch((caught) => {
        ignore_error("components/email/use_email_viewer:load_email", caught);
        if (!cancelled && !reloading_same_email) {
          set_error(
            is_crypto_module_load_error(caught)
              ? t("errors.crypto_module_unavailable")
              : t("common.failed_to_load_email"),
          );
          set_is_loading(false);
        }
      });
    }

    return () => {
      cancelled = true;
      if (mark_as_read_timeout.current !== null) {
        window.clearTimeout(mark_as_read_timeout.current);
        mark_as_read_timeout.current = null;
      }
    };
  }, [
    email_id,
    user?.id,
    clear_load_deadline,
    preferences.mark_as_read_delay,
    refresh_key,
    note_newest_page,
    merge_newest_page,
  ]);

  useEffect(() => {
    if (!email_id || !error) return;

    let unsubscribe: (() => void) | null = null;
    let cancelled = false;

    void import("@/services/crypto/memory_key_store")
      .then((module) => {
        if (cancelled || module.are_keys_ready()) return;

        unsubscribe = module.on_keys_ready(() => {
          delete_preloaded_email(email_id);
          loaded_email_id_ref.current = null;
          set_error(null);
          set_refresh_key((k) => k + 1);
        });
      })
      .catch((caught) =>
        ignore_error(
          "components/email/use_email_viewer:memory_key_store",
          caught,
        ),
      );

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [email_id, error]);

  const thread_message_ids_ref = useRef<string[]>([]);

  useEffect(() => {
    thread_message_ids_ref.current = thread_messages.map(
      (message) => message.id,
    );
  }, [thread_messages]);

  useEffect(() => {
    if (!email_id) return;

    return on_pending_decrypt_retry((ids) => {
      const affected =
        ids.has(email_id) ||
        thread_message_ids_ref.current.some((id) => ids.has(id));

      if (!affected) return;
      delete_preloaded_email(email_id);
      set_refresh_key((k) => k + 1);
    });
  }, [email_id]);

  useEffect(() => {
    const handle_reactions_changed = () => {
      if (email_id) delete_preloaded_email(email_id);
      set_refresh_key((k) => k + 1);
    };

    window.addEventListener(
      MAIL_EVENTS.REACTIONS_CHANGED,
      handle_reactions_changed,
    );

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.REACTIONS_CHANGED,
        handle_reactions_changed,
      );
    };
  }, [email_id]);

  useEffect(() => {
    if (!use_refresh_listener) return;

    const handle_refresh = () => {
      set_refresh_key((k) => k + 1);
    };

    window.addEventListener(MAIL_EVENTS.REFRESH_REQUESTED, handle_refresh);

    return () => {
      window.removeEventListener(MAIL_EVENTS.REFRESH_REQUESTED, handle_refresh);
    };
  }, [use_refresh_listener]);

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
      if (
        detail.is_starred !== undefined ||
        detail.is_archived !== undefined ||
        detail.is_trashed !== undefined
      ) {
        set_email((prev) =>
          prev && prev.id === email_id
            ? {
                ...prev,
                is_starred: detail.is_starred ?? prev.is_starred,
                is_archived: detail.is_archived ?? prev.is_archived,
                is_trashed: detail.is_trashed ?? prev.is_trashed,
              }
            : prev,
        );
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

  const last_thread_fetch_ref = useRef<number>(0);
  const thread_fetch_in_flight_ref = useRef<string | null>(null);
  const open_email_id_ref = useRef<string | null>(email_id);
  const open_thread_token_ref = useRef<string | null>(null);

  useEffect(() => {
    open_email_id_ref.current = email_id;
  }, [email_id]);

  useEffect(() => {
    open_thread_token_ref.current =
      email && email.id === email_id ? (email.thread_token ?? null) : null;
  }, [email, email_id]);

  use_thread_decrypt_hold(email?.thread_token);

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
    const thread_token = email?.thread_token;

    if (!thread_token) return;
    if (preferences.conversation_grouping === false) return;

    let disposed = false;
    let refresh_timer: ReturnType<typeof setTimeout> | null = null;
    let burst_started_at: number | null = null;

    const schedule_refresh = () => {
      const now = Date.now();

      if (refresh_timer !== null) {
        clearTimeout(refresh_timer);
      }
      if (burst_started_at === null) burst_started_at = now;

      const max_wait_left = burst_started_at + THREAD_REFRESH_MAX_WAIT_MS - now;

      refresh_timer = setTimeout(
        () => {
          refresh_timer = null;
          burst_started_at = null;
          void refresh_thread(true);
        },
        Math.max(0, Math.min(THREAD_REFRESH_DEBOUNCE_MS, max_wait_left)),
      );
    };

    const refresh_thread = async (force: boolean) => {
      if (disposed) return;
      if (!has_passphrase_in_memory()) return;
      if (thread_fetch_in_flight_ref.current === thread_token) {
        if (force) schedule_refresh();

        return;
      }
      const now = Date.now();

      if (!force && now - last_thread_fetch_ref.current < 5_000) return;

      thread_fetch_in_flight_ref.current = thread_token;
      try {
        request_cache.invalidate(
          `messages/threads/${encodeURIComponent(thread_token)}/messages`,
        );
        const thread_result = await fetch_and_decrypt_thread_messages(
          thread_token,
          current_user_email || undefined,
          {
            is_trashed: !!mail_item?.is_trashed,
            is_spam: !!mail_item?.is_spam,
          },
        );

        if (thread_result.messages.length === 0) return;
        if (open_thread_token_ref.current !== thread_token) return;

        last_thread_fetch_ref.current = Date.now();
        note_newest_page(thread_result.older_cursor);
        set_thread_messages((prev) =>
          keep_unchanged_messages(
            prev,
            merge_newest_page(
              prev,
              reconcile_thread_messages(
                prev,
                thread_result.messages,
                open_email_id_ref.current ?? undefined,
              ),
            ),
          ),
        );
      } finally {
        if (thread_fetch_in_flight_ref.current === thread_token) {
          thread_fetch_in_flight_ref.current = null;
        }
      }
    };

    const maybe_revalidate = () => {
      if (document.visibilityState !== "visible") return;
      void refresh_thread(false);
    };

    const handle_email_received = () => {
      schedule_refresh();
    };

    const handle_mail_changed = () => {
      schedule_refresh();
    };

    const handle_visibility = () => {
      maybe_revalidate();
    };

    const handle_focus = () => {
      maybe_revalidate();
    };

    let last_poll_at = Date.now();

    const poll_interval = window.setInterval(() => {
      const now = Date.now();

      if (sync_client.is_connected()) {
        const last_refresh = Math.max(
          last_poll_at,
          last_thread_fetch_ref.current,
        );

        if (now - last_refresh < THREAD_LIVE_POLL_MS) return;
      }

      last_poll_at = now;
      maybe_revalidate();
    }, THREAD_POLL_INTERVAL_MS);

    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handle_email_received);
    window.addEventListener(MAIL_EVENTS.MAIL_CHANGED, handle_mail_changed);
    window.addEventListener(MAIL_EVENTS.MAIL_SOFT_REFRESH, handle_mail_changed);
    document.addEventListener("visibilitychange", handle_visibility);
    window.addEventListener("focus", handle_focus);

    return () => {
      disposed = true;
      window.clearInterval(poll_interval);
      if (refresh_timer !== null) {
        clearTimeout(refresh_timer);
        refresh_timer = null;
      }
      window.removeEventListener(
        MAIL_EVENTS.EMAIL_RECEIVED,
        handle_email_received,
      );
      window.removeEventListener(MAIL_EVENTS.MAIL_CHANGED, handle_mail_changed);
      window.removeEventListener(
        MAIL_EVENTS.MAIL_SOFT_REFRESH,
        handle_mail_changed,
      );
      document.removeEventListener("visibilitychange", handle_visibility);
      window.removeEventListener("focus", handle_focus);
    };
  }, [
    email?.thread_token,
    current_user_email,
    mail_item?.is_trashed,
    mail_item?.is_spam,
    preferences.conversation_grouping,
    note_newest_page,
    merge_newest_page,
  ]);

  useEffect(() => {
    const handle_thread_reply = async (event: Event) => {
      const custom_event = event as CustomEvent<ThreadReplySentEventDetail>;
      const detail = custom_event.detail;

      const matches_thread =
        email?.thread_token && detail.thread_token === email.thread_token;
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

        if (thread_fetch_in_flight_ref.current === detail.thread_token) {
          continue;
        }

        thread_fetch_in_flight_ref.current = detail.thread_token;
        try {
          request_cache.invalidate(
            `messages/threads/${encodeURIComponent(detail.thread_token)}/messages`,
          );
          thread_result = await fetch_and_decrypt_thread_messages(
            detail.thread_token,
            current_user_email || undefined,
            {
              is_trashed: !!mail_item?.is_trashed,
              is_spam: !!mail_item?.is_spam,
            },
          );
        } finally {
          if (thread_fetch_in_flight_ref.current === detail.thread_token) {
            thread_fetch_in_flight_ref.current = null;
          }
        }

        last_thread_fetch_ref.current = Date.now();

        if (has_new_server_message(prev_messages, thread_result.messages)) {
          break;
        }
      }

      if (!still_showing(detail.thread_token, detail.original_email_id)) {
        return;
      }

      if (thread_result.messages.length > 0) {
        set_thread_messages((prev) => {
          const merged = merge_newest_page(
            prev,
            reconcile_thread_messages(
              prev,
              thread_result.messages,
              open_email_id_ref.current ?? undefined,
            ),
          );

          return merged.map((m) =>
            m.id === detail.optimistic_id && m.is_sending
              ? { ...m, is_sending: false, send_status: "pending_server" }
              : m,
          );
        });

        set_email((prev) =>
          prev && !prev.thread_token
            ? { ...prev, thread_token: detail.thread_token }
            : prev,
        );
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
    email?.thread_token,
    email_id,
    email,
    thread_messages,
    current_user_email,
    mail_item?.is_trashed,
    mail_item?.is_spam,
    preferences.conversation_grouping,
    still_showing,
    merge_newest_page,
  ]);

  useEffect(() => {
    const handle_optimistic = (event: Event) => {
      const detail = (event as CustomEvent<ThreadReplyOptimisticEventDetail>)
        .detail;

      const matches_thread =
        email?.thread_token && detail.thread_token === email.thread_token;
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

      if (!email?.thread_token && email) {
        set_email({ ...email, thread_token: detail.thread_token });
      }

      set_thread_draft(null);
    };

    const handle_cancelled = (event: Event) => {
      const detail = (event as CustomEvent<ThreadReplyCancelledEventDetail>)
        .detail;

      const matches_thread =
        email?.thread_token && detail.thread_token === email.thread_token;

      if (!matches_thread) return;

      set_thread_messages((prev) =>
        prev.filter((msg) => msg.id !== detail.optimistic_id),
      );
    };

    const handle_undo_send = (event: Event) => {
      const { pending } = (event as CustomEvent<UndoSendEvent>).detail;

      if (!pending.optimistic_id || !pending.thread_token) return;

      const matches_thread =
        email?.thread_token && pending.thread_token === email.thread_token;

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
  }, [email?.thread_token, email_id, email, preferences.conversation_grouping]);

  const handle_thread_expand_state_change = useCallback(
    (next: ThreadExpandState) => {
      set_thread_expand_state((prev) => {
        if (
          prev.all_expanded === next.all_expanded &&
          prev.all_collapsed === next.all_collapsed &&
          prev.has_unread === next.has_unread
        ) {
          return prev;
        }

        return next;
      });
    },
    [],
  );

  const handle_draft_saved = useCallback(
    (draft: SavedReplyDraft) => {
      if (!mail_item?.id) return;

      set_thread_draft(saved_reply_draft(draft, mail_item.thread_token));
    },
    [mail_item?.id, mail_item?.thread_token],
  );

  const retry_load = useCallback(() => {
    clear_load_deadline();
    if (email_id) {
      request_cache.invalidate(`/mail/v1/messages/${email_id}`);
      delete_preloaded_email(email_id);
    }
    set_error(null);
    set_refresh_key((k) => k + 1);
  }, [email_id, clear_load_deadline]);

  useEffect(() => {
    if (!email_id || offline_id !== email_id) return;

    const handle_online = () => {
      set_error(null);
      set_refresh_key((k) => k + 1);
    };

    window.addEventListener("online", handle_online);

    return () => window.removeEventListener("online", handle_online);
  }, [email_id, offline_id]);

  const payload_unavailable = error !== null && unavailable_id === email_id;
  const decrypt_failed =
    error !== null && decrypt_failure?.id === email_id && !payload_unavailable;

  return {
    email,
    mail_item,
    is_loading,
    error,
    payload_unavailable,
    decrypt_failed,
    decrypt_failed_created_at: decrypt_failed
      ? (decrypt_failure?.created_at ?? null)
      : null,
    retry_load,
    is_offline_copy: offline_id === email_id && error === null && !!email,
    is_read,
    is_pinned,
    is_archive_loading,
    is_spam_loading,
    is_trash_loading,
    is_pin_loading,
    thread_messages,
    set_thread_messages,
    has_older_messages: older_pages.has_older_messages,
    is_loading_older: older_pages.is_loading_older,
    load_older_messages: older_pages.load_older_messages,
    is_content_current: committed_email_id === email_id,
    conversation_size: expected_conversation_size(mail_item, grouped_email_ids),
    pending_thread_count,
    was_preloaded: was_preloaded_ref.current,
    thread_sanitized: thread_sanitized_ref.current,
    current_user_email,
    current_user_name,
    is_external,
    has_recipient_key,
    has_pq_protection,
    e2e_verified: !!email?.e2e_verified,
    e2e_sender_bound: !!email?.e2e_sender_bound,
    e2e_details_sealed: !!email?.e2e_details_sealed,
    sent_encryption_scope: email?.sent_encryption_scope,
    thread_draft,
    sending_message,
    view_source_message,
    set_view_source_message,
    thread_expand_state,
    thread_list_ref,
    handle_thread_expand_state_change,
    format_email_detail,
    copy_to_clipboard: actions.copy_to_clipboard,
    handle_reply: actions.handle_reply,
    handle_forward: actions.handle_forward,
    handle_draft_saved,
    handle_edit_thread_draft: actions.handle_edit_thread_draft,
    handle_thread_draft_deleted: actions.handle_thread_draft_deleted,
    handle_read_toggle: actions.handle_read_toggle,
    handle_pin_toggle: actions.handle_pin_toggle,
    handle_archive: actions.handle_archive,
    handle_unarchive: actions.handle_unarchive,
    handle_spam: actions.handle_spam,
    handle_not_spam: actions.handle_not_spam,
    handle_trash: guarded_trash.handle_trash,
    permanent_delete_dialog: guarded_trash.permanent_delete_dialog,
    handle_print: actions.handle_print,
    handle_unsubscribe: actions.handle_unsubscribe,
    handle_per_message_reply: actions.handle_per_message_reply,
    handle_per_message_reply_all: actions.handle_per_message_reply_all,
    handle_per_message_forward: actions.handle_per_message_forward,
    handle_per_message_archive: actions.handle_per_message_archive,
    handle_per_message_trash: guarded_trash.handle_per_message_trash,
    handle_per_message_print: actions.handle_per_message_print,
    handle_per_message_view_source: actions.handle_per_message_view_source,
    handle_per_message_report_phishing:
      actions.handle_per_message_report_phishing,
    handle_per_message_spam: actions.handle_per_message_spam,
    handle_per_message_not_spam: actions.handle_per_message_not_spam,
    handle_toggle_message_read: actions.handle_toggle_message_read,
    handle_block_sender_on_alias: actions.handle_block_sender_on_alias,
    show_block_sender_on_alias: actions.show_block_sender_on_alias,
  };
}
