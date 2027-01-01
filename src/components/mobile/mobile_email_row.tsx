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
import type { CarriedDraftFields } from "@/services/draft_send_options";
import type { TranslationKey } from "@/lib/i18n";
import type { MobileActionSheetItem } from "@aster/ui";

import { memo, useRef, useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { StarIcon as StarOutlineIcon } from "@/components/icons/theme_icons";
import {
  FaceSmileIcon,
  StarIcon as StarSolidIcon,
  PaperClipIcon,
  InboxIcon,
  ClipboardDocumentIcon,
  DocumentDuplicateIcon,
} from "@heroicons/react/24/solid";
import { CheckIcon } from "@heroicons/react/20/solid";

import { SendingLimitedMark } from "@/components/common/sending_limited_tip";
import { MarkUnreadIcon } from "@/components/email/read_state_icons";
import {
  SwipeActions,
  type SwipeAction,
} from "@/components/mobile/swipe_actions";
import { get_swipe_action } from "@/components/mobile/swipe_action_registry";
import { MobileActionSheet } from "@/components/mobile/mobile_action_sheet";
import { copy_with_toast } from "@/utils/copy_with_toast";
import { detect_verification_code_for_display } from "@/utils/verification_code";
import {
  PGP_UNDECRYPTABLE_SENTINEL,
  RATCHET_UNDECRYPTABLE_SENTINEL,
} from "@/utils/email_crypto";
import { is_list_email_in_trash } from "@/components/email/viewer_shared/trash_placement";
import { PinIcon } from "@/components/common/icons";
import { OfficialBadge } from "@/components/email/official_badge";
import {
  press_control,
  use_press_prefetch,
} from "@/components/email/hooks/use_press_prefetch";
import {
  trust_source_for_display,
  is_aster_trusted_sender,
  is_spam_reportable,
} from "@/lib/utils";
import { use_should_reduce_motion } from "@/provider";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  trusted_sender_name,
  use_sender_trust,
} from "@/hooks/use_sender_trust";
import { SnoozeBadge } from "@/components/ui/snooze_badge";
import {
  normalize_alias_candidates,
  use_alias_delivery,
} from "@/hooks/use_alias_delivery";
import { use_i18n } from "@/lib/i18n/context";
import { EmailTag } from "@/components/ui/email_tag";
import { is_unconfirmed_draft } from "@/services/draft_origin";
import { use_preferences } from "@/contexts/preferences_context";
import { list_select_slot_class } from "@/lib/list_density";
import { custom_forward_via_domain } from "@/utils/forwarding_alias";
import { strip_preview_filler } from "@/utils/preview_text";
import { MobileLabelChips } from "@/components/mobile/mobile_label_chips";
import { use_date_format } from "@/hooks/use_date_format";
import { use_row_text_state } from "@/hooks/use_row_text_state";
import {
  outgoing_profile_email,
  outgoing_recipient_names,
  resolve_list_display_name,
  saved_recipient_names,
  sent_conversation_participants,
} from "@/hooks/email_list_helpers";
import { haptic_long_press, haptic_impact } from "@/native/haptic_feedback";
import { use_shown_thread_count } from "@/hooks/pending_thread_replies";
import { use_has_unseen_reaction } from "@/services/unseen_reactions";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
import {
  copied_code_message_from_row,
  mark_copied_code_read,
} from "@/services/copied_code_read";
import { saved_contact_name } from "@/lib/sender_trust_store";
import { FORWARDED_VIA_LABEL_CLASS } from "@/components/email/inbox_email_list_item/helpers";

interface MobileEmailRowProps {
  email: InboxEmail;
  on_press: (id: string) => void;
  on_long_press?: (id: string) => void;
  on_toggle_star?: (email: InboxEmail) => void;
  on_archive?: (email: InboxEmail) => void;
  on_delete?: (email: InboxEmail) => void;
  on_snooze?: (email: InboxEmail) => void;
  on_toggle_read?: (email: InboxEmail) => void;
  on_mark_spam?: (email: InboxEmail) => void;
  on_move_to_folder?: (email: InboxEmail) => void;
  swipe_left_action?: string;
  swipe_right_action?: string;
  selection_mode?: boolean;
  is_selected?: boolean;
  current_view?: string;
}

