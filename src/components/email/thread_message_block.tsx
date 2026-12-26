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
import { useState } from "react";
import { FolderIcon as MenuFolderIcon } from "@heroicons/react/24/solid";
import { request_undecryptable_recovery } from "@/services/crypto/undecryptable_recovery";
import { MessageBodySkeleton } from "@/components/email/message_body_skeleton";
import type { ThreadMessageBlockProps } from "./use_thread_message_block";

import { quotable_source } from "@/lib/html_text";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  StarIcon as StarIconSolid,
  ArchiveBoxIcon,
  TrashIcon,
  PrinterIcon,
  ShieldExclamationIcon,
  NoSymbolIcon,
  CodeBracketIcon,
  FunnelIcon,
  DocumentTextIcon,
  ClipboardDocumentIcon,
  FolderIcon,
  MoonIcon,
  SunIcon,
  InformationCircleIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  PaperClipIcon,
  EllipsisVerticalIcon,
  LanguageIcon,
} from "@heroicons/react/20/solid";
import { ChevronDownIcon, CheckIcon } from "@heroicons/react/16/solid";
import { IslandDivider, IslandIconButton, Tooltip } from "@aster/ui";

import { render_collapsed_thread_message } from "./thread_message_collapsed";
import { use_thread_message_block } from "./use_thread_message_block";

