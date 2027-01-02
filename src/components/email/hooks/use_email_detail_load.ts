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
import type { ExternalContentReport } from "@/lib/html_sanitizer";

import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";

import { expected_conversation_size } from "@/lib/alias_sender_match";
import { get_email_username } from "@/lib/utils";
import { extract_reply_to } from "@/utils/reply_to";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";
import {
  is_ghost_email,
  looks_like_unregistered_ghost_email,
} from "@/stores/ghost_alias_store";
import { get_recipient_hint } from "@/stores/recipient_hint_store";
import { get_mail_item } from "@/services/api/mail";
import { is_offline_load_failure } from "@/components/email/hooks/offline_reopen";
import {
  is_missing_mail_item,
  is_retryable_item_failure,
} from "@/lib/stale_open_email";
import {
  fetch_and_decrypt_thread_messages,
  fetch_and_decrypt_virtual_group,
} from "@/services/thread_service";
import { attach_reactions, start_reactions } from "@/services/reaction_preload";
import { update_item_metadata } from "@/services/crypto/mail_metadata";
import {
  get_draft,
  get_draft_by_thread,
  type DraftWithContent,
} from "@/services/api/multi_drafts";
import { build_list_preview } from "@/utils/preview_text";
import {
  process_envelope_body,
  build_preview_text,
  build_single_thread_message,
} from "@/components/email/shared/build_email_from_envelope";
import { use_auth } from "@/contexts/auth_context";
import {
  get_vault_from_memory,
  wait_for_keys_ready,
  are_keys_ready,
} from "@/services/crypto/memory_key_store";
import { use_folders } from "@/hooks/use_folders";
import { is_folder_unlocked } from "@/hooks/use_protected_folder";
import { use_close_when_folder_locked } from "@/hooks/use_folder_unlock_state";
import {
  has_protected_folders,
  request_folder_unlock,
} from "@/services/locked_folders";
import { adjust_stats_unread } from "@/hooks/use_mail_stats";
import { get_read_intent } from "@/services/read_intent";
import {
  current_opened_mail_scope,
  on_user_opened_mail,
  revert_user_opened_mail,
} from "@/services/user_opened_mail";
import { read_clears_conversation } from "@/hooks/unread_read_delta";
import {
  conversation_marked_unread,
  mark_conversation_read,
} from "@/hooks/mark_conversation_read";
import { use_document_title } from "@/hooks/use_document_title";
import { use_date_format } from "@/hooks/use_date_format";
import { use_preferences } from "@/contexts/preferences_context";
import {
  emit_mail_item_updated,
  MAIL_EVENTS,
  on_mail_event,
} from "@/hooks/mail_events";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import { decrypt_mail_metadata } from "@/services/crypto/mail_metadata";
import { use_i18n } from "@/lib/i18n/context";
import { use_compose_manager } from "@/components/compose/compose_manager";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";
import {
  arm_load_deadline,
  PRELOAD_CLAIM_WAIT_MS,
  settle_within,
  VIEWER_AUTO_RETRY_DELAYS_MS,
} from "@/services/load_deadline";
import { use_message_open_priority } from "@/components/email/hooks/use_message_open_priority";
import {
  claim_in_flight_preload,
  is_preloaded_email_fresh,
  peek_preloaded_email,
  preload_email_detail,
} from "@/components/email/hooks/preload_cache";
import {
  await_opened_preload,
  pending_after_opened,
} from "@/components/email/hooks/preload_opened";
import { request_cache } from "@/services/api/request_cache";
import { api_client } from "@/services/api/client";
import { use_email_detail_actions } from "@/components/email/hooks/email_detail_actions";
import { prefetch_attachment_meta } from "@/services/attachment_meta_cache";
import { prefetch_attachment_previews } from "@/services/attachment_preview_cache";
import { ignore_error } from "@/lib/ignore_error";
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
import {
  with_item_read_intent,
  with_message_read,
  with_read_intents,
} from "@/components/email/hooks/detail_read_state";
import { use_thread_decrypt_hold } from "@/hooks/use_thread_decrypt_hold";
import { envelope_shows_attachment } from "@/lib/embedded_images";
import {
  claim_auto_read,
  is_read_ticket_current,
  peek_read_ticket,
} from "@/services/read_intent";

