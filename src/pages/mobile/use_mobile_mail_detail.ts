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
import type { LanguageCode } from "@/services/translation/engine_types";
import type { DecryptedThreadMessage } from "@/types/thread";
import type { ExternalContentReport } from "@/lib/html_sanitizer";

import { quotable_source } from "@/lib/html_text";
import { clean_quoted_history_html } from "@/lib/quoted_history_clean";
import {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { swipe_nav_state } from "./mobile_mail_detail_swipe";

import { strip_aster_footers_html } from "@/lib/aster_footer_strip";
import { copy_text_or_throw } from "@/utils/copy_text";
import { is_unreadable_body } from "@/utils/undecryptable_body";
import { use_spam_confirm } from "@/components/email/use_spam_confirm";
import { use_email_dark_mode } from "@/components/email/use_email_dark_mode";
import { use_email_detail } from "@/components/email/hooks/use_email_detail";
import { use_sender_aliases } from "@/hooks/use_sender_aliases";
import { build_reply_recipient_for_message } from "@/components/email/build_reply_recipient";
import {
  build_forward_from_candidates,
  resolve_received_reply_from,
} from "@/components/email/delivery_reply_address";
import { use_email_actions } from "@/hooks/use_email_actions";
import { remove_email_from_view_cache } from "@/hooks/use_email_list";
import { use_date_format } from "@/hooks/use_date_format";
import { use_remote_content_grants } from "@/hooks/use_remote_content_grants";
import { has_remote_content_grant } from "@/lib/remote_content_grants";
import { use_should_reduce_motion } from "@/provider";
import { use_preferences } from "@/contexts/preferences_context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  is_mail_item_in_trash,
  is_thread_message_in_trash,
  permanently_delete_message_ids,
  trashed_conversation_ids,
} from "@/components/email/viewer_shared/trash_placement";
import { show_action_toast } from "@/components/toast/action_toast";
import { get_aster_footer } from "@/components/compose/compose_shared";
import { update_item_metadata } from "@/services/crypto/mail_metadata";
import { envelope_source_id } from "@/services/crypto/envelope_source";
import { emit_mail_item_updated } from "@/hooks/mail_events";
import { get_read_intent } from "@/services/read_intent";
import { current_opened_mail_scope } from "@/services/user_opened_mail";
import { resolve_menu_message } from "@/pages/mobile/menu_read_state";
import { preload_email_detail } from "@/components/email/hooks/use_email_detail";
import { haptic_impact } from "@/native/haptic_feedback";
import { use_snooze } from "@/hooks/use_snooze";
import { use_i18n } from "@/lib/i18n/context";
import { build_reply_subject } from "@/lib/reply_subject";
import {
  reply_includes_quoted_by_default,
  resolve_reply_prefix,
} from "@/lib/reply_defaults";
import {
  is_lockdown_enabled,
  LOCKDOWN_CHANGED_EVENT,
} from "@/services/lockdown_store";
import { use_auth_safe } from "@/contexts/auth_context";
import { app_locale } from "@/utils/date_format";
import { resolve_reply_references } from "@/lib/reply_references";
import { sanitize_outgoing_html } from "@/lib/html_sanitizer_compose";
import { inline_email_css } from "@/lib/forward_css_inliner";
import { quote_allowed_by_default } from "@/lib/reply_quote";
import { visible_quote_html } from "@/lib/visible_quote";
import { is_body_shown, quote_basis_for } from "@/services/quote_basis_store";
import { list_forwarded_attachment_names } from "@/services/original_attachment_names";
import { ask_quote_choice } from "@/services/quote_choice_request";
import { message_plain_view_state } from "@/components/email/plain_view";
import {
  set_plain_view_override,
  use_plain_view_override,
} from "@/components/email/plain_view_store";
import { request_translation } from "@/components/email/translation_request_store";
import { is_spam_reportable } from "@/lib/utils";
import { with_not_spam_notice } from "@/lib/not_spam_notice";

const RELEASE_EVENTS = ["touchstart", "wheel", "pointerdown", "keydown"];
const ANCHOR_HOLD_MS = 1000;