import { ReadToggleIcon } from "@/components/email/read_state_icons";
import {
  can_report_message_spam,
  phishing_menu_state,
  use_phishing_reported,
} from "@/components/email/viewer_shared/report_phishing";
import {
  NotSpamIcon,
  ReportPhishingIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import { copy_text_or_throw } from "@/utils/copy_text";
import {
  trust_source_for_display,
  is_aster_trusted_sender,
  is_spam_reportable,
} from "@/lib/utils";
import { EmailTag } from "@/components/ui/email_tag";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown_menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { OfficialBadge } from "@/components/email/official_badge";
import { PriorityBadge } from "@/components/email/priority_badge";
import { priority_from_headers } from "@/services/mail_priority";
import { VerifiedSenderBadge } from "@/components/email/verified_sender_badge";
import { EmailAuthIndicator } from "@/components/email/email_auth_indicator";
import {
  SenderIdentityMark,
  SenderIdentityNotice,
} from "@/components/email/banners/sender_identity_notice";
import { SenderTrustBanner } from "@/components/email/banners/sender_trust_banner";
import { RepeatedDeliveryNotice } from "@/components/email/banners/repeated_delivery_notice";
import { summarize_email_authentication } from "@/utils/email_authentication";
import { catch_all_reply_address } from "@/services/catch_all_sender";
import { remember_inline_forward_from } from "@/components/email/delivery_reply_address";
import { show_toast } from "@/components/toast/simple_toast";
import { AttachmentList } from "@/components/email/attachment_list";
import { InlineReplyComposer } from "@/components/email/inline_reply_composer";
import { build_reply_recipient_for_message } from "@/components/email/build_reply_recipient";
import { get_cached_iframe_height } from "@/components/email/sandboxed_email_renderer";
import { UNMEASURED_PLACEHOLDER_HEIGHT } from "@/components/email/sandboxed_email_renderer/helpers";
import { ThreadMessageBody } from "@/components/email/thread_message_body";
import { SpamReasonsBanner } from "@/components/email/banners/spam_reasons_banner";
import { TranslationBanner } from "@/components/email/banners/translation_banner";
import { use_translation_sources } from "@/components/email/hooks/use_translation_sources";
import { request_translation } from "@/components/email/translation_request_store";
import { PendingSendStatus } from "@/components/email/pending_send_status";
import { ThreadMessageActions } from "@/components/email/thread_message_actions";
import {
  MessageNoticeRow,
  blocked_tracker_count,
  external_content_action,
  type UnsubscribeNoticeState,
} from "@/components/email/message_notice_row";
import { MessageDetailsModal } from "@/components/email/message_details_modal";
import { MessageDetailCard } from "@/components/email/message_detail_card";
import { SenderProfileTrigger } from "@/components/profile/sender_profile_trigger";
import { PgpPasswordProtectedMessage } from "@/components/email/pgp_password_prompt";
import {
  emit_mail_soft_refresh,
  emit_refresh_requested,
} from "@/hooks/mail_events";
import { request_external_link } from "@/utils/external_link_request";
import {
  add_kept_sender,
  is_sender_kept,
} from "@/utils/kept_unsubscribe_senders";
import { use_preferences } from "@/contexts/preferences_context";
import { use_trust_image_domain } from "@/hooks/use_image_domain_trust";
import { folder_option_indent } from "@/hooks/use_folders/tree";
import { SenderLogoBoundary } from "@/contexts/sender_logo_context";
import { SETTINGS_ANCHORS, open_settings_target } from "@/lib/settings_links";
import { ForwardedViaLine } from "@/components/email/shared/forwarded_via_line";
import { use_forward_as_attachment } from "@/components/compose/use_forward_as_attachment";
import { has_text_selection_within } from "@/lib/text_selection";
import { GhostMaskIcon } from "@/components/icons/alias_icons";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import { MessageHeaderDate } from "@/components/email/message_header_date";
import { UnopenedMessageNotice } from "@/components/email/unopened_message_notice";
import { use_unavailable_retry } from "@/components/email/use_unavailable_retry";
import { queue_rule_seed } from "@/stores/mail_rules_store";
import { sender_to_rule_seed } from "@/components/mail_rules/search_filter_seed";
import {
  build_recipient_summary_labels,
  is_primary_address,
} from "@/utils/recipient_summary";

export function ThreadMessageBlock(
  props: ThreadMessageBlockProps,
): React.ReactElement {
  const {
    message,
    is_own_message,
    is_expanded,
    is_single_message = false,
    is_last_in_thread = false,
    is_last_displayed = true,
    on_toggle,
    is_starred = false,
    is_read = true,
    on_star_toggle,
    on_toggle_read,
    on_reply,
    on_reply_all,
    on_forward,
    on_archive,
    on_trash,
    on_print,
    on_report_phishing,
    on_block_sender,
    on_spam,
    on_not_spam,
    folders = [],
    message_folder_tokens,
    on_move_to_folder,
    force_dark_mode = false,
    disable_auto_dark_mode = false,
    on_toggle_dark_mode,
    show_inline_reply,
    inline_reply_thread_token,
    inline_reply_references,
    inline_reply_is_external,
    on_close_inline_reply,
    inline_mode = "reply",
    on_set_inline_mode,
    on_draft_saved,
    existing_draft,
    size_bytes,
    on_unsubscribe,
    on_manual_unsubscribed,
    unsubscribe_url,
    unsubscribe_sender,
    on_load_external_content,
    island_ref,
  } = props;
  const state = use_thread_message_block(props);
  const { preferences, update_preference } = use_preferences();
  const [effective_dark_mode, set_effective_dark_mode] =
    useState(force_dark_mode);
  const trust_image_domain = use_trust_image_domain();
  const phishing_reported = use_phishing_reported(message.id);

  use_unavailable_retry(message.id, !!message.payload_unavailable);
  const phishing_menu = phishing_menu_state({
    item_type: message.item_type,
    is_own_message,
    system_origin: message.system_origin,
    is_external: message.is_external,
    in_spam: !!on_not_spam,
    is_reported: phishing_reported,
  });
  const show_report_spam =
    !!on_spam &&
    can_report_message_spam({
      item_type: message.item_type,
      is_own_message,
      in_spam: !!on_not_spam,
      is_spam: message.is_spam,
      system_origin: message.system_origin,
      is_external: message.is_external,
    });
  const show_not_spam = !!on_not_spam && phishing_menu.show_not_spam;
  const show_report_phishing =
    !!on_report_phishing && phishing_menu.report_phishing !== "hidden";
  const show_block_sender =
    !!on_block_sender && !is_own_message && is_spam_reportable(message);
  const show_report_group =
    show_report_spam ||
    show_not_spam ||
    show_report_phishing ||
    show_block_sender;
  const forward_mail_as_attachment = use_forward_as_attachment();
  const {
    t,
    auth,
    format_email_detail,
    viewing_source,
    set_viewing_source,
    wrap_source,
    set_wrap_source,
    show_details_modal,
    set_show_details_modal,
    unsub_state,
    set_unsub_state,
    set_password_unlocked_body,
    password_protected,
    clean_body,
    lockdown_active,
    image_grant_allowed,
    offered_image_domain,
    is_system,
    is_ghost_sender,
    show_sender_name,
    show_sender_email,
    sender_trust,
    received_on_address,
    alias_delivery,
    delivered_to_address,
    is_ratchet_undecryptable,
    is_plain_text,
    translation,
    load_remote_content,
    sanitized_content,
    is_sanitize_pending,
    is_decrypt_pending,
    effective_html,
    inline_refs,
    show_as_text,
    plain_view,
    can_toggle_plain_view,
    toggle_plain_view,
    plain_text_html,
    name,
    can_collapse,
  } = state;
  const recipient_labels = build_recipient_summary_labels(
    message.to_recipients,
    message.cc_recipients,
    (email) => is_primary_address(email, auth?.user?.email),
    t("common.me"),
  );

  const { target_name, sources: translation_sources } =
    use_translation_sources();
  const can_translate =
    !viewing_source &&
    !password_protected &&
    !is_decrypt_pending &&
    !is_ratchet_undecryptable &&
    !message.payload_unavailable &&
    message.item_type !== "draft" &&
    !!(message.body || message.html_content);
  const pending_body_height = is_sanitize_pending
    ? get_cached_iframe_height(message.id)
    : undefined;
  const shows_full_message =
    !message.is_deleted &&
    (is_expanded || is_last_in_thread || is_single_message);

  const wrap_in_island = (
    content: React.ReactNode,
    reply: React.ReactNode = null,
  ) => (
    <SenderLogoBoundary allowed={sender_logo_auth_ok(message)}>
      <div ref={island_ref} className="overflow-hidden">
        {content}
        {reply}
      </div>
    </SenderLogoBoundary>
  );

  const render_inline_reply_island = (on_close: () => void) => {
    const is_own_msg = message.item_type === "sent";
    const {
      recipient_name: inline_recipient_name,
      recipient_email: inline_recipient_email,
    } = build_reply_recipient_for_message(
      message,
      auth?.user?.email ? [auth.user.email] : undefined,
    );

    const original_cc_emails =
      message.cc_recipients?.map((r) => r.email).filter(Boolean) ?? [];

    const all_to_emails =
      message.to_recipients?.map((r) => r.email).filter(Boolean) ?? [];

    const inline_reply_from = is_own_msg
      ? message.sender_email
      : (delivered_to_address ??
        catch_all_reply_address(message.raw_headers, [
          ...all_to_emails,
          ...original_cc_emails,
        ]));

    if (inline_mode === "forward") {
      remember_inline_forward_from(message, inline_reply_from);
    }

    return (
      <div
        key="inline_reply"
        className="overflow-hidden"
        role="presentation"
        onClick={(e) => e.stopPropagation()}
      >
        <IslandDivider />
        <InlineReplyComposer
          existing_draft={existing_draft}
          inline_mode={inline_mode}
          is_external={inline_reply_is_external}
          on_close={on_close}
          on_draft_saved={on_draft_saved}
          on_set_inline_mode={on_set_inline_mode}
          original_body={
            is_ratchet_undecryptable ? "" : quotable_source(message)
          }
          original_cc={original_cc_emails}
          original_email_id={message.id}
          original_rfc_message_id={inline_reply_references}
          original_subject={message.subject}
          original_timestamp={message.timestamp}
          original_to={all_to_emails}
          quote_sender_email={
            is_own_msg ? undefined : message.display_sender_email
          }
          quote_sender_name={
            !is_own_msg && message.display_sender_email
              ? message.display_sender_name || message.sender_name
              : undefined
          }
          recipient_email={inline_recipient_email}
          recipient_name={inline_recipient_name}
          reply_from_address={inline_reply_from}
          sender_email={message.sender_email}
          sender_name={message.sender_name}
          thread_token={inline_reply_thread_token}
        />
      </div>
    );
  };

  const external_action =
    !lockdown_active && on_load_external_content
      ? external_content_action(
          sanitized_content.report?.blocked_items,
          image_grant_allowed,
        )
      : null;
  const tracker_count = blocked_tracker_count(
    sanitized_content.report?.blocked_items,
  );
  const sender_kept = is_sender_kept(
    preferences.kept_unsubscribe_senders,
    unsubscribe_sender ?? "",
  );
  const unsubscribe_notice_state: UnsubscribeNoticeState | null = sender_kept
    ? null
    : unsub_state === "manual"
      ? unsubscribe_url && !lockdown_active
        ? "manual"
        : null
      : (unsub_state === "idle" || unsub_state === "loading") && on_unsubscribe
        ? unsub_state
        : null;
  const marks_hidden = sender_trust?.show_identity_marks === false;
  const shown_address = sender_trust ? sender_trust.address : show_sender_email;
  const auth_summary = summarize_email_authentication(message);
  const auth_failed_checks =
    auth_summary?.verdict === "failed"
      ? new Set(
          auth_summary.checks
            .filter((check) => check.status === "fail")
            .map((check) => check.check),
        )
      : null;

  if (message.is_deleted) {
    return wrap_in_island(
      <div className="px-4 py-3 text-sm italic text-txt-muted">
        {t("mail.message_deleted")}
      </div>,
    );
  }

  if (!shows_full_message) {
    return wrap_in_island(
      <>
        {render_collapsed_thread_message(props, state)}
        {!message.is_deleted && !!message.reactions?.length && (
          <div onClick={(e) => e.stopPropagation()}>
            <ThreadMessageActions reactions_only message={message} />
          </div>
        )}
      </>,
    );
  }

  return wrap_in_island(
    <div key="expanded" className="overflow-hidden">
      <div
        className={`@container/msg-row group flex items-start gap-3 ps-4 pe-2 pt-3 pb-3 ${can_collapse ? "cursor-pointer select-none" : ""}`}
        data-ripple={can_collapse ? "" : undefined}
        role={can_collapse ? "button" : undefined}
        tabIndex={can_collapse ? 0 : undefined}
        onClick={
          can_collapse
            ? (e) => {
                e.stopPropagation();
                if (!e.currentTarget.contains(e.target as Node)) return;
                if (has_text_selection_within(e.currentTarget)) return;
                on_toggle();
              }
            : undefined
        }
        onKeyDown={
          can_collapse
            ? (e) => {
                if (e.target !== e.currentTarget) return;
                if (e["key"] === "Enter" || e["key"] === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  on_toggle();
                }
              }
            : undefined
        }
      >
        {is_own_message ? (
          <ProfileAvatar
            use_domain_logo
            className="flex-shrink-0 mt-0.5 select-none"
            email={message.sender_email}
            name={message.sender_name}
            sender_authenticated={is_aster_trusted_sender(message)}
            size="md"
          />
        ) : (
          <SenderProfileTrigger
            className="flex-shrink-0 mt-0.5 select-none rounded-full hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            email={message.sender_email}
            name={sender_trust ? sender_trust.name : message.sender_name}
            plain={marks_hidden}
            sender_authenticated={
              !marks_hidden && is_aster_trusted_sender(message)
            }
          >
            <ProfileAvatar
              use_domain_logo
              email={show_sender_email}
              name={show_sender_name}
              plain={marks_hidden}
              sender_authenticated={
                !marks_hidden &&
                is_aster_trusted_sender(
                  trust_source_for_display(message, show_sender_email),
                )
              }
              size="md"
            />
          </SenderProfileTrigger>
        )}
        <div className="flex-1 min-w-0">
          <div
            className={`flex items-center gap-x-1.5 gap-y-1 min-w-0 flex-wrap`}
          >
            {is_own_message ? (
              <span
                data-selectable
                className="text-sm font-semibold truncate text-txt-primary max-w-full"
              >
                {name}
              </span>
            ) : (
              <SenderProfileTrigger
                className="text-sm font-semibold truncate text-txt-primary max-w-full hover:underline underline-offset-2 focus:outline-none"
                email={message.sender_email}
                name={sender_trust ? sender_trust.name : message.sender_name}
                plain={marks_hidden}
                selectable
                sender_authenticated={
                  !marks_hidden && is_aster_trusted_sender(message)
                }
              >
                {name}
              </SenderProfileTrigger>
            )}
            <SenderIdentityMark message={message} />
            {!is_own_message && !sender_trust?.warning && !marks_hidden && (
              <OfficialBadge className="flex-shrink-0" sender={message} />
            )}
            {!is_own_message &&
              (!sender_trust || sender_trust.show_verified_badge === true) && (
                <VerifiedSenderBadge
                  className="flex-shrink-0"
                  domain={message.sender_verified_domain}
                  shown_email={show_sender_email}
                />
              )}
            {message.item_type === "received" && (
              <EmailAuthIndicator
                className="min-w-0 max-w-full flex-shrink-0"
                on_show_details={() => set_show_details_modal(true)}
                results={message}
                sender_email={message.sender_email}
                unverified={sender_trust?.auth_state === "unverified"}
              />
            )}
            {is_ghost_sender && (
              <Tooltip tip={t("common.ghost_mode_tooltip")}>
                <EmailTag
                  className="flex-shrink-0"
                  icon={<GhostMaskIcon className="w-full h-full" />}
                  label={t("common.ghost_label")}
                  muted={is_read}
                  size="sm"
                  variant="purple"
                />
              </Tooltip>
            )}
            {shown_address && shown_address !== name && (
              <span
                data-selectable
                className={`min-w-0 truncate text-xs leading-5 text-txt-muted max-w-full ${sender_trust ? "" : "hidden sm:inline"}`}
              >
                <bdi>&lt;{shown_address}&gt;</bdi>
              </span>
            )}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5">
            <Popover>
              <PopoverTrigger asChild>
                <button
                  className="group -ms-1.5 flex min-w-0 max-w-full items-center gap-1 rounded-[var(--aster-radius-control)] px-1.5 py-0.5 text-start text-xs text-txt-muted transition-colors hover:bg-[var(--aster-island-hover)] hover:text-txt-primary data-[state=open]:bg-[var(--aster-island-hover)] data-[state=open]:text-txt-primary"
                  onClick={(e) => e.stopPropagation()}
                >
                  {recipient_labels.length > 0
                    ? t("mail.to_recipients_prefix", {
                        recipients: recipient_labels.join(", "),
                      })
                    : is_own_message
                      ? ""
                      : t("mail.to_recipients_prefix", {
                          recipients: t("common.me"),
                        })}
                  <ChevronDownIcon className="h-3.5 w-3.5 flex-shrink-0 stroke-[2.25] transition-transform duration-150 group-data-[state=open]:rotate-180" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                data-message-details=""
                data-selectable=""
                className="select-text w-[28rem] max-w-[calc(100vw-2rem)] max-h-[min(var(--radix-popover-content-available-height,80dvh),40rem)] overflow-y-auto overscroll-contain p-4"
                collisionPadding={12}
                side="bottom"
                sideOffset={6}
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
              >
                <MessageDetailCard
                  auth_results={
                    message.item_type === "received" ? message : null
                  }
                  bcc_recipients={message.bcc_recipients}
                  cc_recipients={message.cc_recipients}
                  date_label={format_email_detail(new Date(message.timestamp))}
                  delivered_to_address={delivered_to_address}
                  plain_avatar={marks_hidden}
                  sender_authenticated={
                    !marks_hidden &&
                    is_aster_trusted_sender(
                      trust_source_for_display(message, show_sender_email),
                    )
                  }
                  sender_email={shown_address}
                  sender_name={show_sender_name}
                  subject={message.subject || t("mail.no_subject")}
                  to_recipients={message.to_recipients}
                />
              </PopoverContent>
            </Popover>
            {alias_delivery && <AliasDeliveryTag delivery={alias_delivery} />}
          </div>
          {!is_own_message && <ForwardedViaLine sender={message} />}
          {received_on_address && (
            <span className="block w-fit max-w-full truncate text-xs text-txt-muted mt-0.5">
              {t("mail.received_on_prefix", { address: received_on_address })}
            </span>
          )}
        </div>

        <div className="flex flex-shrink-0 items-center gap-0.5 -mt-1.5 -me-0.5 select-none">
          <PriorityBadge
            class_name="me-1"
            priority={priority_from_headers(message.raw_headers)}
          />
          <MessageHeaderDate
            class_name="pe-1.5 max-w-[45cqw]"
            timestamp={message.timestamp}
          />
          <IslandIconButton
            active={is_starred}
            label={is_starred ? t("mail.unstar") : t("mail.star")}
            onClick={(e) => {
              e.stopPropagation();
              on_star_toggle?.();
            }}
          >
            {is_starred ? (
              <StarIconSolid className="text-amber-400" />
            ) : (
              <StarIcon />
            )}
          </IslandIconButton>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <IslandIconButton
                label={t("common.more")}
                onClick={(e) => e.stopPropagation()}
              >
                <EllipsisVerticalIcon />
              </IslandIconButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="min-w-52"
              collisionPadding={12}
            >
              {on_reply && !is_system && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_reply(message);
                  }}
                >
                  <ArrowUturnLeftIcon className="w-4 h-4 me-2 rtl:-scale-x-100" />
                  {t("mail.reply")}
                </DropdownMenuItem>
              )}
              {on_reply_all && !is_system && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_reply_all(message);
                  }}
                >
                  <ArrowUturnLeftIcon className="w-4 h-4 me-2 rtl:-scale-x-100" />
                  {t("mail.reply_all")}
                </DropdownMenuItem>
              )}
              {on_forward && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_forward(message);
                  }}
                >
                  <ArrowUturnRightIcon className="w-4 h-4 me-2 rtl:-scale-x-100" />
                  {t("mail.forward")}
                </DropdownMenuItem>
              )}
              {on_forward && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    void forward_mail_as_attachment([message.id]);
                  }}
                >
                  <PaperClipIcon className="w-4 h-4 me-2" />
                  {t("mail.forward_as_attachment")}
                </DropdownMenuItem>
              )}
              {(on_reply && !is_system) ||
              (on_reply_all && !is_system) ||
              on_forward ? (
                <DropdownMenuSeparator />
              ) : null}
              {message.item_type !== "sent" && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_toggle_read?.();
                  }}
                >
                  <ReadToggleIcon className="w-4 h-4 me-2" is_read={is_read} />
                  {is_read ? t("mail.mark_unread") : t("mail.mark_read")}
                </DropdownMenuItem>
              )}
              {on_archive && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_archive(message);
                  }}
                >
                  <ArchiveBoxIcon className="w-4 h-4 me-2" />
                  {t("mail.archive_action")}
                </DropdownMenuItem>
              )}
              {on_trash && (
                <DropdownMenuItem
                  className={
                    message.is_trashed ||
                    !(
                      (show_report_spam && on_spam) ||
                      (show_report_phishing && on_report_phishing) ||
                      show_block_sender
                    )
                      ? "text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                      : undefined
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    on_trash(message);
                  }}
                >
                  <TrashIcon className="w-4 h-4 me-2" />
                  {message.is_trashed
                    ? t("mail.delete_permanently")
                    : t("mail.move_to_trash")}
                </DropdownMenuItem>
              )}
              {folders.length > 0 && on_move_to_folder && (
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <FolderIcon className="w-4 h-4 me-2" />
                    {t("mail.move_to_folder")}
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="w-48">
                    {folders.map((folder) => {
                      const is_current = (message_folder_tokens ?? []).includes(
                        folder.id,
                      );

                      return (
                        <DropdownMenuItem
                          key={folder.id}
                          onSelect={(e) => {
                            e.preventDefault();
                            on_move_to_folder(message, folder.id);
                          }}
                        >
                          {folder.depth ? (
                            <span
                              aria-hidden="true"
                              className="flex-shrink-0"
                              style={{
                                width: folder_option_indent(folder.depth),
                              }}
                            />
                          ) : null}
                          {is_current && (
                            <CheckIcon className="me-0.5 h-3 w-3 flex-shrink-0" />
                          )}
                          <MenuFolderIcon
                            aria-hidden="true"
                            className="w-4 h-4 flex-shrink-0 me-2"
                            style={{ color: folder.color || "#3b82f6" }}
                          />
                          <span className="truncate">{folder.name}</span>
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              )}
              <DropdownMenuSeparator />
              {on_print && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_print(message);
                  }}
                >
                  <PrinterIcon className="w-4 h-4 me-2" />
                  {t("mail.print")}
                </DropdownMenuItem>
              )}
              {on_toggle_dark_mode && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_toggle_dark_mode(!effective_dark_mode);
                  }}
                >
                  {effective_dark_mode ? (
                    <SunIcon className="w-4 h-4 me-2" />
                  ) : (
                    <MoonIcon className="w-4 h-4 me-2" />
                  )}
                  {effective_dark_mode
                    ? t("mail.exit_dark_mode")
                    : t("mail.view_dark_mode")}
                </DropdownMenuItem>
              )}
              {can_toggle_plain_view && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle_plain_view();
                  }}
                >
                  <DocumentTextIcon className="w-4 h-4 me-2" />
                  {plain_view
                    ? t("mail.show_original")
                    : t("mail.show_plain_text")}
                </DropdownMenuItem>
              )}
              {can_translate && (
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <LanguageIcon className="w-4 h-4 me-2" />
                    {t("mail.translation_translate_to", {
                      language: target_name,
                    })}
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="w-48">
                    <DropdownMenuLabel>
                      {t("mail.translation_message_language")}
                    </DropdownMenuLabel>
                    {translation_sources.map((source) => (
                      <DropdownMenuItem
                        key={source.code}
                        onClick={(e) => {
                          e.stopPropagation();
                          request_translation(message.id, source.code);
                        }}
                      >
                        {source.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              )}
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  set_viewing_source(!viewing_source);
                }}
              >
                <CodeBracketIcon className="w-4 h-4 me-2" />
                {viewing_source ? t("mail.hide_source") : t("mail.view_source")}
              </DropdownMenuItem>
              {!is_own_message && message.sender_email && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    queue_rule_seed(
                      sender_to_rule_seed(
                        message.sender_email,
                        t("mail_rules.untitled_rule_name"),
                      ),
                    );
                    window.dispatchEvent(
                      new CustomEvent("navigate-settings", {
                        detail: "filters",
                      }),
                    );
                  }}
                >
                  <FunnelIcon className="w-4 h-4 me-2" />
                  {t("mail_rules.create_from_message")}
                </DropdownMenuItem>
              )}
              {show_report_group && <DropdownMenuSeparator />}
              {show_report_spam && on_spam && (
                <DropdownMenuItem
                  className="text-amber-600 dark:text-amber-400"
                  onClick={(e) => {
                    e.stopPropagation();
                    on_spam(message);
                  }}
                >
                  <ReportSpamIcon className="w-4 h-4 me-2" />
                  {t("mail.report_spam")}
                </DropdownMenuItem>
              )}
              {show_not_spam && on_not_spam && (
                <DropdownMenuItem
                  title={t("mail.not_spam_reports_domains")}
                  onClick={(e) => {
                    e.stopPropagation();
                    on_not_spam(message);
                  }}
                >
                  <NotSpamIcon className="w-4 h-4 me-2" />
                  {t("mail.not_spam")}
                </DropdownMenuItem>
              )}
              {show_report_phishing && on_report_phishing && (
                <DropdownMenuItem
                  className="text-red-600 dark:text-red-400"
                  disabled={phishing_menu.report_phishing === "reported"}
                  onClick={(e) => {
                    e.stopPropagation();
                    on_report_phishing(message);
                  }}
                >
                  <ReportPhishingIcon className="w-4 h-4 me-2" />
                  {phishing_menu.report_phishing === "reported"
                    ? t("common.reported_as_phishing")
                    : t("common.report_phishing")}
                </DropdownMenuItem>
              )}
              {show_block_sender && on_block_sender && (
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    on_block_sender(message);
                  }}
                >
                  <NoSymbolIcon className="w-4 h-4 me-2 text-red-500" />
                  <span className="text-red-500">{t("mail.block_sender")}</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  copy_text_or_throw(message.id)
                    .then(() => {
                      show_toast(t("common.message_id_copied"), "success");
                    })
                    .catch(() =>
                      show_toast(t("common.failed_to_copy"), "error"),
                    );
                }}
              >
                <ClipboardDocumentIcon className="w-4 h-4 me-2" />
                {t("mail.copy_message_id")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  set_show_details_modal(true);
                }}
              >
                <InformationCircleIcon className="w-4 h-4 me-2" />
                {t("mail.message_details")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <MessageDetailsModal
        is_open={show_details_modal}
        message={message}
        on_close={() => set_show_details_modal(false)}
        size_bytes={size_bytes}
      />

      {message.item_type === "received" && auth_failed_checks && (
        <div className="mx-4 mt-2 mb-3 rounded-xl bg-[#dc2626]">
          <div className="flex items-center gap-2 px-3 py-2">
            <ShieldExclamationIcon className="w-4 h-4 text-white flex-shrink-0" />
            <p className="text-[13px] text-white leading-snug flex-1 min-w-0">
              {t("common.auth_fail_banner_body")}
            </p>
            <Popover>
              <PopoverTrigger asChild>
                <button
                  aria-label={t("common.auth_fail_banner_title")}
                  className="flex-shrink-0 text-white/80 hover:text-white transition-colors"
                  type="button"
                  onClick={(e) => e.stopPropagation()}
                >
                  <InformationCircleIcon className="w-4 h-4" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                className="max-w-xs space-y-2 text-[12px] leading-snug"
                side="bottom"
              >
                <p>{t("common.auth_fail_tooltip_intro")}</p>
                {auth_failed_checks.has("spf") && (
                  <p>
                    <span className="font-semibold">SPF: </span>
                    {t("common.auth_fail_tooltip_spf")}
                  </p>
                )}
                {auth_failed_checks.has("dkim") && (
                  <p>
                    <span className="font-semibold">DKIM: </span>
                    {t("common.auth_fail_tooltip_dkim")}
                  </p>
                )}
                {auth_failed_checks.has("dmarc") && (
                  <p>
                    <span className="font-semibold">DMARC: </span>
                    {t("common.auth_fail_tooltip_dmarc")}
                  </p>
                )}
              </PopoverContent>
            </Popover>
          </div>
        </div>
      )}

      <SenderTrustBanner trust={sender_trust} />
      <RepeatedDeliveryNotice message_id={message.id} />
      <SenderIdentityNotice message={message} />

      <MessageNoticeRow
        external_action={external_action}
        image_domain={offered_image_domain}
        tracker_count={tracker_count}
        on_keep_subscription={() => {
          set_unsub_state("done");
          if (!unsubscribe_sender) return;
          update_preference(
            "kept_unsubscribe_senders",
            add_kept_sender(
              preferences.kept_unsubscribe_senders,
              unsubscribe_sender,
            ),
            true,
          );
        }}
        on_load_external_content={(types) =>
          on_load_external_content?.(message.id, types)
        }
        on_open_image_settings={() =>
          open_settings_target({
            section: "security",
            anchor: SETTINGS_ANCHORS.images,
          })
        }
        on_open_unsubscribe_page={async () => {
          if (!unsubscribe_url) return;
          if (
            !(await request_external_link(unsubscribe_url, null, "unsubscribe"))
          )
            return;
          set_unsub_state("done");
          on_manual_unsubscribed?.();
        }}
        on_trust_image_domain={trust_image_domain}
        on_unsubscribe={async () => {
          if (!on_unsubscribe) return;
          set_unsub_state("loading");
          const result = await on_unsubscribe();

          set_unsub_state(result === "success" ? "done" : "manual");
        }}
        unsubscribe_state={unsubscribe_notice_state}
      />

      {message.item_type === "received" &&
        on_not_spam &&
        message.is_spam === true &&
        (message.spam_signals?.length ?? 0) > 0 && (
          <SpamReasonsBanner
            on_not_spam={() => on_not_spam(message)}
            signals={message.spam_signals ?? []}
          />
        )}

      <div
        className={`${is_plain_text || show_as_text ? "ps-[52px] pb-4" : "pb-3"} pt-1`}
      >
        {message.is_sending === true && (
          <div
            className={`min-w-0 ${is_plain_text || show_as_text ? "ps-4 pe-4" : "ps-[68px] pe-4"}`}
          >
            <PendingSendStatus message_id={message.id} />
          </div>
        )}
        {!is_ratchet_undecryptable && (
          <div
            className={`min-w-0 ${is_plain_text || show_as_text ? "ps-4 pe-4" : "ps-[68px] pe-4"}`}
          >
            <TranslationBanner
              download_bytes={translation.download_bytes}
              limited_quality={translation.limited_quality}
              on_show_original={translation.show_original}
              on_translate={translation.translate}
              showing_original={translation.showing_original}
              source_language={translation.source_language}
              status={translation.status}
              target_language={translation.target_language}
            />
          </div>
        )}
        {message.payload_unavailable || message.decrypt_failed ? (
          <UnopenedMessageNotice message={message} />
        ) : password_protected ? (
          <PgpPasswordProtectedMessage
            body={message.body}
            className="px-4 py-3"
            on_decrypted={set_password_unlocked_body}
          />
        ) : is_ratchet_undecryptable ? (
          <div className="mx-4 mb-3 rounded-3xl bg-surf-primary px-4 py-3">
            <p className="text-sm italic text-txt-muted">
              {t("mail.encrypted_message_unavailable")}
            </p>
            <button
              className="mt-3 px-4 py-2 text-sm font-medium rounded-xl transition-colors bg-surf-secondary text-txt-primary"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                if (request_undecryptable_recovery() === "started") {
                  emit_refresh_requested();
                  emit_mail_soft_refresh();
                }
              }}
            >
              {t("common.unavailable_try_again")}
            </button>
          </div>
        ) : (is_sanitize_pending && !show_as_text) || is_decrypt_pending ? (
          <MessageBodySkeleton
            height={
              pending_body_height
                ? `${pending_body_height}px`
                : UNMEASURED_PLACEHOLDER_HEIGHT
            }
          />
        ) : (
          <ThreadMessageBody
            body_background={
              show_as_text ? undefined : sanitized_content.body_background
            }
            clean_body={clean_body}
            disable_auto_dark_mode={disable_auto_dark_mode}
            on_effective_dark_mode={set_effective_dark_mode}
            email_id={message.id}
            force_dark_mode={force_dark_mode}
            is_plain_text={show_as_text ? true : is_plain_text}
            load_remote_content={show_as_text ? false : load_remote_content}
            on_document_ready={translation.on_document_ready}
            preserve_formatting={message.is_sending === true}
            sanitized_html={
              show_as_text ? (plain_text_html ?? "") : effective_html
            }
            set_wrap_source={set_wrap_source}
            viewing_source={viewing_source}
            wrap_source={wrap_source}
          />
        )}

        <div
          className={is_plain_text || show_as_text ? "" : "ps-[52px]"}
          onClick={(e) => e.stopPropagation()}
        >
          <AttachmentList
            decrypted_content_tag={message.decrypted_content_tag}
            e2e_verified={!!message.e2e_verified}
            envelope_source={message.envelope_source}
            has_recipient_key={message.has_recipient_key}
            hint_attachment_count={
              message.attachments?.length ?? message.attachment_count ?? 0
            }
            inline_refs={inline_refs}
            is_external={message.is_external}
            is_local={message.is_sending === true}
            is_received={message.item_type === "received"}
            is_unopened={
              !!message.payload_unavailable || !!message.decrypt_failed
            }
            mail_item_id={message.id}
            sent_encryption_scope={message.sent_encryption_scope}
          />
        </div>
      </div>

      {!show_inline_reply && (is_single_message || is_last_in_thread) ? (
        <div
          className={`${is_single_message || (is_last_in_thread && is_last_displayed) ? "sticky bottom-0 z-10" : ""} bg-[var(--aster-island-fill)] pt-2 empty:hidden`}
          onClick={(e) => e.stopPropagation()}
        >
          <ThreadMessageActions
            message={message}
            on_forward={on_forward}
            on_reply={on_reply}
            on_reply_all={on_reply_all}
          />
        </div>
      ) : (
        !!message.reactions?.length && (
          <div onClick={(e) => e.stopPropagation()}>
            <ThreadMessageActions reactions_only message={message} />
          </div>
        )
      )}
    </div>,
    show_inline_reply && on_close_inline_reply
      ? render_inline_reply_island(on_close_inline_reply)
      : null,
  );
}

export { ThreadMessagesList } from "./thread_messages_list";
export type {
  ThreadMessagesListRef,
  ThreadExpandState,
} from "./thread_messages_list";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