export const MobileEmailRow = memo(function MobileEmailRow(
  props: MobileEmailRowProps,
) {
  const {
    email,
    on_press,
    on_long_press,
    on_toggle_star,
    on_archive,
    on_delete,
    on_snooze,
    on_toggle_read,
    on_mark_spam,
    on_move_to_folder,
    swipe_left_action = "archive",
    swipe_right_action = "toggle_read",
    selection_mode = false,
    is_selected = false,
    current_view,
  } = props;
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const { format_email_list } = use_date_format();
  const show_avatar = preferences.show_profile_pictures !== false;
  const show_preview = preferences.show_email_preview !== false;
  const select_slot_class = list_select_slot_class(false, show_avatar);
  const long_press_timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const long_press_fired = useRef(false);

  const touch_start_pos = useRef<{ x: number; y: number } | null>(null);
  const reduce_motion = use_should_reduce_motion();
  const [is_subject_sheet_open, set_is_subject_sheet_open] = useState(false);
  const [has_subject_sheet, set_has_subject_sheet] = useState(false);

  useEffect(
    () => () => {
      if (long_press_timer.current) {
        clearTimeout(long_press_timer.current);
        long_press_timer.current = null;
      }
    },
    [],
  );

  const handle_touch_start = useCallback(
    (e: React.TouchEvent) => {
      if (selection_mode) return;
      const target = e.target as HTMLElement;

      if (target.closest("[data-star-btn]")) return;
      const on_subject = !!target.closest("[data-row-subject]");

      if (!on_subject && !on_long_press) return;
      long_press_fired.current = false;
      touch_start_pos.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      long_press_timer.current = setTimeout(() => {
        long_press_timer.current = null;
        long_press_fired.current = true;
        haptic_long_press();
        if (on_subject) {
          set_has_subject_sheet(true);
          set_is_subject_sheet_open(true);
        } else {
          on_long_press?.(email.id);
        }
      }, 500);
    },
    [email.id, on_long_press, selection_mode],
  );

  const close_subject_sheet = useCallback(() => {
    set_is_subject_sheet_open(false);
  }, []);

  const subject_sheet_items = useMemo(() => {
    if (!has_subject_sheet) return [];
    const can_copy_code =
      current_view !== "spam" &&
      !email.is_spam &&
      email.phishing_level !== "suspicious" &&
      email.phishing_level !== "dangerous";
    const readable_preview =
      show_preview &&
      email.preview !== RATCHET_UNDECRYPTABLE_SENTINEL &&
      email.preview !== PGP_UNDECRYPTABLE_SENTINEL
        ? email.preview
        : null;
    const code = can_copy_code
      ? detect_verification_code_for_display(
          email.subject,
          readable_preview,
          email.sender_email,
        )
      : null;
    const items: MobileActionSheetItem[] = [];

    if (code) {
      items.push({
        icon: ClipboardDocumentIcon,
        label: t("mail.copy_code"),
        on_action: async () => {
          const copied = await copy_with_toast(
            code,
            t("mail.code_copied"),
            t("common.failed_to_copy"),
          );

          if (copied) {
            void mark_copied_code_read(copied_code_message_from_row(email), t);
          }
        },
      });
    }
    if (email.subject) {
      const subject = email.subject;

      items.push({
        icon: DocumentDuplicateIcon,
        label: t("mail.copy_subject"),
        on_action: () =>
          copy_with_toast(
            subject,
            t("mail.subject_copied"),
            t("common.failed_to_copy"),
          ),
      });
    }

    return items;
  }, [has_subject_sheet, current_view, email, show_preview, t]);

  const handle_touch_move = useCallback((e: React.TouchEvent) => {
    if (!long_press_timer.current || !touch_start_pos.current) return;
    const dx = e.touches[0].clientX - touch_start_pos.current.x;
    const dy = e.touches[0].clientY - touch_start_pos.current.y;

    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      clearTimeout(long_press_timer.current);
      long_press_timer.current = null;
      touch_start_pos.current = null;
    }
  }, []);

  const handle_touch_end = useCallback(() => {
    touch_start_pos.current = null;
    if (long_press_timer.current) {
      clearTimeout(long_press_timer.current);
      long_press_timer.current = null;
    }
  }, []);

  const handle_click = useCallback(
    (e: React.MouseEvent) => {
      if (selection_mode) {
        haptic_impact("light");
        on_press(email.id);

        return;
      }
      const target = e.target as HTMLElement;

      if (target.closest("[data-star-btn]")) return;
      if (long_press_fired.current) return;
      on_press(email.id);
    },
    [email.id, on_press, selection_mode],
  );

  const press_prefetch = use_press_prefetch({
    conversation_grouping: preferences.conversation_grouping !== false,
    resolve_id: (e) => {
      if (selection_mode || preferences.low_network_mode) return null;
      if (current_view === "drafts" || current_view === "scheduled") {
        return null;
      }
      if (email.item_type === "draft" || email.item_type === "scheduled") {
        return null;
      }
      if (press_control(e.target) !== e.currentTarget) return null;

      return email.id;
    },
  });

  const star_ref = useRef<HTMLDivElement>(null);

  const handle_star_click = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      haptic_impact("light");
      on_toggle_star?.(email);
      const el = star_ref.current;

      if (el) {
        el.style.transform = "scale(1.4)";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.style.transform = "scale(1)";
          });
        });
      }
    },
    [email, on_toggle_star],
  );

  const handle_star_touch = useCallback((e: React.TouchEvent) => {
    e.stopPropagation();
  }, []);

  const timestamp = email.raw_timestamp ?? email.timestamp;
  const thread_count = use_shown_thread_count(
    email.thread_token,
    email.thread_message_count,
  );
  const has_new_reaction = use_has_unseen_reaction(email);

  const handler_map: Record<string, (() => void) | undefined> = useMemo(
    () => ({
      archive: on_archive ? () => on_archive(email) : undefined,
      delete: on_delete ? () => on_delete(email) : undefined,
      toggle_read:
        on_toggle_read && email.item_type !== "sent"
          ? () => on_toggle_read(email)
          : undefined,
      snooze: on_snooze ? () => on_snooze(email) : undefined,
      star: on_toggle_star ? () => on_toggle_star(email) : undefined,
      spam:
        on_mark_spam && (email.is_spam || is_spam_reportable(email))
          ? () => on_mark_spam(email)
          : undefined,
      move_to_folder: on_move_to_folder
        ? () => on_move_to_folder(email)
        : undefined,
    }),
    [
      email,
      on_archive,
      on_delete,
      on_toggle_read,
      on_snooze,
      on_toggle_star,
      on_mark_spam,
      on_move_to_folder,
    ],
  );

  const build_swipe_action = useCallback(
    (action_id: string): SwipeAction | undefined => {
      const definition = get_swipe_action(action_id);

      if (!definition) return undefined;
      const handler = handler_map[definition.id];

      if (!handler) return undefined;
      const is_unarchive = definition.id === "archive" && email.is_archived;
      const is_mark_unread = definition.id === "toggle_read" && email.is_read;
      const is_unstar = definition.id === "star" && email.is_starred;
      const is_not_spam = definition.id === "spam" && current_view === "spam";
      const is_unsnooze =
        definition.id === "snooze" && current_view === "snoozed";
      const is_delete_forever =
        definition.id === "delete" &&
        current_view !== "drafts" &&
        current_view !== "scheduled" &&
        is_list_email_in_trash(email, current_view);
      const Icon = is_unarchive
        ? InboxIcon
        : is_mark_unread
          ? MarkUnreadIcon
          : definition.icon;
      const label_key: TranslationKey = is_unarchive
        ? "mail.move_to_inbox"
        : is_mark_unread
          ? "mail.mark_unread"
          : is_unstar
            ? "mail.unstar"
            : is_not_spam
              ? "mail.not_spam"
              : is_unsnooze
                ? "mail.unsnooze"
                : is_delete_forever
                  ? "mail.delete_permanently"
                  : definition.label_key;

      return {
        icon: (
          <span className="flex flex-col items-center gap-1 text-white">
            <Icon aria-hidden="true" className="h-6 w-6" />
            <span className="text-[12px] font-medium leading-none">
              {t(label_key)}
            </span>
          </span>
        ),
        color: definition.color,
        on_trigger: handler,
      };
    },
    [
      handler_map,
      email.is_archived,
      email.is_read,
      email.is_starred,
      current_view,
      t,
    ],
  );

  const left_action = build_swipe_action(swipe_left_action);
  const right_action = build_swipe_action(swipe_right_action);
  const recipient_names = saved_recipient_names(
    email.recipient_names,
    email.recipient_addresses,
  );
  const outgoing_names = outgoing_recipient_names(
    current_view,
    recipient_names,
    email.item_type,
  );
  const listed_sender_name = email.display_sender_name ?? email.sender_name;
  const show_sender_name = outgoing_names
    ? outgoing_names[0]
    : (email.is_outgoing &&
        saved_contact_name(email.display_sender_email ?? email.sender_email)) ||
      listed_sender_name;
  const show_sender_email = outgoing_names
    ? outgoing_profile_email(
        current_view,
        email.recipient_addresses,
        email.sender_email,
        email.item_type,
      )
    : (email.display_sender_email ?? email.sender_email);
  const evaluated_trust = use_sender_trust(
    { ...email, reply_to: email.reply_to?.email },
    { shown_name: show_sender_name, shown_email: show_sender_email },
  );
  const sender_trust =
    outgoing_names || email.is_outgoing ? null : evaluated_trust;
  const marks_hidden = sender_trust?.show_identity_marks === false;
  const list_sender_name = trusted_sender_name(
    sender_trust,
    show_sender_name,
    t("common.unknown_sender"),
  );
  const via_domain = outgoing_names ? null : custom_forward_via_domain(email);
  const sent_participants = sent_conversation_participants(
    { ...email, recipient_names },
    t("common.me"),
  );
  const display_name_label = resolve_list_display_name({
    outgoing_names: sent_participants ? null : outgoing_names,
    thread_participant_names: sent_participants ?? undefined,
    fallback_name: list_sender_name,
    to_prefix: t("mail.to"),
  });

  const alias_candidates_key = useMemo(
    () => normalize_alias_candidates(email.recipient_addresses ?? []),
    [email.recipient_addresses],
  );
  const alias_delivery = use_alias_delivery(
    email.item_type === "received" ? email.routing_token : undefined,
    email.item_type === "received" ? alias_candidates_key : "",
  );

  const text_state = use_row_text_state(email);

  const row_content = (
    <div
      className={`flex w-full items-start gap-3 px-4 py-3 text-start transition-colors active:bg-[var(--bg-tertiary)] ${
        is_selected ? "bg-[var(--accent-color,#3b82f6)]/8" : ""
      }`}
      data-email-id={email.id}
      data-ripple
      role="button"
      tabIndex={0}
      onClick={handle_click}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          (e.currentTarget as HTMLElement).click();
        }
      }}
      onPointerCancel={press_prefetch.onPointerCancel}
      onPointerDown={press_prefetch.onPointerDown}
      onPointerMove={press_prefetch.onPointerMove}
      onPointerUp={press_prefetch.onPointerUp}
      onTouchCancel={handle_touch_end}
      onTouchEnd={handle_touch_end}
      onTouchMove={handle_touch_move}
      onTouchStart={handle_touch_start}
    >
      {show_avatar ? (
        <div className="relative mt-0.5 shrink-0">
          {text_state.is_sender_pending ? (
            <Skeleton className="h-10 w-10 rounded-full" />
          ) : (
            <ProfileAvatar
              email={show_sender_email}
              name={list_sender_name}
              plain={marks_hidden}
              sender_authenticated={
                !marks_hidden &&
                is_aster_trusted_sender(
                  trust_source_for_display(email, show_sender_email),
                )
              }
              size="md"
              use_domain_logo={sender_logo_auth_ok(email)}
            />
          )}
          {selection_mode && is_selected && (
            <motion.div
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-[var(--accent-color,#3b82f6)]"
              initial={reduce_motion ? false : { scale: 0, opacity: 0 }}
              transition={
                reduce_motion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 500, damping: 25 }
              }
            >
              <CheckIcon
                className="h-5 w-5 text-[var(--accent-fg,#ffffff)]"
                strokeWidth={2.5}
              />
            </motion.div>
          )}
        </div>
      ) : selection_mode ? (
        <div className={`relative mt-1 shrink-0 ${select_slot_class}`}>
          {is_selected && (
            <motion.div
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-[var(--accent-color,#3b82f6)]"
              initial={reduce_motion ? false : { scale: 0, opacity: 0 }}
              transition={
                reduce_motion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 500, damping: 25 }
              }
            >
              <CheckIcon
                className="h-3 w-3 text-[var(--accent-fg,#ffffff)]"
                strokeWidth={2.5}
              />
            </motion.div>
          )}
        </div>
      ) : null}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {!email.is_read && (
            <>
              <span className="sr-only">{t("mail.unread")}</span>
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-color,#3b82f6)]"
                data-testid="mobile-row-unread-dot"
              />
            </>
          )}
          <span
            className={`min-w-0 flex-1 truncate text-[15px] leading-tight ${
              !email.is_read
                ? "font-semibold text-[var(--text-primary)]"
                : "text-[var(--text-secondary)]"
            }`}
            dir="auto"
          >
            {text_state.is_sender_pending ? (
              <Skeleton className="inline-block h-[0.75em] w-28 rounded-full" />
            ) : text_state.is_unreadable && !email.sender_email ? (
              t("common.unknown_sender")
            ) : (
              display_name_label
            )}
          </span>

          {via_domain && (
            <span
              className={`${FORWARDED_VIA_LABEL_CLASS} text-[13px] leading-tight text-[var(--text-muted)]`}
              data-testid="row-forwarded-via"
              dir="auto"
            >
              {t("mail.forwarded_via", { address: via_domain })}
            </span>
          )}

          {!sender_trust?.warning && !marks_hidden && (
            <OfficialBadge
              address_only={!!outgoing_names}
              className="shrink-0"
              sender={
                outgoing_names
                  ? { sender_email: show_sender_email }
                  : trust_source_for_display(email, show_sender_email)
              }
            />
          )}

          {alias_delivery && (
            <AliasDeliveryTag
              className="max-w-[7rem]"
              delivery={alias_delivery}
            />
          )}

          {email.item_type === "sent" && current_view !== "sent" && (
            <span
              className="shrink-0 rounded-sm bg-[color-mix(in_srgb,currentColor_12%,transparent)] px-1.5 text-[11px] text-[var(--text-muted)]"
              data-testid="mobile-row-sent-tag"
            >
              {t("mail.sent_label")}
            </span>
          )}

          {thread_count > 1 && (
            <span className="shrink-0 rounded-sm bg-[color-mix(in_srgb,currentColor_12%,transparent)] px-1.5 text-[11px] tabular-nums text-[var(--text-muted)]">
              {thread_count}
            </span>
          )}

          <span
            className={`shrink-0 text-[12px] tabular-nums ${
              !email.is_read
                ? "font-semibold text-[var(--accent-color,#3b82f6)]"
                : "text-[var(--text-muted)]"
            }`}
            data-testid="mobile-row-time"
          >
            {email.sending_limited ? (
              <SendingLimitedMark />
            ) : (
              format_email_list(new Date(timestamp))
            )}
          </span>
        </div>

        <div className="mt-0.5 flex items-center gap-1.5">
          {email.has_attachment && (
            <span
              aria-label={t("mail.has_attachments")}
              className={`inline-flex shrink-0 items-center ${
                !email.is_read
                  ? "text-[var(--text-secondary)]"
                  : "text-[var(--text-muted)]"
              }`}
              data-testid="attachment-indicator"
              role="img"
            >
              <PaperClipIcon className="h-3.5 w-3.5" />
            </span>
          )}
          <span
            data-row-subject
            className={`min-w-0 flex-1 truncate text-[14px] leading-tight select-none [-webkit-touch-callout:none] ${
              !email.is_read
                ? "font-medium text-[var(--text-primary)]"
                : "text-[var(--text-secondary)]"
            }`}
            dir="auto"
            onContextMenu={(e) => {
              if (!selection_mode) e.preventDefault();
            }}
          >
            {text_state.is_subject_pending ? (
              <Skeleton className="inline-block h-[0.75em] w-3/5 rounded-full" />
            ) : text_state.is_unreadable ? (
              t(
                email.payload_unavailable || text_state.is_stalled
                  ? "common.message_temporarily_unavailable"
                  : "mail.encrypted_message_unavailable",
              )
            ) : (
              email.subject || t("mail.no_subject")
            )}
          </span>

          <div className="flex shrink-0 items-center gap-1">
            {email.item_type === "draft" &&
              is_unconfirmed_draft(email as CarriedDraftFields) && (
                <EmailTag
                  className="flex-shrink-0 text-xs"
                  label={t("common.draft_origin_label")}
                  muted={email.is_read}
                  variant="draft"
                />
              )}

            {email.phishing_level === "suspicious" && (
              <span className="bg-[#b45309] text-white text-[11px] px-1.5 py-0.5 rounded-full font-medium">
                {t("common.suspicious")}
              </span>
            )}

            {email.phishing_level === "dangerous" && (
              <span className="bg-[#dc2626] text-white text-[11px] px-1.5 py-0.5 rounded-full font-medium">
                {t("common.dangerous")}
              </span>
            )}

            {email.snoozed_until && (
              <SnoozeBadge size="xs" snoozed_until={email.snoozed_until} />
            )}

            {has_new_reaction && (
              <span
                aria-label={t("mail.new_reaction")}
                className="inline-flex items-center text-[var(--accent-color,#3b82f6)]"
                data-testid="new-reaction-badge"
                role="img"
              >
                <FaceSmileIcon className="h-3.5 w-3.5" />
              </span>
            )}

            {email.is_pinned && (
              <PinIcon
                filled
                className="h-3.5 w-3.5 -rotate-[38deg] text-[var(--accent-color,#3b82f6)]"
              />
            )}
          </div>
        </div>

        <div className="mt-0.5 flex items-center gap-1.5">
          <span
            className="min-w-0 flex-1 truncate text-[13px] leading-tight text-[var(--text-muted)]"
            dir="auto"
          >
            {show_preview && text_state.is_preview_pending ? (
              <Skeleton className="inline-block h-[0.75em] w-4/5 rounded-full" />
            ) : show_preview ? (
              strip_preview_filler(email.preview)
            ) : (
              ""
            )}
          </span>

          <div
            ref={star_ref}
            data-star-btn
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)] transition-transform duration-200"
            role="button"
            tabIndex={-1}
            onClick={handle_star_click}
            onTouchStart={handle_star_touch}
          >
            {email.is_starred ? (
              <StarSolidIcon className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" />
            ) : (
              <StarOutlineIcon className="h-4.5 w-4.5 text-[var(--text-muted)]" />
            )}
          </div>
        </div>
        <MobileLabelChips className="mt-1" tags={email.tags ?? []} />
      </div>
    </div>
  );

  if (selection_mode) {
    return row_content;
  }

  return (
    <>
      <SwipeActions left_action={left_action} right_action={right_action}>
        {row_content}
      </SwipeActions>
      {subject_sheet_items.length > 0 &&
        createPortal(
          <MobileActionSheet
            is_open={is_subject_sheet_open}
            items={subject_sheet_items}
            on_close={close_subject_sheet}
          />,
          document.body,
        )}
    </>
  );
});