export function use_mobile_mail_detail() {
  const navigate = useNavigate();
  const leave_message = useCallback(() => {
    const history_index = (window.history.state as { idx?: number } | null)
      ?.idx;

    if (typeof history_index === "number" && history_index > 0) {
      navigate(-1);

      return;
    }
    navigate("/", { replace: true });
  }, [navigate]);
  const location = useLocation();
  const from_view = (location.state as { from_view?: string } | null)
    ?.from_view;
  const detail = use_email_detail();
  const auth = use_auth_safe();
  const account_id = auth?.current_account_id ?? "";
  const email_actions = use_email_actions();
  const { format_email_detail } = use_date_format();
  const reduce_motion = use_should_reduce_motion();
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const { request_spam, spam_confirm_dialog } = use_spam_confirm();
  const { sender_options } = use_sender_aliases();
  const own_addresses = useMemo(
    () =>
      [detail.current_user_email, ...sender_options.map((s) => s.email)].filter(
        (value): value is string => !!value,
      ),
    [detail.current_user_email, sender_options],
  );
  const [is_starred, set_is_starred] = useState<boolean | null>(null);
  const [is_pinned, set_is_pinned] = useState<boolean | null>(null);
  const [expanded_ids, set_expanded_ids] = useState<Set<string>>(new Set());
  const [read_ids, set_read_ids] = useState<Set<string>>(new Set());
  const [menu_message, set_menu_message] =
    useState<DecryptedThreadMessage | null>(null);
  const [menu_source, set_menu_source] = useState<"message" | "toolbar">(
    "message",
  );
  const [view_source_message, set_view_source_message] =
    useState<DecryptedThreadMessage | null>(null);
  const [external_content_reports, set_external_content_reports] = useState<{
    email_id: string | null;
    reports: ReadonlyMap<string, ExternalContentReport>;
  }>({ email_id: null, reports: new Map() });
  const { remote_content_grants, grant_remote_content } =
    use_remote_content_grants(detail.email_id);
  const [lockdown_active, set_lockdown_active] = useState(() =>
    is_lockdown_enabled(account_id),
  );

  useEffect(() => {
    const update = () =>
      set_lockdown_active(is_lockdown_enabled(auth?.current_account_id ?? ""));

    window.addEventListener(LOCKDOWN_CHANGED_EVENT, update);
    window.addEventListener("storage", update);

    return () => {
      window.removeEventListener(LOCKDOWN_CHANGED_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, [auth?.current_account_id]);
  const [show_toolbar_customizer, set_show_toolbar_customizer] =
    useState(false);
  const [subject_expanded, set_subject_expanded] = useState(false);
  const [show_delete_confirm, set_show_delete_confirm] = useState(false);
  const delete_target_ref = useRef<DecryptedThreadMessage | null>(null);
  const snooze_actions = use_snooze();
  const [show_snooze_sheet, set_show_snooze_sheet] = useState(false);
  const [snooze_target_id, set_snooze_target_id] = useState<string | null>(
    null,
  );
  const {
    is_dark_mode_message,
    is_dark_mode_opted_out,
    toggle_dark_mode,
    set_all_dark_mode,
    reset_dark_mode,
  } = use_email_dark_mode(preferences.force_dark_mode_emails);
  const [details_message, set_details_message] =
    useState<DecryptedThreadMessage | null>(null);

  useEffect(() => {
    const handle_back = (e: Event) => {
      if (details_message) {
        e.preventDefault();
        set_details_message(null);
      } else if (show_delete_confirm) {
        e.preventDefault();
        set_show_delete_confirm(false);
      } else if (show_snooze_sheet) {
        e.preventDefault();
        set_show_snooze_sheet(false);
        set_snooze_target_id(null);
      } else if (view_source_message) {
        e.preventDefault();
        set_view_source_message(null);
      } else if (menu_message) {
        e.preventDefault();
        set_menu_message(null);
      } else if (show_toolbar_customizer) {
        e.preventDefault();
        set_show_toolbar_customizer(false);
      }
    };

    window.addEventListener("capacitor:backbutton", handle_back);

    return () =>
      window.removeEventListener("capacitor:backbutton", handle_back);
  }, [
    menu_message,
    view_source_message,
    show_toolbar_customizer,
    show_delete_confirm,
    show_snooze_sheet,
    details_message,
  ]);

  const auto_read_ids = useRef<Set<string>>(new Set());
  const first_unread_ref = useRef<HTMLDivElement | null>(null);
  const opened_message_ref = useRef<HTMLDivElement | null>(null);
  const has_scrolled = useRef(false);
  const open_email_id_ref = useRef(detail.email_id);

  useEffect(() => {
    open_email_id_ref.current = detail.email_id;
    set_is_starred(null);
    set_is_pinned(null);
    set_subject_expanded(false);
    set_details_message(null);
    set_menu_message(null);
    set_view_source_message(null);
    reset_dark_mode();
    has_scrolled.current = false;
  }, [detail.email_id, reset_dark_mode]);
  const touch_start_ref = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const swipe_locked_ref = useRef(false);
  const scroll_ref = useRef<HTMLDivElement>(null);

  const messages = detail.thread_messages;

  const display_messages: DecryptedThreadMessage[] = useMemo(() => {
    if (messages.length > 0) return messages;
    if (!detail.email) return [];

    return [
      {
        id: detail.email.id,
        item_type: (detail.mail_item?.item_type || "received") as
          "received" | "sent" | "draft",
        sender_name: detail.email.sender,
        sender_email: detail.email.sender_email,
        display_sender_name: detail.email.display_sender_name,
        display_sender_email: detail.email.display_sender_email,
        forwarding_service: detail.email.forwarding_service,
        subject: detail.email.subject,
        body: detail.email.body || "",
        html_content: detail.email.html_content,
        body_was_encrypted: detail.email.body_was_encrypted,
        e2e_verified: detail.email.e2e_verified,
        e2e_sender_bound: detail.email.e2e_sender_bound,
        e2e_details_sealed: detail.email.e2e_details_sealed,
        timestamp: detail.email.timestamp,
        is_read: detail.email.is_read,
        is_starred: detail.email.is_starred,
        is_deleted: false,
        is_trashed: is_mail_item_in_trash(detail.mail_item),
        is_spam: detail.mail_item?.is_spam,
        is_external:
          detail.mail_item?.is_external ?? detail.email.is_external ?? true,
        system_origin:
          detail.mail_item?.system_origin ?? detail.email.system_origin,
        sender_verified_domain: detail.mail_item?.sender_verified
          ? detail.mail_item.sender_verified_domain
          : undefined,
        sender_aligned: detail.mail_item?.sender_aligned,
        spf_result: detail.mail_item?.spf_result,
        dkim_result: detail.mail_item?.dkim_result,
        dmarc_result: detail.mail_item?.dmarc_result,
        raw_headers: detail.email.raw_headers,
        envelope_source: envelope_source_id(detail.mail_item),
      },
    ];
  }, [messages, detail.email, detail.mail_item]);

  const message_ids_key = useMemo(
    () => display_messages.map((m) => m.id).join(","),
    [display_messages],
  );

  const pending_thread_count = detail.pending_thread_count;
  const pending_row_count =
    display_messages.length === 1 ? Math.min(pending_thread_count, 3) : 0;
  const shown_while_pending_ref = useRef<Set<string> | null>(null);
  const opened_offset_ref = useRef<number | null>(null);
  const merge_anchor_ref = useRef<number | null>(null);
  const held_read_ids_ref = useRef<Set<string>>(new Set());
  const release_anchor_ref = useRef<(() => void) | null>(null);
  const [anchor_request, set_anchor_request] = useState(0);

  const offset_in_scroll = useCallback((el: HTMLElement): number | null => {
    const container = scroll_ref.current;

    if (!container) return null;

    return (
      el.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop
    );
  }, []);

  useLayoutEffect(() => {
    shown_while_pending_ref.current = null;
    opened_offset_ref.current = null;
    merge_anchor_ref.current = null;
    held_read_ids_ref.current = new Set();
  }, [detail.email_id]);

  useLayoutEffect(() => {
    if (pending_thread_count === 0 || !opened_message_ref.current) return;

    opened_offset_ref.current = offset_in_scroll(opened_message_ref.current);
  });

  useLayoutEffect(() => {
    if (display_messages.length === 0) return;

    const shown_while_pending = shown_while_pending_ref.current;

    shown_while_pending_ref.current =
      pending_thread_count > 0
        ? new Set(display_messages.map((m) => m.id))
        : null;

    if (shown_while_pending) {
      const current_ids = new Set(display_messages.map((m) => m.id));
      const last = display_messages[display_messages.length - 1];
      const usual_expanded = new Set([
        last.id,
        ...display_messages
          .filter((m) => !m.is_read)
          .slice(-5)
          .map((m) => m.id),
      ]);

      held_read_ids_ref.current = new Set(
        [...held_read_ids_ref.current].filter(
          (id) => current_ids.has(id) && !usual_expanded.has(id),
        ),
      );
      set_expanded_ids((prev) => {
        const next = new Set([...prev].filter((id) => current_ids.has(id)));

        if (!shown_while_pending.has(last.id)) next.add(last.id);
        display_messages
          .filter((m) => !m.is_read)
          .slice(-5)
          .forEach((m) => {
            if (!shown_while_pending.has(m.id)) next.add(m.id);
          });

        return next;
      });
      set_read_ids((prev) => {
        const next = new Set<string>();

        display_messages.forEach((m) => {
          if (m.is_read || prev.has(m.id)) next.add(m.id);
        });

        return next;
      });
      auto_read_ids.current = new Set(
        [...auto_read_ids.current].filter((id) => current_ids.has(id)),
      );
      has_scrolled.current = true;
      merge_anchor_ref.current = opened_offset_ref.current;
      opened_offset_ref.current = null;

      return;
    }

    const new_expanded = new Set<string>();

    held_read_ids_ref.current = new Set();
    if (display_messages.length === 1) {
      new_expanded.add(display_messages[0].id);
      if (pending_thread_count > 0) {
        held_read_ids_ref.current.add(display_messages[0].id);
      }
    } else {
      new_expanded.add(display_messages[display_messages.length - 1].id);
      display_messages
        .filter((m) => !m.is_read)
        .slice(-5)
        .forEach((m) => new_expanded.add(m.id));
    }
    set_expanded_ids(new_expanded);

    const new_read = new Set<string>();

    display_messages.forEach((m) => {
      if (m.is_read) new_read.add(m.id);
    });
    set_read_ids(new_read);

    auto_read_ids.current = new Set();
  }, [message_ids_key]);

  useLayoutEffect(() => {
    if (pending_thread_count > 0) return;

    if (shown_while_pending_ref.current) {
      held_read_ids_ref.current = new Set();
      if (opened_offset_ref.current !== null) {
        merge_anchor_ref.current = opened_offset_ref.current;
        set_anchor_request((n) => n + 1);
      }
    }
    shown_while_pending_ref.current = null;
    opened_offset_ref.current = null;
  }, [pending_thread_count]);

  useLayoutEffect(() => {
    const previous_offset = merge_anchor_ref.current;
    const anchor = opened_message_ref.current;
    const container = scroll_ref.current;

    merge_anchor_ref.current = null;
    if (previous_offset === null || !anchor || !container) return;

    const screen_top = previous_offset - container.scrollTop;
    let last_set_top = container.scrollTop;
    let observer: ResizeObserver | null = null;
    let release_timer: number | null = null;
    const moved_elsewhere = () =>
      Math.abs(container.scrollTop - last_set_top) >= 1;
    const release = () => {
      observer?.disconnect();
      observer = null;
      if (release_timer !== null) window.clearTimeout(release_timer);
      release_timer = null;
      container.removeEventListener("scroll", on_scroll);
      for (const type of RELEASE_EVENTS) {
        container.removeEventListener(type, release);
      }
      if (release_anchor_ref.current === release) {
        release_anchor_ref.current = null;
      }
    };
    const hold = () => {
      if (moved_elsewhere()) {
        release();

        return;
      }

      const offset = offset_in_scroll(anchor);

      if (offset === null) return;

      const target = offset - screen_top;

      if (Math.abs(target - container.scrollTop) >= 1) {
        container.scrollTop = target;
      }
      last_set_top = container.scrollTop;
    };
    const on_scroll = () => {
      if (moved_elsewhere()) release();
    };

    hold();

    if (typeof ResizeObserver === "undefined") return;

    observer = new ResizeObserver(hold);
    for (const child of Array.from(container.children)) {
      observer.observe(child);
    }
    container.addEventListener("scroll", on_scroll, { passive: true });
    for (const type of RELEASE_EVENTS) {
      container.addEventListener(type, release, { passive: true });
    }
    release_timer = window.setTimeout(release, ANCHOR_HOLD_MS);
    release_anchor_ref.current = release;

    return release;
  }, [expanded_ids, detail.email_id, offset_in_scroll, anchor_request]);

  const mark_message_read = useCallback(
    (msg: DecryptedThreadMessage) => {
      if (read_ids.has(msg.id)) return;

      set_read_ids((prev) => {
        const next = new Set(prev);

        next.add(msg.id);

        return next;
      });

      const owned = get_read_intent(msg.id) !== true;
      const scope = current_opened_mail_scope();

      if (owned) {
        emit_mail_item_updated({ id: msg.id, is_read: true });
      }

      update_item_metadata(
        msg.id,
        {
          encrypted_metadata: msg.encrypted_metadata,
          metadata_nonce: msg.metadata_nonce,
        },
        { is_read: true },
      ).then((result) => {
        if (scope !== current_opened_mail_scope()) return;
        if (!result.success) {
          set_read_ids((prev) => {
            const next = new Set(prev);

            next.delete(msg.id);

            return next;
          });
          if (owned) {
            emit_mail_item_updated({ id: msg.id, is_read: false });
          }
        } else {
          if (!owned) return;
          emit_mail_item_updated({
            id: msg.id,
            is_read: true,
            encrypted_metadata: result.encrypted?.encrypted_metadata,
            metadata_nonce: result.encrypted?.metadata_nonce,
          });
        }
      });
    },
    [read_ids],
  );

  const mark_message_read_ref = useRef(mark_message_read);
  const auto_read_timeouts = useRef<number[]>([]);

  mark_message_read_ref.current = mark_message_read;

  useEffect(
    () => () => {
      auto_read_timeouts.current.forEach((id) => window.clearTimeout(id));
      auto_read_timeouts.current = [];
    },
    [detail.email_id],
  );

  const auto_mark_message_read = useCallback(
    (msg: DecryptedThreadMessage) => {
      const delay = preferences.mark_as_read_delay;

      if (delay === "immediate") {
        mark_message_read(msg);

        return;
      }

      auto_read_timeouts.current.push(
        window.setTimeout(
          () => mark_message_read_ref.current(msg),
          delay === "1_second" ? 1000 : 3000,
        ),
      );
    },
    [mark_message_read, preferences.mark_as_read_delay],
  );

  useEffect(() => {
    if (preferences.mark_as_read_delay === "never") return;

    display_messages.forEach((msg) => {
      const is_unread = !msg.is_read && !read_ids.has(msg.id);

      if (
        expanded_ids.has(msg.id) &&
        is_unread &&
        !auto_read_ids.current.has(msg.id) &&
        !held_read_ids_ref.current.has(msg.id)
      ) {
        auto_read_ids.current.add(msg.id);
        auto_mark_message_read(msg);
      }
    });
  }, [expanded_ids, message_ids_key, pending_thread_count]);

  const live_menu_message = useMemo(
    () => resolve_menu_message(menu_message, display_messages, read_ids),
    [menu_message, display_messages, read_ids],
  );

  const first_unread_id = useMemo(() => {
    const unread = display_messages.find(
      (m) => !m.is_read && !read_ids.has(m.id),
    );

    return unread?.id ?? null;
  }, [display_messages, read_ids]);

  useEffect(() => {
    if (has_scrolled.current) return;
    if (!first_unread_ref.current) return;
    has_scrolled.current = true;
    requestAnimationFrame(() => {
      const el = first_unread_ref.current;
      const container = scroll_ref.current;

      if (!el || !container) return;

      const el_top = el.getBoundingClientRect().top;
      const container_top = container.getBoundingClientRect().top;

      if (el_top - container_top < container.clientHeight / 2) return;

      release_anchor_ref.current?.();
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [first_unread_id]);

  const handle_back = useCallback(() => {
    leave_message();
  }, [leave_message]);

  const handle_toggle_expand = useCallback(
    (msg: DecryptedThreadMessage) => {
      const is_expanding = !expanded_ids.has(msg.id);

      set_expanded_ids((prev) => {
        const next = new Set(prev);

        if (next.has(msg.id)) {
          next.delete(msg.id);
        } else {
          next.add(msg.id);
        }

        return next;
      });

      if (is_expanding && !read_ids.has(msg.id)) {
        auto_read_ids.current.add(msg.id);
        mark_message_read(msg);
      }
    },
    [expanded_ids, read_ids, mark_message_read],
  );

  const handle_toggle_star = useCallback(async () => {
    if (detail.email) {
      haptic_impact("light");
      const current = is_starred ?? detail.email.is_starred;
      const acted_id = detail.email.id;

      set_is_starred(!current);
      const succeeded = await email_actions.toggle_star(detail.email as never);

      if (!succeeded) {
        if (open_email_id_ref.current === acted_id) set_is_starred(current);
        show_toast(t("common.failed_to_update"), "error");
      }
    }
  }, [detail.email, email_actions, is_starred, t]);

  const handle_toggle_pin = useCallback(async () => {
    if (detail.email) {
      haptic_impact("light");
      const current = is_pinned ?? detail.email.is_pinned ?? false;
      const acted_id = detail.email.id;

      set_is_pinned(!current);
      set_menu_message(null);
      const succeeded = await email_actions.toggle_pin(detail.email as never);

      if (!succeeded) {
        if (open_email_id_ref.current === acted_id) set_is_pinned(current);
        show_toast(t("common.failed_to_update"), "error");
      }
    }
  }, [detail.email, email_actions, is_pinned, t]);

  const action_in_flight = useRef(false);

  const advance_after_action = useCallback(() => {
    const destination = detail.get_next_email_destination();

    action_in_flight.current = false;
    if (open_email_id_ref.current !== detail.email_id) return;
    if (destination === "/") {
      leave_message();
    } else {
      navigate(destination, { replace: true });
    }
  }, [detail, leave_message, navigate]);

  const is_archived =
    detail.mail_item?.is_archived === true ||
    detail.mail_item?.metadata?.is_archived === true ||
    from_view === "archive";

  const is_trashed = detail.mail_item
    ? is_mail_item_in_trash(detail.mail_item)
    : from_view === "trash";

  const handle_archive = useCallback(async () => {
    if (action_in_flight.current || !detail.email) return;
    action_in_flight.current = true;
    haptic_impact("light");
    const archived = is_archived
      ? await email_actions.unarchive_email(detail.email as never)
      : await email_actions.archive_email(detail.email as never);

    if (!archived) {
      action_in_flight.current = false;
      show_toast(t("common.failed_to_archive_emails"), "error");

      return;
    }

    remove_email_from_view_cache(detail.email.id);
    advance_after_action();
  }, [detail.email, email_actions, advance_after_action, is_archived, t]);

  const perform_delete = useCallback(async () => {
    if (action_in_flight.current || !detail.email) return;
    action_in_flight.current = true;
    haptic_impact("light");
    const deleted = is_trashed
      ? await email_actions.permanently_delete(detail.email as never)
      : await email_actions.delete_email(detail.email as never);

    if (deleted && is_trashed) {
      const sibling_ids = trashed_conversation_ids(
        detail.email.id,
        detail.mail_item,
        detail.thread_messages,
      ).filter((id) => id !== detail.email?.id);

      if (sibling_ids.length > 0) {
        await permanently_delete_message_ids(sibling_ids);
      }
    }

    if (!deleted) {
      action_in_flight.current = false;
      show_toast(
        is_trashed
          ? t("common.failed_to_permanently_delete")
          : t("common.failed_to_delete_emails"),
        "error",
      );

      return;
    }

    remove_email_from_view_cache(detail.email.id);
    advance_after_action();
  }, [
    detail.email,
    detail.mail_item,
    detail.thread_messages,
    email_actions,
    advance_after_action,
    is_trashed,
    t,
  ]);

  const perform_message_delete = useCallback(
    async (message: DecryptedThreadMessage) => {
      if (message.id === detail.email?.id) {
        await perform_delete();

        return;
      }
      haptic_impact("light");
      const deleted = await permanently_delete_message_ids([message.id]);

      show_toast(
        deleted
          ? t("common.email_permanently_deleted")
          : t("common.failed_to_permanently_delete"),
        deleted ? "success" : "error",
      );
    },
    [detail.email?.id, perform_delete, t],
  );

  const handle_delete = useCallback(() => {
    if (action_in_flight.current || !detail.email) return;
    if (is_trashed) {
      delete_target_ref.current = null;
      set_show_delete_confirm(true);

      return;
    }
    void perform_delete();
  }, [detail.email, is_trashed, perform_delete]);

  const confirm_permanent_delete = useCallback(() => {
    const target = delete_target_ref.current;

    delete_target_ref.current = null;
    set_show_delete_confirm(false);
    void (target ? perform_message_delete(target) : perform_delete());
  }, [perform_delete, perform_message_delete]);

  const handle_spam = useCallback(async () => {
    if (action_in_flight.current || !detail.email) return;
    action_in_flight.current = true;
    haptic_impact("light");
    const marked = await email_actions.mark_as_spam(detail.email as never);

    if (!marked) {
      action_in_flight.current = false;
      show_toast(t("common.failed_to_mark_as_spam"), "error");

      return;
    }

    remove_email_from_view_cache(detail.email.id);
    action_in_flight.current = false;
    if (open_email_id_ref.current !== detail.email.id) return;
    leave_message();
  }, [detail.email, email_actions, leave_message, t]);

  const handle_not_spam = useCallback(async () => {
    if (action_in_flight.current || !detail.email) return;
    const target = detail.email;

    action_in_flight.current = true;
    haptic_impact("light");
    const ok = await email_actions.unmark_spam(target as never);

    if (!ok) {
      action_in_flight.current = false;
      show_toast(t("common.failed_to_move_email"), "error");

      return;
    }

    remove_email_from_view_cache(target.id);
    action_in_flight.current = false;
    if (open_email_id_ref.current === target.id) leave_message();
    show_action_toast({
      message: with_not_spam_notice(t, t("common.marked_as_not_spam")),
      action_type: "not_spam",
      email_ids: [target.id],
      on_undo: !is_spam_reportable(target)
        ? undefined
        : async () => {
            await email_actions.mark_as_spam(target as never);
            emit_mail_item_updated({ id: target.id, is_spam: true });
          },
    });
  }, [detail.email, email_actions, leave_message, t]);

  const handle_print = useCallback(() => {
    if (menu_message) {
      detail.handle_per_message_print(menu_message);
    }
    set_menu_message(null);
  }, [detail, menu_message]);

  const reply_targets = useCallback(
    (msg: DecryptedThreadMessage, mode: "reply" | "reply_all") => {
      const { recipient_email } = build_reply_recipient_for_message(
        msg,
        own_addresses.length > 0 ? own_addresses : undefined,
      );
      const to = [recipient_email];
      const cc: string[] = [];

      if (mode === "reply_all") {
        const seen = new Set(
          [recipient_email, msg.sender_email, ...own_addresses]
            .filter(Boolean)
            .map((value) => value.toLowerCase()),
        );

        const collect = (
          entries: { email: string }[] | undefined,
          target: string[],
        ) => {
          entries?.forEach((r) => {
            const normalized = r.email?.toLowerCase();

            if (!normalized || seen.has(normalized)) {
              return;
            }

            seen.add(normalized);
            target.push(r.email);
          });
        };

        collect(msg.to_recipients, to);
        collect(msg.cc_recipients, cc);
      }

      return { to, cc };
    },
    [own_addresses],
  );

  const open_compose = useCallback(
    (
      msg: DecryptedThreadMessage,
      mode: "reply" | "reply_all" | "forward",
      quote_form: "full" | "visible" | "none",
    ) => {
      const subject = msg.subject || "";
      const source = quotable_source(msg);
      const is_unavailable = is_unreadable_body(source);
      const body = is_unavailable ? "" : source;
      const escape_html = (text: string): string =>
        text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const quote_header =
        mode === "forward"
          ? escape_html(t("common.forwarded_message_header"))
          : t("mail.reply_quote_header", {
              date: new Date(msg.timestamp).toLocaleString(app_locale()),
              name: `${escape_html(
                msg.display_sender_name || msg.sender_name,
              )} &lt;${escape_html(msg.sender_email)}&gt;`,
            });
      const source_html = strip_aster_footers_html(
        mode === "forward" ? body : clean_quoted_history_html(body),
      );
      const quote_html =
        quote_form === "full"
          ? sanitize_outgoing_html(inline_email_css(source_html))
          : quote_form === "visible"
            ? visible_quote_html(source_html)
            : "";
      const include_quoted =
        mode === "forward" || (quote_form !== "none" && !is_unavailable);
      const quoted = include_quoted
        ? `<br><br><div class="aster_quote"><div class="aster_quote_attr">${quote_header}</div><blockquote class="aster_quote_body" style="margin:0 0 0 0.8ex;border-left:1px solid #ccc;padding-left:1ex">${quote_html}</blockquote></div>`
        : "";

      if (is_unavailable && quote_form !== "none") {
        show_toast(t("common.unable_to_decrypt"), "error");
      }

      const rfc_message_id = resolve_reply_references(
        msg,
        detail.thread_messages,
      );
      const message_with_footer =
        get_aster_footer(t, preferences.show_aster_branding) + quoted;
      const thread_token = detail.mail_item?.thread_token;
      const from_email =
        msg.item_type === "sent"
          ? msg.sender_email
          : resolve_received_reply_from(
              {
                routing_token:
                  msg.routing_token ??
                  (msg.id === detail.mail_item?.id
                    ? detail.mail_item?.routing_token
                    : undefined),
                raw_headers: msg.raw_headers,
                to_emails: (msg.to_recipients ?? []).map((r) => r.email),
                cc_emails: (msg.cc_recipients ?? []).map((r) => r.email),
              },
              own_addresses,
            );
      const routing_token =
        msg.routing_token ??
        (msg.id === detail.mail_item?.id
          ? detail.mail_item?.routing_token
          : undefined);
      const thread_addresses = build_forward_from_candidates({
        is_own_message: msg.item_type === "sent",
        sender_email: msg.sender_email,
        routing_token,
        raw_headers: msg.raw_headers,
        to_emails: (msg.to_recipients ?? []).map((r) => r.email),
        cc_emails: (msg.cc_recipients ?? []).map((r) => r.email),
      });

      if (mode === "forward") {
        window.dispatchEvent(
          new CustomEvent("aster:mobile-compose", {
            detail: {
              to_recipients: [],
              cc_recipients: [],
              bcc_recipients: [],
              subject: subject.startsWith(t("mail.forward_subject_prefix"))
                ? subject
                : `${t("mail.forward_subject_prefix")} ${subject}`,
              message: message_with_footer,
              draft_type: "forward",
              forward_from_id: msg.id,
              withhold_forward_attachments: quote_form === "none",
              is_quote_choice_made: true,
              thread_token,
              from_email,
              thread_addresses,
            },
          }),
        );
      } else {
        const { to, cc } = reply_targets(msg, mode);

        window.dispatchEvent(
          new CustomEvent("aster:mobile-compose", {
            detail: {
              to_recipients: to,
              cc_recipients: cc,
              bcc_recipients: [],
              subject: build_reply_subject(
                subject,
                resolve_reply_prefix(t("mail.reply_subject_prefix")),
              ),
              message: message_with_footer,
              draft_type: "reply",
              reply_to_id: msg.id,
              is_quote_choice_made: true,
              rfc_message_id,
              thread_token,
              from_email,
              thread_addresses,
            },
          }),
        );
      }
    },
    [
      t,
      own_addresses,
      reply_targets,
      detail.mail_item?.thread_token,
      detail.mail_item?.id,
      detail.mail_item?.routing_token,
      detail.thread_messages,
      preferences.show_aster_branding,
    ],
  );

  const dispatch_compose = useCallback(
    (msg: DecryptedThreadMessage, mode: "reply" | "reply_all" | "forward") => {
      if (mode !== "forward" && !reply_includes_quoted_by_default()) {
        open_compose(msg, mode, "none");

        return;
      }

      if (mode !== "forward" && is_unreadable_body(quotable_source(msg))) {
        open_compose(msg, mode, "visible");

        return;
      }

      const basis = quote_basis_for(msg.id);

      if (basis.kind === "open") {
        open_compose(msg, mode, "full");

        return;
      }

      if (mode !== "forward") {
        const { to, cc } = reply_targets(msg, mode);

        if (
          quote_allowed_by_default({
            basis,
            body_shown: is_body_shown(msg.id),
            recipients: [...to, ...cc],
            own_addresses,
          })
        ) {
          open_compose(msg, mode, "visible");

          return;
        }
      }

      void ask_quote_choice(
        "text",
        mode === "forward"
          ? list_forwarded_attachment_names(msg.id)
          : undefined,
      ).then((choice) => {
        if (choice === "cancel") return;
        open_compose(msg, mode, choice === "include" ? "visible" : "none");
      });
    },
    [open_compose, reply_targets, own_addresses],
  );

  const handle_toggle_dark_mode = useCallback(() => {
    if (menu_message) {
      toggle_dark_mode(menu_message.id);
    }
    set_menu_message(null);
  }, [menu_message, toggle_dark_mode]);

  const handle_toggle_all_dark_mode = useCallback(() => {
    const all_active =
      display_messages.length > 0 &&
      display_messages.every((m) => is_dark_mode_message(m.id));

    set_all_dark_mode(
      display_messages.map((m) => m.id),
      !all_active,
    );
    set_menu_message(null);
  }, [display_messages, is_dark_mode_message, set_all_dark_mode]);

  const handle_view_source = useCallback(() => {
    if (menu_message) {
      set_view_source_message(menu_message);
    }
    set_menu_message(null);
  }, [menu_message]);

  const menu_plain_view_override = use_plain_view_override(
    menu_message?.id ?? "",
  );
  const menu_plain_view = useMemo(
    () =>
      menu_message
        ? message_plain_view_state(
            menu_message,
            preferences.prefer_plain_text === true,
            menu_plain_view_override,
          )
        : { available: false, active: false },
    [menu_message, preferences.prefer_plain_text, menu_plain_view_override],
  );

  const handle_toggle_plain_view = useCallback(() => {
    if (menu_message) {
      set_plain_view_override(menu_message.id, !menu_plain_view.active);
    }
    set_menu_message(null);
  }, [menu_message, menu_plain_view.active]);

  const handle_translate = useCallback((id: string, language: LanguageCode) => {
    set_expanded_ids((prev) => new Set(prev).add(id));
    request_translation(id, language);
  }, []);

  const handle_report_phishing = useCallback(() => {
    if (menu_message) {
      const target = menu_message;

      request_spam(
        () => detail.handle_per_message_report_phishing(target),
        target.is_spam === true,
      );
    }
    set_menu_message(null);
  }, [detail, menu_message, request_spam]);

  const handle_menu_archive = useCallback(() => {
    haptic_impact("light");
    if (menu_message) {
      detail.handle_per_message_archive(menu_message);
    }
    set_menu_message(null);
  }, [detail, menu_message]);

  const handle_menu_trash = useCallback(() => {
    haptic_impact("light");
    if (
      menu_message &&
      is_thread_message_in_trash(
        menu_message,
        detail.email?.id,
        detail.mail_item,
      )
    ) {
      delete_target_ref.current = menu_message;
      set_show_delete_confirm(true);
    } else if (menu_message) {
      detail.handle_per_message_trash(menu_message);
    }
    set_menu_message(null);
  }, [detail, menu_message]);

  const handle_menu_reply = useCallback(() => {
    if (menu_message) {
      dispatch_compose(menu_message, "reply");
    }
    set_menu_message(null);
  }, [menu_message, dispatch_compose]);

  const handle_menu_reply_all = useCallback(() => {
    if (menu_message) {
      dispatch_compose(menu_message, "reply_all");
    }
    set_menu_message(null);
  }, [menu_message, dispatch_compose]);

  const handle_menu_forward = useCallback(() => {
    if (menu_message) {
      dispatch_compose(menu_message, "forward");
    }
    set_menu_message(null);
  }, [menu_message, dispatch_compose]);

  const handle_copy_message_id = useCallback(() => {
    if (menu_message) {
      copy_text_or_throw(menu_message.id)
        .then(() => {
          show_toast(detail.t("common.message_id_copied"), "success");
        })
        .catch(() => show_toast(detail.t("common.failed_to_copy"), "error"));
    }
    set_menu_message(null);
  }, [detail, menu_message]);

  const handle_snooze = useCallback(
    async (snoozed_until: Date) => {
      if (!snooze_target_id) return;
      const target = snooze_target_id;

      set_show_snooze_sheet(false);
      set_snooze_target_id(null);
      try {
        await snooze_actions.snooze(target, snoozed_until);
        show_toast(t("common.email_snoozed"), "success");
        if (open_email_id_ref.current === target) leave_message();
      } catch {
        show_toast(t("errors.failed_to_snooze"), "error");
      }
    },
    [snooze_target_id, snooze_actions, leave_message, t],
  );

  const handle_unsnooze = useCallback(
    async (id: string) => {
      set_menu_message(null);
      try {
        await snooze_actions.unsnooze_mail(id);
        show_toast(t("common.email_unsnoozed"), "success");
        if (open_email_id_ref.current === id) leave_message();
      } catch {
        show_toast(t("errors.failed_to_unsnooze_email"), "error");
      }
    },
    [snooze_actions, leave_message, t],
  );

  const open_email_id = detail.email_id ?? null;

  const record_external_content_report = useCallback(
    (report: ExternalContentReport, message_id: string) => {
      set_external_content_reports((prev) => {
        const same_email = prev.email_id === open_email_id;

        if (same_email && prev.reports.get(message_id) === report) return prev;

        const reports = new Map(same_email ? prev.reports : []);

        reports.set(message_id, report);

        return { email_id: open_email_id, reports };
      });
    },
    [open_email_id],
  );

  const [offered_image_domains, set_offered_image_domains] = useState<
    ReadonlyMap<string, string>
  >(new Map());
  const record_image_domain_offer = useCallback(
    (domain: string | null, message_id: string) => {
      set_offered_image_domains((prev) => {
        if ((prev.get(message_id) ?? null) === domain) return prev;

        const next = new Map(prev);

        if (domain) next.set(message_id, domain);
        else next.delete(message_id);

        return next;
      });
    },
    [],
  );

  const handle_load_external_content = useCallback(
    (message_id: string) => {
      grant_remote_content(message_id, ["image", "font", "css"]);
    },
    [grant_remote_content],
  );

  const pending_external_content_report = useCallback(
    (message_id: string): ExternalContentReport | null => {
      if (external_content_reports.email_id !== open_email_id) return null;
      if (has_remote_content_grant(remote_content_grants, message_id)) {
        return null;
      }

      return external_content_reports.reports.get(message_id) ?? null;
    },
    [external_content_reports, open_email_id, remote_content_grants],
  );

  const handle_touch_start = useCallback((e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touch_start_ref.current = null;

      return;
    }
    swipe_locked_ref.current = false;
    touch_start_ref.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
    };
  }, []);

  const handle_touch_move = useCallback((e: React.TouchEvent) => {
    if (!touch_start_ref.current || swipe_locked_ref.current) return;
    const touch = e.touches[0];
    const abs_dx = Math.abs(touch.clientX - touch_start_ref.current.x);
    const abs_dy = Math.abs(touch.clientY - touch_start_ref.current.y);

    if (abs_dy > 10 && abs_dy > abs_dx * 0.5) {
      swipe_locked_ref.current = true;
    }
  }, []);

  const handle_touch_end = useCallback(
    (e: React.TouchEvent) => {
      if (!touch_start_ref.current || swipe_locked_ref.current) {
        touch_start_ref.current = null;

        return;
      }
      const touch = e.changedTouches[0];
      const dx = touch.clientX - touch_start_ref.current.x;
      const abs_dx = Math.abs(dx);
      const abs_dy = Math.abs(touch.clientY - touch_start_ref.current.y);
      const elapsed = Date.now() - touch_start_ref.current.time;

      touch_start_ref.current = null;

      const valid_flick = abs_dx >= 80 && abs_dx > abs_dy * 2 && elapsed < 350;
      const can_go =
        (dx > 0 && detail.can_go_newer) || (dx < 0 && detail.can_go_older);

      if (valid_flick && can_go && scroll_ref.current) {
        swipe_nav_state.direction = dx > 0 ? "right" : "left";
        const dir = dx > 0 ? 1 : -1;

        scroll_ref.current.style.transition =
          "transform 0.15s ease-out, opacity 0.12s ease-out";
        scroll_ref.current.style.transform = `translateX(${dir * window.innerWidth * 0.4}px)`;
        scroll_ref.current.style.opacity = "0";
        haptic_impact("light");
        setTimeout(() => {
          if (dx > 0) detail.handle_go_newer();
          else detail.handle_go_older();
        }, 120);
      }
    },
    [
      detail.can_go_newer,
      detail.can_go_older,
      detail.handle_go_newer,
      detail.handle_go_older,
    ],
  );

  useEffect(() => {
    if (detail.is_loading || !detail.email) return;
    const user_email = detail.current_user_email;
    const grouping = detail.preferences.conversation_grouping !== false;

    if (detail.can_go_newer && !detail.preferences.low_network_mode) {
      preload_email_detail(
        detail.email_list[detail.current_email_index - 1],
        user_email,
        false,
        grouping,
      );
    }
    if (detail.can_go_older && !detail.preferences.low_network_mode) {
      preload_email_detail(
        detail.email_list[detail.current_email_index + 1],
        user_email,
        false,
        grouping,
      );
    }
  }, [
    detail.is_loading,
    detail.email,
    detail.can_go_newer,
    detail.can_go_older,
    detail.email_list,
    detail.current_email_index,
    detail.current_user_email,
    detail.preferences.conversation_grouping,
    detail.preferences.low_network_mode,
  ]);

  const get_last_message = useCallback(() => {
    if (!detail.email) return null;

    return (
      messages[messages.length - 1] ?? {
        id: detail.email.id,
        item_type: "received" as const,
        sender_name: detail.email.sender,
        sender_email: detail.email.sender_email,
        display_sender_name: detail.email.display_sender_name,
        display_sender_email: detail.email.display_sender_email,
        forwarding_service: detail.email.forwarding_service,
        subject: detail.email.subject,
        body: detail.email.body,
        timestamp: detail.email.timestamp,
        is_read: detail.email.is_read,
        is_starred: detail.email.is_starred,
        is_deleted: false,
        is_external:
          detail.mail_item?.is_external ?? detail.email.is_external ?? true,
        system_origin:
          detail.mail_item?.system_origin ?? detail.email.system_origin,
        sender_verified_domain: detail.mail_item?.sender_verified
          ? detail.mail_item.sender_verified_domain
          : undefined,
        sender_aligned: detail.mail_item?.sender_aligned,
        spf_result: detail.mail_item?.spf_result,
        dkim_result: detail.mail_item?.dkim_result,
        dmarc_result: detail.mail_item?.dmarc_result,
        raw_headers: detail.email.raw_headers,
      }
    );
  }, [detail, messages]);

  return {
    detail,
    format_email_detail,
    reduce_motion,
    t,
    preferences,
    update_preference,
    request_spam,
    spam_confirm_dialog,
    is_starred,
    is_pinned,
    expanded_ids,
    menu_message,
    set_menu_message,
    menu_source,
    set_menu_source,
    view_source_message,
    set_view_source_message,
    pending_external_content_report,
    record_external_content_report,
    offered_image_domains,
    record_image_domain_offer,
    remote_content_grants,
    lockdown_active,
    show_toolbar_customizer,
    set_show_toolbar_customizer,
    subject_expanded,
    set_subject_expanded,
    show_delete_confirm,
    set_show_delete_confirm,
    confirm_permanent_delete,
    show_snooze_sheet,
    set_show_snooze_sheet,
    set_snooze_target_id,
    details_message,
    set_details_message,
    first_unread_ref,
    opened_message_ref,
    scroll_ref,
    display_messages,
    live_menu_message,
    pending_thread_count,
    pending_row_count,
    first_unread_id,
    handle_back,
    handle_toggle_expand,
    handle_toggle_star,
    handle_toggle_pin,
    is_archived,
    is_trashed,
    handle_archive,
    handle_delete,
    handle_spam,
    handle_not_spam,
    handle_print,
    dispatch_compose,
    is_dark_mode_message,
    is_dark_mode_opted_out,
    handle_toggle_dark_mode,
    handle_toggle_all_dark_mode,
    handle_view_source,
    menu_plain_view,
    handle_toggle_plain_view,
    handle_translate,
    handle_report_phishing,
    handle_menu_archive,
    handle_menu_trash,
    handle_menu_reply,
    handle_menu_reply_all,
    handle_menu_forward,
    handle_copy_message_id,
    handle_snooze,
    handle_unsnooze,
    handle_load_external_content,
    handle_touch_start,
    handle_touch_move,
    handle_touch_end,
    get_last_message,
  };
}
