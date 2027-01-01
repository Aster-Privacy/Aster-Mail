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
import type { CarriedDraftFields } from "@/services/draft_send_options";
import {
  message_chip_tip,
  system_folder_chip_tip,
} from "@/components/email/message_chip_tip";
import type {} from "@/types/email";
import type {} from "@/hooks/use_attachment_previews";

import { forwardRef, memo, useMemo, useState, useRef, useEffect } from "react";
import {
  StarIcon as StarIconSolid,
  FaceSmileIcon,
  ArchiveBoxArrowDownIcon,
  ArrowUturnLeftIcon,
  InboxIcon,
  PaperClipIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import { Checkbox } from "@aster/ui";

import {
  FORWARDED_VIA_LABEL_CLASS,
  InboxEmailListItemProps,
  MAIL_ROW_LAYOUT,
  RowActionButton,
  RowActions,
  fit_row_fade,
  StarToggleButton,
  format_mobile_timestamp,
  get_density_classes,
  sweep_drag_images,
  truncate_preview,
} from "./helpers";
import {
  RowUnsubscribeChip,
  row_has_unsubscribe_header,
} from "./row_unsubscribe_chip";
import { RowCodeCopyButton } from "./row_code_copy_button";

import {
  NotSpamIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import { SendingLimitedMark } from "@/components/common/sending_limited_tip";
import { ReadToggleIcon } from "@/components/email/read_state_icons";
import { use_i18n } from "@/lib/i18n/context";
import { custom_forward_via_domain } from "@/utils/forwarding_alias";
import { strip_preview_filler } from "@/utils/preview_text";
import { detect_verification_code_for_display } from "@/utils/verification_code";
import {
  RATCHET_UNDECRYPTABLE_SENTINEL,
  PGP_UNDECRYPTABLE_SENTINEL,
} from "@/utils/email_crypto";
import { PinIcon } from "@/components/common/icons";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { OfficialBadge } from "@/components/email/official_badge";
import { BadgeChip } from "@/components/ui/badge_chip";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import { use_peer_profile } from "@/hooks/use_peer_profile";
import { use_contact_photo } from "@/hooks/use_contact_photo";
import {
  trusted_sender_name,
  use_sender_trust,
} from "@/hooks/use_sender_trust";
import {
  EmailTag,
  hex_to_variant,
  type TagIconName,
} from "@/components/ui/email_tag";
import { is_unconfirmed_draft } from "@/services/draft_origin";
import { SnoozeBadge } from "@/components/ui/snooze_badge";
import { ExpirationCountdown } from "@/components/email/expiration_countdown";
import { AttachmentChip } from "@/components/email/attachment_chip";
import { fetch_priority_attr } from "@/lib/fetch_priority";
import {
  cn,
  format_number,
  is_system_address,
  is_mac_platform,
  is_system_email,
  trust_source_for_display,
  is_aster_trusted_sender,
  is_spam_reportable,
} from "@/lib/utils";
import { list_click_intent } from "@/lib/list_click_selection";
import { is_compact_density, list_select_slot_class } from "@/lib/list_density";
import {
  normalize_alias_candidates,
  use_alias_row_info,
} from "@/hooks/use_alias_delivery";
import { use_preferences } from "@/contexts/preferences_context";
import {
  is_outgoing_row,
  is_outgoing_view,
  list_row_avatar_url,
  outgoing_profile_email,
  outgoing_recipient_names,
  resolve_list_display_name,
  saved_recipient_names,
  sent_conversation_participants,
} from "@/hooks/email_list_helpers";
import { saved_contact_name } from "@/lib/sender_trust_store";
import { empty_selection_snapshot } from "@/components/email/inbox/selection_snapshot";
import {
  begin_category_drag,
  end_category_drag,
  write_email_drag,
  is_scope_drag_active,
  loaded_selection_snapshot,
  scope_drag_count,
} from "@/components/email/inbox/category_drag";
import mail_logo_url from "@/assets/mail_logo.webp";
import { use_shown_thread_count } from "@/hooks/pending_thread_replies";
import { use_row_text_state } from "@/hooks/use_row_text_state";
import { use_has_unseen_reaction } from "@/services/unseen_reactions";
import { use_unavailable_retry } from "@/components/email/use_unavailable_retry";
import { is_list_email_in_trash } from "@/components/email/viewer_shared/trash_placement";
import { resolve_mail_location } from "@/lib/system_move_targets";
import { SkeletonLine } from "@/components/email/inbox_email_list_item/row_skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
import {
  copied_code_message_from_row,
  mark_copied_code_read,
} from "@/services/copied_code_read";

export const InboxEmailListItem = memo(
  forwardRef<HTMLDivElement, InboxEmailListItemProps>(
    function InboxEmailListItem(
      {
        email,
        density,
        show_profile_pictures,
        show_email_preview,
        show_message_size: _show_message_size,
        show_thread_count = true,
        search_preview_node,
        current_view,
        is_active,
        is_focused: _is_focused,
        selection,
        on_toggle_select,
        on_email_click,
        on_email_double_click,
        on_archive,
        on_spam,
        on_delete,
        on_toggle_read,
        on_toggle_star,
        on_restore,
        on_move_to_inbox,
        on_mark_not_spam,
        attachment_previews,
        className,
        ...props
      },
      ref,
    ) {
      const { t } = use_i18n();
      const { preferences } = use_preferences();
      const thread_message_count = use_shown_thread_count(
        email.thread_token,
        email.thread_message_count,
      );
      const has_new_reaction = use_has_unseen_reaction(email);
      const text_state = use_row_text_state(email);

      use_unavailable_retry(email.id, email.payload_unavailable === true);
      const listed_attachments =
        attachment_previews?.state === "loaded" &&
        attachment_previews.attachments.length > 0
          ? attachment_previews.attachments.filter((att) => !att.is_inline)
          : null;
      const is_trash_view = current_view === "trash";
      const is_spam_view = current_view === "spam";
      const is_archive_view = current_view === "archive";
      const is_outgoing = is_outgoing_view(current_view);
      const in_scoped_collection_view =
        (current_view ?? "").startsWith("folder-") ||
        (current_view ?? "").startsWith("tag-");
      const outgoing_row = is_outgoing_row(current_view, email.item_type);
      const recipient_names = saved_recipient_names(
        email.recipient_names,
        email.recipient_addresses,
      );
      const outgoing_names = outgoing_recipient_names(
        current_view,
        recipient_names,
        email.item_type,
      );
      const profile_target_email = outgoing_profile_email(
        current_view,
        email.recipient_addresses,
        email.sender_email,
        email.item_type,
      );
      const peer_profile = use_peer_profile(
        is_system_address(profile_target_email) ? null : profile_target_email,
      );
      const show_sender_email = outgoing_names
        ? profile_target_email
        : (email.display_sender_email ?? email.sender_email);
      const show_sender_name = outgoing_names
        ? outgoing_names[0]
        : (email.display_sender_name ?? email.sender_name);
      const saved_outgoing_name =
        outgoing_names || email.is_outgoing
          ? saved_contact_name(show_sender_email)
          : "";
      const raw_list_name =
        saved_outgoing_name || (peer_profile?.display_name ?? show_sender_name);
      const evaluated_trust = use_sender_trust(
        { ...email, reply_to: email.reply_to?.email },
        {
          shown_name: raw_list_name,
          shown_email: show_sender_email,
        },
      );
      const sender_trust =
        outgoing_names || email.is_outgoing ? null : evaluated_trust;
      const marks_hidden = sender_trust?.show_identity_marks === false;
      const system_contact_photo = use_contact_photo(
        is_system_email(email) && !preferences.low_network_mode
          ? show_sender_email
          : null,
      );
      const list_sender_name = trusted_sender_name(
        sender_trust,
        raw_list_name,
        t("common.unknown_sender"),
      );
      const list_participant_names = sender_trust
        ? undefined
        : email.thread_participant_names;
      const sent_participants = sent_conversation_participants(
        { ...email, recipient_names },
        t("common.me"),
      );
      const full_addresses =
        outgoing_names || sent_participants
          ? email.recipient_addresses?.join(", ")
          : show_sender_email;
      const via_domain =
        outgoing_names || (list_participant_names?.length ?? 0) > 1
          ? null
          : custom_forward_via_domain(email);
      const peer_badge = peer_profile?.active_badge ?? null;
      const show_sender_badge =
        (peer_profile?.show_badge_profile ?? false) &&
        !!peer_badge &&
        !sender_trust?.warning;
      const compact_rows = is_compact_density(
        density,
        preferences.compact_mode ?? false,
      );
      const avatar_size_class = compact_rows ? "w-7 h-7" : "w-8 h-8";
      const show_avatar_column = show_profile_pictures !== false;
      const select_slot_class = list_select_slot_class(
        compact_rows,
        show_avatar_column,
      );
      const show_hover_actions =
        on_archive ||
        on_spam ||
        on_delete ||
        on_toggle_read ||
        on_toggle_star ||
        on_restore ||
        on_move_to_inbox ||
        on_mark_not_spam;

      const show_unsubscribe_chip =
        !is_trash_view &&
        !is_spam_view &&
        !is_outgoing &&
        row_has_unsubscribe_header(email);

      const can_copy_code =
        !is_spam_view &&
        !is_outgoing &&
        !email.is_spam &&
        email.phishing_level !== "suspicious" &&
        email.phishing_level !== "dangerous";
      const has_readable_preview =
        show_email_preview &&
        email.preview !== RATCHET_UNDECRYPTABLE_SENTINEL &&
        email.preview !== PGP_UNDECRYPTABLE_SENTINEL;
      const verification_code = useMemo(
        () =>
          can_copy_code
            ? detect_verification_code_for_display(
                email.subject,
                has_readable_preview ? email.preview : null,
                email.sender_email,
              )
            : null,
        [
          can_copy_code,
          has_readable_preview,
          email.subject,
          email.preview,
          email.sender_email,
        ],
      );

      const current_folder_token = (current_view ?? "").startsWith("folder-")
        ? (current_view ?? "").slice("folder-".length)
        : null;

      const named_folders = useMemo(
        () =>
          email.folders?.filter(
            (f) => f.name && f.folder_token !== current_folder_token,
          ) ?? [],
        [email.folders, current_folder_token],
      );

      const named_tags = useMemo(
        () => email.tags?.filter((t) => t.name) ?? [],
        [email.tags],
      );

      const [is_dragging, set_is_dragging] = useState(false);
      const drag_image_ref = useRef<HTMLDivElement | null>(null);

      useEffect(() => {
        return () => {
          if (drag_image_ref.current) {
            drag_image_ref.current.remove();
            drag_image_ref.current = null;
          }
        };
      }, []);

      const alias_candidates_key = useMemo(
        () => normalize_alias_candidates(email.recipient_addresses ?? []),
        [email.recipient_addresses],
      );
      const { delivery: alias_delivery, custom_domain_label } =
        use_alias_row_info(
          email.item_type === "received" ? email.routing_token : undefined,
          email.item_type === "received" ? alias_candidates_key : "",
          email.recipient_addresses,
        );

      const handle_drag_start = (e: React.DragEvent<HTMLDivElement>) => {
        sweep_drag_images();

        const loaded_snapshot = email.is_selected
          ? loaded_selection_snapshot()
          : null;
        const snapshot =
          loaded_snapshot && loaded_snapshot.ids.includes(email.id)
            ? loaded_snapshot
            : (selection?.current ?? empty_selection_snapshot);
        const is_scope = !!email.is_selected && is_scope_drag_active();
        const is_multi =
          !!email.is_selected && (is_scope || snapshot.ids.length > 1);
        const ids = is_multi
          ? snapshot.grouped_ids.length > 0
            ? snapshot.grouped_ids
            : snapshot.ids
          : email.grouped_email_ids && email.grouped_email_ids.length > 1
            ? email.grouped_email_ids
            : [email.id];
        const count = is_scope
          ? Math.max(scope_drag_count(), snapshot.ids.length)
          : is_multi
            ? snapshot.ids.length
            : 1;

        const drag_el = document.createElement("div");

        drag_el.setAttribute("data-astermail-drag-image", "1");
        drag_el.style.cssText =
          "position:fixed;top:-1000px;left:-1000px;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:500;font-family:system-ui,sans-serif;white-space:nowrap;pointer-events:none;z-index:99999;background:var(--accent-color,#3b82f6);color:var(--accent-fg,#ffffff);box-shadow:0 4px 12px rgba(0,0,0,0.3);";

        const icon = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "svg",
        );

        icon.setAttribute("viewBox", "0 0 24 24");
        icon.setAttribute("fill", "none");
        icon.setAttribute("stroke", "currentColor");
        icon.setAttribute("stroke-width", "2");
        icon.style.cssText = "width:16px;height:16px;flex-shrink:0;";
        const path = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path",
        );

        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        path.setAttribute(
          "d",
          "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
        );
        icon.appendChild(path);
        drag_el.appendChild(icon);

        const label = document.createElement("span");

        label.textContent = t("mail.move_n_conversations", { count });
        drag_el.appendChild(label);

        document.body.appendChild(drag_el);
        drag_image_ref.current = drag_el;

        e.dataTransfer.setDragImage(
          drag_el,
          drag_el.offsetWidth / 2,
          drag_el.offsetHeight,
        );

        write_email_drag(e.dataTransfer, {
          ids,
          folder_tokens: is_multi
            ? snapshot.folder_tokens
            : (email.folders || []).map((f) => f.folder_token),
          tag_tokens: is_multi
            ? snapshot.tag_tokens
            : (email.tags || []).map((t) => t.id),
          is_scope,
          source_id: email.id,
          is_selection: is_multi,
          location:
            email.item_type === "draft" ||
            email.item_type === "scheduled" ||
            (is_multi && snapshot.has_unmovable)
              ? "drafts"
              : resolve_mail_location({
                  current_view,
                  is_trashed: email.is_trashed,
                  is_spam: email.is_spam,
                  is_archived: email.is_archived,
                  in_custom_folder: (email.folders ?? []).length > 0,
                  is_sent_item: email.item_type === "sent",
                }),
          all_starred: is_multi ? snapshot.all_starred : email.is_starred,
          spam_blocked: is_multi
            ? !is_scope && snapshot.spam_blocked
            : !is_spam_reportable(email),
        });
        set_is_dragging(true);
        begin_category_drag();
      };

      const handle_drag_end = () => {
        set_is_dragging(false);
        end_category_drag();
        if (drag_image_ref.current) {
          drag_image_ref.current.remove();
          drag_image_ref.current = null;
        }
        document
          .querySelectorAll('[data-astermail-drag-image="1"]')
          .forEach((n) => n.remove());
      };

      return (
        <div
          ref={ref}
          draggable
          data-ripple
          className={cn(
            "mail_row group relative cursor-pointer",
            MAIL_ROW_LAYOUT.row,
            get_density_classes(density, preferences.compact_mode ?? false),
            email.is_selected === true
              ? "mail_row_selected"
              : is_active
                ? "bg-surf-hover"
                : email.is_read
                  ? "mail_row_read"
                  : "mail_row_unread",
            is_dragging && "opacity-50",
            className,
          )}
          role="button"
          tabIndex={0}
          onContextMenuCapture={(event) => {
            event.currentTarget.dataset.menuUsed = "true";
          }}
          onFocus={(event) => fit_row_fade(event.currentTarget)}
          onMouseEnter={(event) => fit_row_fade(event.currentTarget)}
          onPointerMove={(event) => {
            const row = event.currentTarget;

            if (!row.dataset.menuUsed) return;
            if (event.movementX || event.movementY) {
              delete row.dataset.menuUsed;
              fit_row_fade(row);
            }
          }}
          onKeyDownCapture={(event) => {
            delete event.currentTarget.dataset.menuUsed;
          }}
          onPointerDownCapture={(e) => {
            e.currentTarget.draggable = !(
              e.target instanceof Element &&
              e.target.closest("[data-mail-text]")
            );
          }}
          onClick={(e) => {
            if (
              e.target instanceof Element &&
              e.target.closest("[data-press-skip]")
            )
              return;
            const selection = window.getSelection();

            if (
              e.detail > 0 &&
              !e.currentTarget.draggable &&
              selection &&
              !selection.isCollapsed &&
              e.currentTarget.contains(selection.anchorNode)
            ) {
              return;
            }
            const intent = list_click_intent(e, is_mac_platform());

            if (intent) {
              e.preventDefault();
              on_toggle_select(email.id, { range: intent === "range" });

              return;
            }
            on_email_click(email.id);
          }}
          onDoubleClick={
            on_email_double_click
              ? (e) => {
                  if (list_click_intent(e, is_mac_platform())) return;
                  if (
                    e.target instanceof Element &&
                    e.target.closest(
                      'button, a, input, label, [role="checkbox"]',
                    )
                  ) {
                    return;
                  }
                  on_email_double_click(email.id);
                }
              : undefined
          }
          onDragEnd={handle_drag_end}
          onDragStart={handle_drag_start}
          onKeyDown={(e) => {
            if (e["key"] === "Enter" || e["key"] === " ") {
              if (
                e.target instanceof Element &&
                e.target.closest("[data-press-skip]")
              )
                return;
              e.preventDefault();
              on_email_click(email.id);
            }
          }}
          onMouseDown={(e) => {
            if (e.shiftKey && e.button === 0) e.preventDefault();
          }}
          {...props}
        >
          <div
            aria-label={t("mail.select")}
            className={cn(
              "group/avatar aster_select_focus cursor-pointer",
              MAIL_ROW_LAYOUT.select_slot,
              select_slot_class,
            )}
            role="button"
            tabIndex={0}
            title={t("mail.select")}
            onClick={(e) => {
              e.stopPropagation();
              on_toggle_select(email.id);
            }}
            onKeyDown={(e) => {
              if (e["key"] === "Enter" || e["key"] === " ") {
                e.preventDefault();
                e.stopPropagation();
                on_toggle_select(email.id);
              }
            }}
          >
            {!show_avatar_column || preferences.low_network_mode ? (
              <Checkbox
                checked={email.is_selected === true}
                className="pointer-events-none"
                tabIndex={-1}
              />
            ) : (
              <>
                <div
                  className={cn(
                    "transition-opacity duration-150",
                    avatar_size_class,
                    email.is_selected
                      ? "opacity-0"
                      : "group-hover/avatar:opacity-0",
                  )}
                >
                  {text_state.is_sender_pending ? (
                    <Skeleton className="size-full rounded-full" />
                  ) : is_system_email(email) && !system_contact_photo ? (
                    <img
                      alt={t("common.aster_mail")}
                      className={cn(
                        "rounded-full object-cover",
                        avatar_size_class,
                      )}
                      decoding="async"
                      draggable={false}
                      {...fetch_priority_attr("high")}
                      src={mail_logo_url}
                    />
                  ) : (
                    <ProfileAvatar
                      email={show_sender_email}
                      image_url={
                        marks_hidden
                          ? undefined
                          : list_row_avatar_url({
                              is_outgoing: outgoing_row,
                              peer_picture: peer_profile?.profile_picture,
                              sender_avatar_url: email.avatar_url,
                            })
                      }
                      name={list_sender_name}
                      plain={marks_hidden}
                      sender_authenticated={
                        !marks_hidden &&
                        is_aster_trusted_sender(
                          trust_source_for_display(email, show_sender_email),
                        )
                      }
                      size={compact_rows ? "sm_compact" : "sm"}
                      use_domain_logo={
                        show_profile_pictures && sender_logo_auth_ok(email)
                      }
                    />
                  )}
                </div>
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-100",
                    email.is_selected
                      ? "opacity-100"
                      : "opacity-0 group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100",
                  )}
                >
                  <Checkbox
                    checked={email.is_selected === true}
                    className="pointer-events-none"
                    tabIndex={-1}
                  />
                </div>
              </>
            )}
          </div>

          <div className={MAIL_ROW_LAYOUT.content}>
            <div className={MAIL_ROW_LAYOUT.sender}>
              {!email.is_read && (
                <span className="sr-only">{t("mail.unread")}</span>
              )}
              <span
                aria-hidden="true"
                className="mail_unread_dot hidden sm:block"
                data-read={email.is_read || undefined}
              />

              {email.is_pinned && (
                <PinIcon
                  filled
                  className="w-4 h-4 text-[var(--accent-color)] flex-shrink-0 -rotate-[38deg] hidden sm:block"
                />
              )}

              {show_thread_count &&
                thread_message_count > 1 &&
                (preferences.thread_count_position ?? "left") === "left" && (
                  <span
                    className={cn(
                      "text-xs font-medium flex-shrink-0 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-[5px] border border-transparent bg-[color-mix(in_srgb,currentColor_12%,transparent)]",
                      email.is_read ? "text-txt-muted" : "text-txt-secondary",
                    )}
                  >
                    {format_number(thread_message_count)}
                  </span>
                )}

              {text_state.is_sender_pending ? (
                <SkeletonLine className="text-sm w-24 sm:w-28 max-w-full" />
              ) : (
                <span
                  className={cn(
                    "truncate text-sm",
                    email.is_read
                      ? "font-normal text-txt-muted"
                      : "font-semibold text-txt-primary",
                  )}
                  dir="auto"
                  title={full_addresses || undefined}
                >
                  {text_state.is_unreadable && !email.sender_email
                    ? t("common.unknown_sender")
                    : resolve_list_display_name({
                        outgoing_names: sent_participants
                          ? null
                          : outgoing_names,
                        thread_participant_names:
                          sent_participants ?? list_participant_names,
                        fallback_name: list_sender_name,
                        to_prefix: t("mail.to"),
                      })}
                </span>
              )}

              {via_domain && (
                <span
                  className={cn(
                    FORWARDED_VIA_LABEL_CLASS,
                    "text-[13px] font-normal text-txt-muted",
                  )}
                  data-testid="row-forwarded-via"
                  dir="auto"
                  title={t("mail.forwarded_via", { address: via_domain })}
                >
                  {t("mail.forwarded_via", { address: via_domain })}
                </span>
              )}

              {!sender_trust?.warning && !marks_hidden && (
                <OfficialBadge
                  address_only={!!outgoing_names}
                  className="hidden sm:inline-flex"
                  sender={
                    outgoing_names
                      ? { sender_email: profile_target_email }
                      : trust_source_for_display(email, email.sender_email)
                  }
                />
              )}

              {show_thread_count &&
                thread_message_count > 1 &&
                (preferences.thread_count_position ?? "left") === "right" && (
                  <span
                    className={cn(
                      "text-xs font-medium flex-shrink-0 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-[5px] border border-transparent bg-[color-mix(in_srgb,currentColor_12%,transparent)]",
                      email.is_read ? "text-txt-muted" : "text-txt-secondary",
                    )}
                  >
                    {format_number(thread_message_count)}
                  </span>
                )}

              {show_sender_badge && peer_badge && (
                <BadgeChip
                  badge={peer_badge}
                  className="flex-shrink-0 hidden sm:inline-flex"
                  show_find_order={false}
                  size="sm"
                />
              )}
            </div>

            <div className={MAIL_ROW_LAYOUT.subject}>
              {verification_code && (
                <span className="relative z-20 hidden sm:inline-flex flex-shrink-0">
                  <RowCodeCopyButton
                    code={verification_code}
                    on_copied={() =>
                      void mark_copied_code_read(
                        copied_code_message_from_row(email),
                        t,
                      )
                    }
                  />
                </span>
              )}

              {is_system_email(email) && (
                <EmailTag
                  className="mail_row_chip flex-shrink-0 hidden sm:inline-flex text-xs"
                  icon="info"
                  label={t("common.system")}
                  tip={t("common.system_email_tip")}
                  muted={email.is_read}
                  variant="blue"
                />
              )}

              {email.item_type === "scheduled" && (
                <EmailTag
                  className="flex-shrink-0 hidden sm:inline-flex text-xs"
                  label={t("mail.scheduled_label")}
                  muted={email.is_read}
                  variant="scheduled"
                />
              )}

              {email.item_type === "draft" && (
                <EmailTag
                  className="flex-shrink-0 hidden sm:inline-flex text-xs"
                  label={t("mail.draft")}
                  muted={email.is_read}
                  variant="draft"
                />
              )}

              {email.item_type === "draft" &&
                is_unconfirmed_draft(email as CarriedDraftFields) && (
                  <EmailTag
                    className="flex-shrink-0 text-xs"
                    label={t("common.draft_origin_label")}
                    muted={email.is_read}
                    variant="draft"
                  />
                )}

              {email.item_type === "sent" && current_view !== "sent" && (
                <EmailTag
                  className="flex-shrink-0 hidden sm:inline-flex text-xs"
                  label={t("mail.sent_label")}
                  muted={email.is_read}
                  variant="sent"
                />
              )}

              {email.send_status === "bounced" && (
                <EmailTag
                  className="flex-shrink-0 text-xs"
                  icon="warning"
                  label={t("common.bounced_label")}
                  variant="red"
                />
              )}

              {email.send_status === "failed" && (
                <EmailTag
                  className="flex-shrink-0 text-xs"
                  icon="warning"
                  label={t("common.failed_label")}
                  variant="red"
                />
              )}

              {email.is_archived &&
                !is_archive_view &&
                !in_scoped_collection_view &&
                named_folders.length === 0 && (
                  <EmailTag
                    className="flex-shrink-0 hidden sm:inline-flex text-xs"
                    label={t("mail.archived_label")}
                    muted={email.is_read}
                    tip={system_folder_chip_tip(t, "archive", email)}
                    variant="archived"
                  />
                )}

              {email.is_trashed && !is_trash_view && (
                <EmailTag
                  className="flex-shrink-0 hidden sm:inline-flex text-xs"
                  label={t("mail.trashed_label")}
                  muted={email.is_read}
                  tip={system_folder_chip_tip(t, "trash", email)}
                  variant="trashed"
                />
              )}

              {email.is_spam && !is_spam_view && (
                <EmailTag
                  className="flex-shrink-0 hidden sm:inline-flex text-xs"
                  label={t("mail.spam_label")}
                  muted={email.is_read}
                  tip={system_folder_chip_tip(t, "spam", email)}
                  variant="spam"
                />
              )}

              {alias_delivery && (
                <AliasDeliveryTag
                  className="mail_row_chip"
                  delivery={alias_delivery}
                />
              )}

              {custom_domain_label && (
                <EmailTag
                  show_icon
                  className="mail_row_chip hidden sm:inline-flex min-w-[4.5rem] shrink max-w-[10rem] text-xs"
                  icon="globe"
                  label={custom_domain_label}
                  muted={email.is_read}
                  tip={t("common.chip_domain_tip", {
                    domain: custom_domain_label,
                  })}
                  variant="blue"
                />
              )}

              {email.phishing_level === "suspicious" && (
                <span className="flex-shrink-0 hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-semibold leading-none text-white bg-[#b45309]">
                  {t("common.suspicious")}
                </span>
              )}

              {email.phishing_level === "dangerous" && (
                <span className="flex-shrink-0 hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-semibold leading-none text-white bg-[#dc2626]">
                  {t("common.dangerous")}
                </span>
              )}

              {email.snoozed_until && (
                <SnoozeBadge
                  className="flex-shrink-0 hidden sm:inline-flex"
                  muted={email.is_read}
                  snoozed_until={email.snoozed_until}
                />
              )}

              {email.expires_at && (
                <ExpirationCountdown
                  expires_at={email.expires_at}
                  show_label={false}
                  size="md"
                />
              )}

              {named_folders.length > 0 && (
                <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
                  {named_folders.slice(0, 3).map((folder) => {
                    const folder_color = folder.color || "#3b82f6";

                    return (
                      <EmailTag
                        key={folder.folder_token}
                        className="flex-shrink-0 max-w-[8rem] text-xs"
                        custom_color={folder_color}
                        icon={(folder.icon as TagIconName) || "folder"}
                        label={folder.name}
                        muted={email.is_read}
                        tip={message_chip_tip(t, "folder", folder.name)}
                        variant={hex_to_variant(folder_color)}
                      />
                    );
                  })}
                  {named_folders.length > 3 && (
                    <span className="shrink-0 text-xs text-txt-muted">
                      +{format_number(named_folders.length - 3)}
                    </span>
                  )}
                </div>
              )}

              {named_tags.length > 0 && (
                <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
                  {named_tags.slice(0, 3).map((tag) => (
                    <EmailTag
                      key={tag.id}
                      className="flex-shrink-0 max-w-[8rem] text-xs"
                      custom_color={tag.color}
                      icon={tag.icon as TagIconName}
                      label={tag.name}
                      show_icon={!!tag.icon}
                      tip={message_chip_tip(t, "label", tag.name)}
                      variant={
                        tag.color ? hex_to_variant(tag.color) : "neutral"
                      }
                    />
                  ))}
                  {named_tags.length > 3 && (
                    <span className="shrink-0 text-xs text-txt-muted">
                      +{format_number(named_tags.length - 3)}
                    </span>
                  )}
                </div>
              )}

              {email.has_attachment && (
                <span
                  aria-label={t("mail.has_attachments")}
                  className={cn(
                    "flex-shrink-0 inline-flex items-center",
                    email.is_read ? "text-txt-muted" : "text-txt-secondary",
                  )}
                  data-testid="attachment-indicator"
                  role="img"
                  title={t("mail.has_attachments")}
                >
                  <PaperClipIcon className="w-3.5 h-3.5" />
                </span>
              )}

              {text_state.is_subject_pending ? (
                <SkeletonLine className="text-sm w-2/5 shrink-0" />
              ) : (
                <div
                  data-mail-text=""
                  className={cn(
                    "text-sm whitespace-nowrap truncate select-text",
                    text_state.is_preview_pending && show_email_preview
                      ? "max-w-[60%] shrink-0"
                      : "min-w-[40%] flex-1",
                    show_email_preview && (search_preview_node || email.preview)
                      ? "text-txt-muted"
                      : email.is_read
                        ? "text-txt-tertiary"
                        : "text-txt-primary",
                  )}
                >
                  <span
                    className={cn(
                      "truncate",
                      email.is_read
                        ? "font-normal text-txt-tertiary"
                        : "font-medium text-txt-primary",
                    )}
                    dir="auto"
                  >
                    {text_state.is_unreadable
                      ? t(
                          email.payload_unavailable || text_state.is_stalled
                            ? "common.message_temporarily_unavailable"
                            : "mail.encrypted_message_unavailable",
                        )
                      : strip_preview_filler(email.subject) ||
                        t("mail.no_subject")}
                  </span>
                  {show_email_preview &&
                    (search_preview_node || email.preview) && (
                      <span className="text-txt-muted" dir="auto">
                        {" - "}
                        {search_preview_node ||
                          (email.preview === RATCHET_UNDECRYPTABLE_SENTINEL ||
                          email.preview === PGP_UNDECRYPTABLE_SENTINEL
                            ? t("mail.encrypted_message_unavailable")
                            : truncate_preview(
                                email.preview,
                                preferences.low_network_mode ? 80 : undefined,
                              ))}
                      </span>
                    )}
                </div>
              )}
              {text_state.is_preview_pending && show_email_preview && (
                <div className="flex-1 min-w-0 opacity-60">
                  <SkeletonLine className="text-sm w-4/5" />
                </div>
              )}
              {listed_attachments && listed_attachments.length > 0 && (
                <div
                  className={cn(
                    "mail_row_attachments hidden md:flex items-center gap-1.5 mt-1.5 mb-1",
                    show_hover_actions &&
                      "group-[:hover:not([data-menu-used])]:invisible group-[:has(:focus-visible):not([data-menu-used])]:invisible",
                  )}
                  data-testid="attachment-chips-container"
                >
                  {listed_attachments.slice(0, 3).map((att) => (
                    <ErrorBoundary key={att.id} fallback={null} reset_key={att}>
                      <AttachmentChip
                        content_type={att.content_type}
                        filename={att.filename}
                        muted={email.is_read}
                        type_label={att.type_label}
                      />
                    </ErrorBoundary>
                  ))}
                  {listed_attachments.length > 3 && (
                    <span className="text-xs text-txt-muted">
                      {t("mail.attachment_chips_more", {
                        count: listed_attachments.length - 3,
                      })}
                    </span>
                  )}
                </div>
              )}
            </div>

            <span className={cn(MAIL_ROW_LAYOUT.mobile_date, "text-txt-muted")}>
              {email.sending_limited ? (
                <SendingLimitedMark />
              ) : (
                format_mobile_timestamp(email.timestamp)
              )}
            </span>
          </div>

          <div className={MAIL_ROW_LAYOUT.meta}>
            {has_new_reaction && (
              <span
                aria-label={t("mail.new_reaction")}
                className={cn(
                  "flex-shrink-0 inline-flex items-center text-[var(--accent-color,#3b82f6)]",
                  show_hover_actions &&
                    "group-[:hover:not([data-menu-used])]:invisible group-[:has(:focus-visible):not([data-menu-used])]:invisible",
                )}
                data-testid="new-reaction-badge"
                role="img"
                title={t("mail.new_reaction")}
              >
                <FaceSmileIcon className="h-4 w-4" />
              </span>
            )}

            {email.is_starred && (
              <StarIconSolid
                className={cn(
                  "w-3.5 h-3.5 text-amber-600 dark:text-amber-400 flex-shrink-0",
                  show_hover_actions &&
                    "group-[:hover:not([data-menu-used])]:invisible group-[:has(:focus-visible):not([data-menu-used])]:invisible",
                )}
              />
            )}

            <span
              className={cn(
                "text-xs text-txt-muted tabular-nums whitespace-nowrap",
                email.sending_limited
                  ? "order-last inline-flex items-center"
                  : show_hover_actions &&
                      "group-[:hover:not([data-menu-used])]:invisible group-[:has(:focus-visible):not([data-menu-used])]:invisible",
              )}
            >
              {email.sending_limited ? <SendingLimitedMark /> : email.timestamp}
            </span>
          </div>

          {show_hover_actions && (
            <RowActions
              trailing={email.sending_limited && <SendingLimitedMark />}
            >
              {show_unsubscribe_chip && <RowUnsubscribeChip email={email} />}

              {on_toggle_read && (
                <RowActionButton
                  label={
                    email.is_read
                      ? t("mail.mark_as_unread")
                      : t("mail.mark_as_read")
                  }
                  on_click={() => on_toggle_read(email)}
                >
                  <ReadToggleIcon
                    className="size-[18px] text-txt-secondary"
                    is_read={email.is_read}
                  />
                </RowActionButton>
              )}

              {on_toggle_star && (
                <StarToggleButton
                  email={email}
                  on_toggle_star={on_toggle_star}
                />
              )}

              {is_trash_view && on_restore && (
                <RowActionButton
                  label={t("mail.restore")}
                  on_click={() => on_restore(email)}
                >
                  <ArrowUturnLeftIcon className="size-[18px] text-txt-secondary rtl:-scale-x-100" />
                </RowActionButton>
              )}

              {is_archive_view && on_move_to_inbox && (
                <RowActionButton
                  label={t("mail.move_to_inbox")}
                  on_click={() => on_move_to_inbox(email)}
                >
                  <InboxIcon className="size-[18px] text-txt-secondary" />
                </RowActionButton>
              )}

              {is_spam_view && on_mark_not_spam && (
                <RowActionButton
                  label={t("mail.not_spam")}
                  on_click={() => on_mark_not_spam(email)}
                  tip={`${t("mail.not_spam")} - ${t("mail.not_spam_reports_domains")}`}
                >
                  <NotSpamIcon className="size-[18px] text-txt-secondary" />
                </RowActionButton>
              )}

              {!is_trash_view && !is_archive_view && on_archive && (
                <RowActionButton
                  label={t("mail.archive_action")}
                  on_click={() => on_archive(email)}
                >
                  <ArchiveBoxArrowDownIcon className="size-[18px] text-txt-secondary" />
                </RowActionButton>
              )}

              {!is_trash_view &&
                !is_spam_view &&
                !is_outgoing &&
                on_spam &&
                is_spam_reportable(email) && (
                  <RowActionButton
                    label={t("mail.report_spam")}
                    on_click={() => on_spam(email)}
                  >
                    <ReportSpamIcon className="size-[18px] text-txt-secondary" />
                  </RowActionButton>
                )}

              {on_delete && (
                <RowActionButton
                  label={
                    current_view === "scheduled"
                      ? t("mail.cancel_scheduled_email")
                      : is_list_email_in_trash(email, current_view)
                        ? t("mail.delete_permanently")
                        : t("mail.move_to_trash")
                  }
                  on_click={() => on_delete(email)}
                >
                  <TrashIcon className="size-[18px] text-txt-secondary" />
                </RowActionButton>
              )}
            </RowActions>
          )}
        </div>
      );
    },
  ),
);