export function use_email_detail_load() {
  const { t } = use_i18n();
  const { email_id } = useParams();
  const navigate = useNavigate();
  const { vault, user } = use_auth();
  const { state: folders_state } = use_folders();
  const { format_email_popup } = use_date_format();
  const { preferences, update_preference, save_now } = use_preferences();
  const mark_as_read_delay_ref = useRef(preferences.mark_as_read_delay);

  mark_as_read_delay_ref.current = preferences.mark_as_read_delay;
  const mark_as_read_timeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (mark_as_read_timeout.current !== null) {
        window.clearTimeout(mark_as_read_timeout.current);
        mark_as_read_timeout.current = null;
      }
    };
  }, [email_id]);
  const has_loaded_once = useRef(false);
  const tracked_email_id = useRef<string | undefined>(undefined);
  const auto_retries_ref = useRef(0);
  const auto_retry_timer_ref = useRef<
    ReturnType<typeof setTimeout> | undefined
  >(undefined);
  const expired_seq_ref = useRef(0);
  const fetch_email_ref = useRef<() => Promise<void>>(async () => {});
  const load_seq_ref = useRef(0);
  const [mail_item, set_mail_item] = useState<
    import("@/services/api/mail").MailItem | null
  >(null);

  use_thread_decrypt_hold(mail_item?.thread_token);

  const [email, set_email] = useState<
    import("@/components/email/hooks/email_detail_types").DecryptedEmail | null
  >(null);
  const shown_email_id_ref = useRef<string | null>(null);

  shown_email_id_ref.current = email?.id ?? null;
  const [is_loading, set_is_loading] = useState(true);
  const is_loading_ref = useRef(true);

  useEffect(() => {
    is_loading_ref.current = is_loading;
  }, [is_loading]);
  const [error, set_error] = useState<string | null>(null);
  const [offline_id, set_offline_id] = useState<string | null>(null);
  const [is_sender_dropdown_open, set_is_sender_dropdown_open] =
    useState(false);
  const [is_block_sender_modal_open, set_is_block_sender_modal_open] =
    useState(false);
  const [is_archive_confirm_open, set_is_archive_confirm_open] =
    useState(false);
  const [is_trash_confirm_open, set_is_trash_confirm_open] = useState(false);
  const [is_forward_modal_open, set_is_forward_modal_open] = useState(false);
  const [is_settings_open, set_is_settings_open] = useState(false);
  const [settings_section, set_settings_section] = useState<string | undefined>(
    undefined,
  );
  const {
    instances: compose_instances,
    open_compose,
    close_compose,
    toggle_minimize,
  } = use_compose_manager();
  const auto_advance = preferences.auto_advance;
  const [email_list, set_email_list] = useState<string[]>(() => {
    try {
      const stored = sessionStorage.getItem("astermail_email_nav");

      if (stored) {
        const parsed = JSON.parse(stored);

        return parsed.email_ids || [];
      }
    } catch (caught) {
      ignore_error(
        "components/email/hooks/use_email_detail_load:use_email_detail_load",
        caught,
      );
    }

    return [];
  });
  const [stored_grouped_email_ids] = useState<string[] | undefined>(() => {
    try {
      const stored = sessionStorage.getItem("astermail_email_nav");

      if (stored) {
        const parsed = JSON.parse(stored);

        return parsed.grouped_email_ids;
      }
    } catch (caught) {
      ignore_error(
        "components/email/hooks/use_email_detail_load:use_email_detail_load",
        caught,
      );
    }

    return undefined;
  });
  const [is_archive_loading, set_is_archive_loading] = useState(false);
  const [is_trash_loading, set_is_trash_loading] = useState(false);
  const [is_mobile_sidebar_open, set_is_mobile_sidebar_open] = useState(false);
  const [thread_messages, set_thread_messages] = useState<
    DecryptedThreadMessage[]
  >([]);
  const swept_threads_ref = useRef<Set<string>>(new Set());
  const [thread_truncated, set_thread_truncated] = useState(false);
  const [pending_thread_count, set_pending_thread_count] = useState(0);

  use_message_open_priority(email_id, is_loading || pending_thread_count > 0);
  const [thread_draft, set_thread_draft] = useState<DraftWithContent | null>(
    null,
  );
  const [current_user_email, set_current_user_email] = useState("");
  const [thread_ghost_email, set_thread_ghost_email] = useState<
    string | undefined
  >();
  const [is_reply_modal_open, set_is_reply_modal_open] = useState(false);
  const [reply_modal_data, set_reply_modal_data] = useState<
    import("@/components/email/hooks/email_detail_types").ReplyModalData | null
  >(null);
  const [view_source_message, set_view_source_message] =
    useState<DecryptedThreadMessage | null>(null);
  const [forward_target, set_forward_target] =
    useState<DecryptedThreadMessage | null>(null);
  const [tracking_report, set_tracking_report] =
    useState<ExternalContentReport | null>(null);

  use_close_when_folder_locked(mail_item, () => {
    set_mail_item(null);
    set_email(null);
    set_thread_messages([]);
    set_thread_draft(null);
    set_error(t("common.email_in_locked_folder"));
    set_is_loading(false);
  });

  const handle_external_content_detected = useCallback(
    (report: ExternalContentReport) => {
      set_tracking_report((prev) => {
        if (!prev) return report;

        return {
          has_remote_images: prev.has_remote_images || report.has_remote_images,
          has_remote_fonts: prev.has_remote_fonts || report.has_remote_fonts,
          has_remote_css: prev.has_remote_css || report.has_remote_css,
          has_tracking_pixels:
            prev.has_tracking_pixels || report.has_tracking_pixels,
          blocked_count: prev.blocked_count + report.blocked_count,
          blocked_items: [...prev.blocked_items, ...report.blocked_items],
          cleaned_links: [...prev.cleaned_links, ...report.cleaned_links],
        };
      });
    },
    [],
  );

  use_document_title({ email_subject: email?.subject });

  useEffect(() => {
    const prune = (detail: { ids: string[] }) => {
      const removed = new Set(detail.ids);

      set_email_list((prev) => {
        const next = prev.filter((id) => !removed.has(id));

        if (next.length === prev.length) return prev;
        try {
          const stored = sessionStorage.getItem("astermail_email_nav");
          const parsed = stored ? JSON.parse(stored) : {};

          sessionStorage.setItem(
            "astermail_email_nav",
            JSON.stringify({ ...parsed, email_ids: next }),
          );
        } catch (caught) {
          ignore_error(
            "components/email/hooks/use_email_detail_load:use_email_detail_load",
            caught,
          );
        }

        return next;
      });
    };
    const off_local = on_mail_event(MAIL_EVENTS.MAIL_ITEMS_REMOVED, prune);
    const off_remote = on_mail_event(
      MAIL_EVENTS.MAIL_REMOTE_ITEMS_REMOVED,
      prune,
    );

    return () => {
      off_local();
      off_remote();
    };
  }, []);

  const is_popup_window =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("popup") === "1";
  const email_path = useCallback(
    (id: string) =>
      is_popup_window
        ? `/email/${encodeURIComponent(id)}?popup=1`
        : `/email/${id}`,
    [is_popup_window],
  );
  const navigate_from_detail = useCallback(
    (destination: string | number) => {
      if (typeof destination === "number") {
        navigate(destination);

        return;
      }
      if (is_popup_window && destination === "/") {
        window.close();

        return;
      }
      navigate(destination);
    },
    [navigate, is_popup_window],
  );
  const leave_missing_email = useCallback(() => {
    if (is_popup_window) {
      window.close();

      return;
    }
    navigate("/", { replace: true });
  }, [navigate, is_popup_window]);
  const leave_failed_email = useCallback(() => {
    if (is_popup_window) {
      window.close();

      return;
    }

    const history_index = (window.history.state as { idx?: number } | null)
      ?.idx;

    if (typeof history_index === "number" && history_index > 0) {
      navigate(-1);

      return;
    }
    navigate("/", { replace: true });
  }, [navigate, is_popup_window]);
  const leave_missing_email_ref = useRef(leave_missing_email);

  leave_missing_email_ref.current = leave_missing_email;

  const current_email_index = useMemo(() => {
    if (!email_id || email_list.length === 0) return -1;

    return email_list.indexOf(email_id);
  }, [email_id, email_list]);

  const can_go_newer = current_email_index > 0;
  const can_go_older =
    current_email_index !== -1 && current_email_index < email_list.length - 1;

  const handle_go_newer = useCallback(() => {
    if (can_go_newer) {
      navigate(email_path(email_list[current_email_index - 1]), {
        replace: true,
      });
    }
  }, [can_go_newer, current_email_index, email_list, navigate, email_path]);

  const handle_go_older = useCallback(() => {
    if (can_go_older) {
      navigate(email_path(email_list[current_email_index + 1]), {
        replace: true,
      });
    }
  }, [can_go_older, current_email_index, email_list, navigate, email_path]);

  const get_next_email_destination = useCallback(() => {
    if (!email_id || current_email_index === -1) return "/";

    if (auto_advance === "Go to next message") {
      if (can_go_older) {
        return email_path(email_list[current_email_index + 1]);
      }

      return "/";
    } else if (auto_advance === "Go to previous message") {
      if (can_go_newer) {
        return email_path(email_list[current_email_index - 1]);
      }

      return "/";
    }

    return "/";
  }, [
    email_id,
    current_email_index,
    email_list,
    auto_advance,
    can_go_newer,
    can_go_older,
    email_path,
  ]);

  useEffect(() => {
    if (thread_messages.length === 0) return;

    void prefetch_attachment_meta(
      thread_messages
        .filter((message) => message.is_sending !== true)
        .map((message) => message.id),
    );
  }, [thread_messages]);

  useEffect(() => {
    if (thread_messages.length === 0 || !current_user_email) {
      set_thread_ghost_email(undefined);

      return;
    }

    let latest_sent: DecryptedThreadMessage | null = null;

    for (const m of thread_messages) {
      if (m.item_type !== "sent") continue;
      if (
        !latest_sent ||
        new Date(m.timestamp).getTime() >
          new Date(latest_sent.timestamp).getTime()
      ) {
        latest_sent = m;
      }
    }

    if (!latest_sent) {
      set_thread_ghost_email(undefined);

      return;
    }

    const sender = latest_sent.sender_email.toLowerCase();

    if (is_ghost_email(sender) || looks_like_unregistered_ghost_email(sender)) {
      set_thread_ghost_email(sender);
    } else {
      set_thread_ghost_email(undefined);
    }
  }, [thread_messages, current_user_email]);

  const toggle_mobile_sidebar = useCallback(() => {
    set_is_mobile_sidebar_open((prev) => !prev);
  }, []);

  const [email_read_override, set_email_read_override] = useState<{
    id: string;
    is_read: boolean;
  } | null>(null);

  useEffect(() => {
    set_email_read_override(null);
  }, [email_id]);

  useEffect(
    () =>
      on_mail_event(MAIL_EVENTS.MAIL_ITEM_UPDATED, (detail) => {
        if (!detail || detail.is_read === undefined) return;
        const next_read = detail.is_read;

        set_thread_messages((prev) =>
          with_message_read(prev, detail.id, next_read),
        );
        set_email_read_override({ id: detail.id, is_read: next_read });
      }),
    [],
  );

  const opened_read_intent = useCallback(
    (id: string) => (get_read_intent(id) === true ? true : undefined),
    [],
  );

  const read_thread_messages = useMemo(
    () => with_read_intents(thread_messages, opened_read_intent),
    [thread_messages, opened_read_intent],
  );

  const read_email = useMemo(() => {
    if (email && email_read_override?.id === email.id) {
      return email.is_read === email_read_override.is_read
        ? email
        : { ...email, is_read: email_read_override.is_read };
    }

    return with_item_read_intent(email, opened_read_intent);
  }, [email, email_read_override, opened_read_intent]);

  const actions = use_email_detail_actions({
    email_id,
    mail_item,
    email: read_email,
    thread_messages: read_thread_messages,
    thread_ghost_email,
    is_archive_loading,
    is_trash_loading,
    set_is_archive_loading,
    set_is_archive_confirm_open,
    set_is_trash_loading,
    set_is_trash_confirm_open,
    set_thread_messages,
    set_reply_modal_data,
    set_is_reply_modal_open,
    set_is_forward_modal_open,
    set_forward_target,
    set_view_source_message,
    get_next_email_destination,
    navigate: navigate_from_detail,
    t,
    preferences_default_reply_behavior: preferences.default_reply_behavior,
    confirm_before_permanent_delete:
      preferences.confirm_before_permanent_delete,
  });

  useEffect(() => {
    if (!mail_item || mail_item.item_type !== "received") return;
    if (mark_as_read_delay_ref.current === "never") return;
    if (preferences.conversation_grouping === false) return;

    const thread_token = mail_item.thread_token;

    if (!thread_token) return;
    if (!email || !email.is_read) return;
    if (!thread_messages.some((message) => !message.is_read)) return;
    if (swept_threads_ref.current.has(thread_token)) return;
    if (
      conversation_marked_unread(thread_token, [
        mail_item.id,
        ...thread_messages.map((message) => message.id),
      ])
    ) {
      return;
    }

    swept_threads_ref.current.add(thread_token);
    adjust_stats_unread(-1);
    mark_conversation_read({
      thread_token,
      thread_message_count: mail_item.thread_message_count,
      grouped_count: stored_grouped_email_ids?.length,
      conversation_grouping: preferences.conversation_grouping,
    });
  }, [
    mail_item,
    email,
    thread_messages,
    preferences.conversation_grouping,
    stored_grouped_email_ids,
  ]);

  const load_email = useCallback(async () => {
    if (!email_id) {
      set_is_loading(false);

      return;
    }

    const my_seq = ++load_seq_ref.current;
    const is_stale = () => load_seq_ref.current !== my_seq;

    clearTimeout(auto_retry_timer_ref.current);
    set_error(null);

    const is_new_open = tracked_email_id.current !== email_id;

    if (is_new_open) {
      auto_retries_ref.current = 0;
    }

    const opens_message = is_new_open || auto_retries_ref.current > 0;
    const shows_nothing = () =>
      is_new_open || shown_email_id_ref.current !== email_id;
    const note_loaded = () => {
      auto_retries_ref.current = 0;
      set_error(null);
    };
    const schedule_auto_retry = (): boolean => {
      const retry_delay = VIEWER_AUTO_RETRY_DELAYS_MS[auto_retries_ref.current];

      if (
        retry_delay === undefined ||
        !shows_nothing() ||
        expired_seq_ref.current === my_seq ||
        navigator.onLine === false
      ) {
        return false;
      }
      auto_retries_ref.current += 1;
      auto_retry_timer_ref.current = setTimeout(() => {
        if (!is_stale()) void fetch_email_ref.current();
      }, retry_delay);

      return true;
    };
    const fail_load = (message: string, is_retryable: boolean) => {
      if (is_retryable && schedule_auto_retry()) return;

      if (opens_message) revert_user_opened_mail(email_id);
      auto_retries_ref.current = 0;
      if (shows_nothing()) set_error(message);
      set_is_loading(false);
    };

    if (is_new_open) {
      tracked_email_id.current = email_id;
      on_user_opened_mail(email_id, {
        delay: mark_as_read_delay_ref.current,
        conversation_grouping: preferences.conversation_grouping,
      });
      set_email(null);
      set_thread_messages([]);
      set_pending_thread_count(0);
      set_tracking_report(null);
      set_thread_truncated(false);
      set_is_loading(true);
    }

    const in_flight = claim_in_flight_preload(email_id);

    if (in_flight) {
      const groups_conversations = preferences.conversation_grouping !== false;
      const opened = is_new_open
        ? await Promise.race([
            await_opened_preload(email_id, groups_conversations, user?.email),
            settle_within(in_flight, PRELOAD_CLAIM_WAIT_MS, () => undefined),
          ])
        : null;

      if (is_stale()) return;

      if (opened) {
        note_loaded();
        set_mail_item(opened.mail_item);
        set_email(opened.email);
        set_thread_messages(opened.thread_messages);
        set_pending_thread_count(pending_after_opened(opened));
        set_current_user_email(opened.current_user_email);
        set_is_loading(false);
        has_loaded_once.current = true;
      }

      await settle_within(in_flight, PRELOAD_CLAIM_WAIT_MS, () => undefined);
    }

    const cached = peek_preloaded_email(email_id, user?.email);
    const current_grouping = preferences.conversation_grouping !== false;

    if (cached && cached.conversation_grouping === current_grouping) {
      if (is_stale()) return;
      note_loaded();
      set_mail_item(cached.mail_item);
      set_email(cached.email);
      set_thread_messages((prev) =>
        keep_readable_bodies(prev, cached.thread_messages),
      );
      set_pending_thread_count(0);
      set_thread_draft(cached.thread_draft);
      set_current_user_email(cached.current_user_email);
      set_is_loading(false);
      set_offline_id(is_offline_load_failure(null) ? email_id : null);
      has_loaded_once.current = true;

      const item = cached.mail_item;
      const is_sent_type =
        item.item_type === "sent" || item.item_type === "draft";
      const should_auto_mark_read =
        !cached.email.is_read &&
        (is_sent_type ||
          (item.item_type === "received" &&
            mark_as_read_delay_ref.current !== "never"));

      if (should_auto_mark_read) {
        const is_received = item.item_type === "received";
        const armed_read_ticket = peek_read_ticket(email_id);
        const mark_read = () => {
          const read_ticket = claim_auto_read(email_id, armed_read_ticket);

          if (read_ticket === null) return;
          const conversation_options = {
            thread_token: item.thread_token,
            thread_message_count: item.thread_message_count,
            grouped_count: stored_grouped_email_ids?.length,
            conversation_grouping: preferences.conversation_grouping,
            acted_id: email_id,
          };
          const owned = get_read_intent(email_id) !== true;
          const scope = current_opened_mail_scope();
          const clears_conversation =
            owned && read_clears_conversation(conversation_options);

          if (is_received && item.thread_token) {
            swept_threads_ref.current.add(item.thread_token);
          }
          if (is_received && clears_conversation) {
            adjust_stats_unread(-1);
          }
          if (owned) {
            emit_mail_item_updated({ id: email_id, is_read: true });
          }
          update_item_metadata(
            email_id,
            {
              encrypted_metadata: item.encrypted_metadata,
              metadata_nonce: item.metadata_nonce,
              metadata_version: item.metadata_version,
            },
            { is_read: true },
          ).then((result) => {
            if (scope !== current_opened_mail_scope()) return;
            if (!is_read_ticket_current(email_id, read_ticket)) return;
            if (result.success) {
              if (!owned) return;
              emit_mail_item_updated({
                id: email_id,
                is_read: true,
                encrypted_metadata: result.encrypted?.encrypted_metadata,
                metadata_nonce: result.encrypted?.metadata_nonce,
              });
              if (is_received) {
                mark_conversation_read(conversation_options);
              }
            } else {
              if (owned) {
                emit_mail_item_updated({ id: email_id, is_read: false });
              }
              if (is_received && item.thread_token) {
                swept_threads_ref.current.delete(item.thread_token);
              }
              if (is_received && clears_conversation) {
                adjust_stats_unread(1);
              }
            }
          });
        };

        if (is_sent_type || mark_as_read_delay_ref.current === "immediate") {
          mark_read();
        } else {
          const delay_ms =
            mark_as_read_delay_ref.current === "1_second" ? 1000 : 3000;

          if (mark_as_read_timeout.current !== null) {
            window.clearTimeout(mark_as_read_timeout.current);
          }
          mark_as_read_timeout.current = window.setTimeout(mark_read, delay_ms);
        }
      }

      if (!is_preloaded_email_fresh(cached)) {
        const revalidate_id = email_id;

        if (cached.mail_item.thread_token) {
          request_cache.invalidate(
            `messages/threads/${encodeURIComponent(cached.mail_item.thread_token)}/messages`,
          );
        }

        preload_email_detail(
          revalidate_id,
          user?.email,
          true,
          preferences.conversation_grouping,
        )
          .then(() => {
            if (is_stale()) return;

            const fresh = peek_preloaded_email(revalidate_id, user?.email);

            if (fresh) {
              set_mail_item(fresh.mail_item);
              set_email(fresh.email);
              set_thread_messages((prev) =>
                keep_readable_bodies(prev, fresh.thread_messages),
              );
              set_thread_draft(fresh.thread_draft);
            }
          })
          .catch((caught) =>
            ignore_error(
              "components/email/hooks/use_email_detail_load:mark_read",
              caught,
            ),
          );
      }

      return;
    }

    const is_first_load = !has_loaded_once.current;

    if (is_first_load) {
      set_is_loading(true);
      set_tracking_report(null);
    }

    const response = await get_mail_item(email_id);

    if (is_stale()) return;

    if (response.error) {
      const current_vault = get_vault_from_memory();

      if (current_vault) {
        const draft_response = await get_draft(email_id, current_vault);

        if (is_stale()) return;

        if (draft_response.data) {
          const recipients =
            draft_response.data.content.to_recipients.join(", ") ||
            t("common.no_recipients");
          const decrypted: import("@/components/email/hooks/email_detail_types").DecryptedEmail =
            {
              id: draft_response.data.id,
              sender: recipients,
              sender_email: draft_response.data.content.to_recipients[0] || "",
              subject:
                draft_response.data.content.subject || t("mail.no_subject"),
              preview: build_list_preview(draft_response.data.content.message),
              timestamp: format_email_popup(
                new Date(draft_response.data.updated_at),
              ),
              is_read: true,
              is_starred: false,
              has_attachment: false,
              thread_count: 1,
              body: draft_response.data.content.message,
              to: draft_response.data.content.to_recipients.map((email) => ({
                email,
              })),
              cc:
                draft_response.data.content.cc_recipients?.map((email) => ({
                  email,
                })) || [],
              bcc:
                draft_response.data.content.bcc_recipients?.map((email) => ({
                  email,
                })) || [],
              replies: [],
              attachments: [],
              labels: ["Draft"],
            };

          note_loaded();
          set_email(decrypted);
          has_loaded_once.current = true;

          if (is_stale()) return;

          set_is_loading(false);

          return;
        }
      }

      if (
        (response.code === "NOT_FOUND" || response.code === "FORBIDDEN") &&
        has_protected_folders()
      ) {
        request_folder_unlock();

        if (is_stale()) return;

        if (opens_message) revert_user_opened_mail(email_id);

        set_error(t("common.email_in_locked_folder"));
        set_is_loading(false);

        return;
      }

      if (is_stale()) return;

      if (is_missing_mail_item(response)) {
        if (is_new_open && schedule_auto_retry()) return;
        if (opens_message) revert_user_opened_mail(email_id);
        set_is_loading(false);
        leave_missing_email_ref.current();

        return;
      }

      set_offline_id(is_offline_load_failure(response) ? email_id : null);
      fail_load(response.error, is_retryable_item_failure(response));

      return;
    }

    if (response.data) {
      set_offline_id(null);
      if (response.data.folders && response.data.folders.length > 0) {
        for (const mail_folder of response.data.folders) {
          const folder = folders_state.folders.find(
            (f) => f.folder_token === mail_folder.token,
          );

          if (
            folder &&
            folder.is_password_protected &&
            folder.password_set &&
            !is_folder_unlocked(folder.id)
          ) {
            request_folder_unlock(mail_folder.token);

            if (is_stale()) return;

            if (opens_message) revert_user_opened_mail(email_id);

            set_error(t("common.email_in_locked_folder"));
            set_is_loading(false);

            return;
          }
        }
      }

      if (response.data.payload_unavailable === true) {
        fail_load(t("common.message_temporarily_unavailable"), true);

        return;
      }

      set_mail_item(response.data);
      const early_reactions = start_reactions(
        response.data.reactions,
        user?.email,
      );

      const thread_token = response.data.thread_token;
      const should_load_thread =
        preferences.conversation_grouping !== false && !!thread_token;
      const thread_partial = create_thread_partial_relay();
      const thread_options = {
        is_trashed: !!response.data.is_trashed,
        is_spam: !!response.data.is_spam,
        limit: preferences.low_network_mode ? 4 : undefined,
        on_partial: thread_partial.report,
      };
      const request_thread = () =>
        fetch_and_decrypt_thread_messages(
          thread_token!,
          user?.email,
          thread_options,
        )
          .then((result) =>
            result.thread_data || result.messages.length > 0 ? result : null,
          )
          .catch((caught) => {
            ignore_error(
              "components/email/hooks/use_email_detail_load:thread_messages",
              caught,
            );

            return null;
          });
      const early_thread_request =
        should_load_thread && are_keys_ready() ? request_thread() : null;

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
      }

      const is_sent_type =
        response.data.item_type === "sent" ||
        response.data.item_type === "draft";
      const is_read_on_server =
        response.data.is_read ?? decrypted_metadata?.is_read ?? false;
      const should_auto_mark_read =
        !is_read_on_server &&
        (is_sent_type ||
          (response.data.item_type === "received" &&
            mark_as_read_delay_ref.current !== "never"));

      if (should_auto_mark_read) {
        const mail_data = response.data;
        const is_received = response.data.item_type === "received";
        const armed_read_ticket = peek_read_ticket(email_id);
        const mark_read = () => {
          const read_ticket = claim_auto_read(email_id, armed_read_ticket);

          if (read_ticket === null) return;
          const conversation_options = {
            thread_token: mail_data.thread_token,
            thread_message_count: mail_data.thread_message_count,
            grouped_count: stored_grouped_email_ids?.length,
            conversation_grouping: preferences.conversation_grouping,
            acted_id: email_id,
          };
          const owned = get_read_intent(email_id) !== true;
          const scope = current_opened_mail_scope();
          const clears_conversation =
            owned && read_clears_conversation(conversation_options);

          if (is_received && mail_data.thread_token) {
            swept_threads_ref.current.add(mail_data.thread_token);
          }
          if (is_received && clears_conversation) {
            adjust_stats_unread(-1);
          }
          if (owned) {
            emit_mail_item_updated({ id: email_id, is_read: true });
          }
          update_item_metadata(
            email_id,
            {
              encrypted_metadata: mail_data.encrypted_metadata,
              metadata_nonce: mail_data.metadata_nonce,
              metadata_version: mail_data.metadata_version,
            },
            { is_read: true },
          ).then((result) => {
            if (scope !== current_opened_mail_scope()) return;
            if (!is_read_ticket_current(email_id, read_ticket)) return;
            if (result.success) {
              if (!owned) return;
              emit_mail_item_updated({
                id: email_id,
                is_read: true,
                encrypted_metadata: result.encrypted?.encrypted_metadata,
                metadata_nonce: result.encrypted?.metadata_nonce,
              });
              if (is_received) {
                mark_conversation_read(conversation_options);
              }
            } else {
              if (owned) {
                emit_mail_item_updated({ id: email_id, is_read: false });
              }
              if (is_received && mail_data.thread_token) {
                swept_threads_ref.current.delete(mail_data.thread_token);
              }
              if (is_received && clears_conversation) {
                adjust_stats_unread(1);
              }
            }
          });
        };

        if (is_sent_type || mark_as_read_delay_ref.current === "immediate") {
          mark_read();
        } else {
          const delay_ms =
            mark_as_read_delay_ref.current === "1_second" ? 1000 : 3000;

          if (mark_as_read_timeout.current !== null) {
            window.clearTimeout(mark_as_read_timeout.current);
          }
          mark_as_read_timeout.current = window.setTimeout(mark_read, delay_ms);
        }
      }

      const envelope =
        response.data.encrypted_envelope && response.data.envelope_nonce != null
          ? await decrypt_mail_envelope(
              response.data.encrypted_envelope,
              response.data.envelope_nonce,
              response.data.id,
            )
          : null;

      let attachment_meta_ready: Promise<void> = Promise.resolve();

      if (!envelope) {
        attachment_meta_ready = prefetch_attachment_meta([email_id]);
      }

      if (envelope) {
        const {
          body_text,
          safe_html,
          unsubscribe_info,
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

        attachment_meta_ready = prefetch_attachment_meta([email_id]);
        void prefetch_attachment_previews(email_id);

        const decrypted: import("@/components/email/hooks/email_detail_types").DecryptedEmail =
          {
            id: response.data.id,
            sender:
              envelope.from.name || get_email_username(envelope.from.email),
            sender_email: envelope.from.email,
            ...(resolve_forwarding_display(
              envelope.from,
              envelope.raw_headers,
              response.data,
            ) ?? {}),
            raw_headers: envelope.raw_headers,
            subject: envelope.subject || t("mail.no_subject"),
            preview: build_preview_text(body_text, safe_html),
            timestamp: format_email_popup(
              new Date(envelope.sent_at || response.data.created_at),
            ),
            is_read: is_read_on_server,
            is_starred: decrypted_metadata?.is_starred ?? false,
            has_attachment: envelope_shows_attachment(
              decrypted_metadata?.has_attachments,
              envelope,
            ),
            thread_count: 1,
            body: body_text,
            html_content: safe_html,
            to: envelope.to?.length
              ? envelope.to
              : get_recipient_hint(email_id).map((e) => ({ email: e })),
            cc: envelope.cc || [],
            bcc: envelope.bcc || [],
            replies: [],
            attachments: [],
            labels: [],
            unsubscribe_info,
            e2e_verified,
            e2e_sender_bound,
            e2e_details_sealed,
            body_was_encrypted,
            sent_encryption_scope,
            reply_to: (() => {
              const parsed = extract_reply_to(envelope.raw_headers);

              return parsed
                ? { name: parsed.name, email: parsed.email }
                : undefined;
            })(),
          };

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

        const reactions_ready =
          early_reactions ??
          start_reactions(single_message.reactions, user?.email);

        await attach_reactions(single_message, reactions_ready);

        if (is_stale()) return;
        note_loaded();
        set_email(decrypted);

        if (should_load_thread) {
          const shows_opened_first = is_new_open || is_first_load;

          if (shows_opened_first) {
            set_thread_messages([single_message]);
            set_thread_truncated(false);
            set_pending_thread_count(
              Math.max(0, (response.data.thread_message_count ?? 1) - 1),
            );
            if (user?.email) {
              set_current_user_email(user.email);
            }
            await attachment_meta_ready;

            if (is_stale()) return;
            has_loaded_once.current = true;
            set_is_loading(false);
            thread_partial.attach((progress) => {
              if (is_stale()) return;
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
            request_thread());

          thread_partial.detach();

          if (is_stale()) return;
          if (thread_result && thread_result.messages.length > 0) {
            set_thread_messages((prev) =>
              keep_unchanged_messages(
                prev,
                shows_opened_first
                  ? merge_loaded_thread(
                      prev,
                      thread_result.messages,
                      single_message,
                    )
                  : keep_readable_bodies(prev, thread_result.messages),
              ),
            );
            set_thread_truncated(thread_result.truncated);
          } else {
            set_thread_messages((prev) =>
              prev.length > 0 ? prev : [single_message],
            );
          }
          set_pending_thread_count(0);
        } else if (
          preferences.conversation_grouping !== false &&
          stored_grouped_email_ids &&
          stored_grouped_email_ids.length > 1 &&
          stored_grouped_email_ids.includes(email_id)
        ) {
          set_thread_messages((prev) =>
            prev.length === 0 ? [single_message] : prev,
          );
          void attachment_meta_ready.then(() => {
            if (!is_stale()) set_is_loading(false);
          });

          const group_messages = await fetch_and_decrypt_virtual_group(
            stored_grouped_email_ids,
            user?.email,
          ).catch((caught) => {
            ignore_error(
              "components/email/hooks/use_email_detail_load:virtual_group",
              caught,
            );

            return null;
          });

          if (is_stale()) return;
          if (group_messages && group_messages.length > 0) {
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
        } else {
          set_thread_messages((prev) =>
            keep_readable_bodies(prev, [single_message]),
          );
        }

        const painted_reactions = single_message.reactions;

        void reactions_ready?.then((reactions) => {
          if (is_stale() || reactions === painted_reactions) return;
          set_thread_messages((prev) =>
            prev.map((message) =>
              message.id === single_message.id &&
              message.reactions === painted_reactions
                ? { ...message, reactions }
                : message,
            ),
          );
        });

        if (user?.email) {
          set_current_user_email(user.email);
        }

        if (response.data.thread_token) {
          try {
            if (!are_keys_ready()) {
              await wait_for_keys_ready();
            }

            const current_vault = get_vault_from_memory();

            if (current_vault && !is_stale()) {
              const draft_result = await get_draft_by_thread(
                response.data.thread_token,
                current_vault,
              );

              if (draft_result.data && !is_stale()) {
                set_thread_draft(draft_result.data);
              }
            }
          } catch (caught) {
            ignore_error(
              "components/email/hooks/use_email_detail_load:thread_draft",
              caught,
            );
          }
        }
      }

      if (!envelope && is_first_load) {
        if (is_stale()) return;

        fail_load(
          t("common.something_went_wrong_try_again"),
          !are_keys_ready(),
        );

        return;
      }

      await attachment_meta_ready;

      if (is_stale()) return;

      has_loaded_once.current = true;

      if (is_stale()) return;

      set_is_loading(false);
    } else {
      has_loaded_once.current = true;

      if (is_stale()) return;

      set_is_loading(false);
    }
  }, [
    email_id,
    folders_state.folders,
    user?.id,
    user?.email,
    preferences.low_network_mode,
    preferences.conversation_grouping,
    t,
  ]);

  const fetch_email = useCallback(async () => {
    const pending = load_email();
    const my_seq = load_seq_ref.current;
    let is_settled = false;
    let disarm_load_deadline = () => {};

    void api_client.wait_until_requests_flow().then(() => {
      if (is_settled || load_seq_ref.current !== my_seq) return;
      disarm_load_deadline = arm_load_deadline(() => {
        if (load_seq_ref.current !== my_seq) return;
        if (has_loaded_once.current || !is_loading_ref.current) return;
        expired_seq_ref.current = my_seq;
        set_error(t("common.failed_to_load_email"));
        set_is_loading(false);
      });
    });

    try {
      await pending;
    } catch (caught) {
      ignore_error(
        "components/email/hooks/use_email_detail_load:fetch_email",
        caught,
      );

      if (load_seq_ref.current !== my_seq) return;

      if (!has_loaded_once.current) {
        set_error(
          is_crypto_module_load_error(caught)
            ? t("errors.crypto_module_unavailable")
            : t("common.something_went_wrong_try_again"),
        );
      }
      set_is_loading(false);
    } finally {
      is_settled = true;
      disarm_load_deadline();
    }

    if (load_seq_ref.current === my_seq) set_pending_thread_count(0);
  }, [load_email, t]);

  fetch_email_ref.current = fetch_email;

  useEffect(() => () => clearTimeout(auto_retry_timer_ref.current), []);

  const retry_load = useCallback(() => {
    tracked_email_id.current = undefined;
    void fetch_email_ref.current();
  }, []);

  useEffect(() => {
    if (!email_id || offline_id !== email_id) return;

    const handle_online = () => {
      void fetch_email();
    };

    window.addEventListener("online", handle_online);

    return () => window.removeEventListener("online", handle_online);
  }, [email_id, offline_id, fetch_email]);

  return {
    t,
    email_id,
    navigate,
    vault,
    user,
    preferences,
    update_preference,
    save_now,
    mail_item,
    email: read_email,
    is_loading,
    error,
    is_offline_copy: !!email_id && offline_id === email_id && !error && !!email,
    is_sender_dropdown_open,
    set_is_sender_dropdown_open,
    is_block_sender_modal_open,
    set_is_block_sender_modal_open,
    is_archive_confirm_open,
    set_is_archive_confirm_open,
    is_trash_confirm_open,
    set_is_trash_confirm_open,
    is_forward_modal_open,
    set_is_forward_modal_open,
    is_settings_open,
    set_is_settings_open,
    settings_section,
    set_settings_section,
    compose_instances,
    open_compose,
    close_compose,
    toggle_minimize,
    auto_advance,
    email_list,
    is_archive_loading,
    is_trash_loading,
    is_mobile_sidebar_open,
    thread_messages: read_thread_messages,
    set_thread_messages,
    thread_truncated,
    set_thread_truncated,
    conversation_size: expected_conversation_size(
      mail_item,
      stored_grouped_email_ids,
    ),
    pending_thread_count,
    thread_draft,
    set_thread_draft,
    current_user_email,
    thread_ghost_email,
    is_reply_modal_open,
    set_is_reply_modal_open,
    reply_modal_data,
    set_reply_modal_data,
    view_source_message,
    set_view_source_message,
    forward_target,
    set_forward_target,
    tracking_report,
    handle_external_content_detected,
    current_email_index,
    can_go_newer,
    can_go_older,
    handle_go_newer,
    handle_go_older,
    get_next_email_destination,
    toggle_mobile_sidebar,
    actions,
    fetch_email,
    retry_load:
      error === t("common.email_in_locked_folder") ? undefined : retry_load,
    leave_failed_email,
  };
}
