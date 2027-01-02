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
import type { TranslationKey } from "@/lib/i18n/types";
import type { NavigateFunction } from "react-router-dom";
import type { DecryptedThreadMessage } from "@/types/thread";
import type { DraftWithContent } from "@/services/api/multi_drafts";
import type { DecryptedEmail } from "@/components/email/hooks/use_email_detail";
import type { MailItem } from "@/services/api/mail";
import type { ExternalContentReport } from "@/lib/html_sanitizer";

import { useCallback, useState } from "react";
import {
  ExclamationCircleIcon,
  LockClosedIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import { OpenSpamTag } from "@/components/email/open_spam_tag";
import { EmailOpenSkeleton } from "@/components/email/viewer_shared/email_open_skeleton";
import { displayed_header } from "@/components/email/shared/displayed_header";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { SafetyNumberNotice } from "@/components/common/safety_number/safety_number_notice";
import { ExpirationCountdown } from "@/components/email/expiration_countdown";
import { UnsubscribeBanner } from "@/components/email/unsubscribe_banner";
import { build_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
import { SendFailureBanner } from "@/components/email/banners/send_failure_banner";
import { invite_sender_proof } from "@/components/email/shared/sender_identity_carry";
import { CalendarInviteCard } from "@/components/email/banners/calendar_invite_card";
import { PurchaseDetailsBanner } from "@/components/email/banners/purchase_details_banner";
import { ShippingDetailsBanner } from "@/components/email/banners/shipping_details_banner";
import { use_email_extraction } from "@/components/email/hooks/use_email_extraction";
import { VerificationCodeCard } from "@/components/email/banners/verification_code_card";
import { copied_code_message_from_reader } from "@/services/copied_code_read";
import { ThreadMessagesList } from "@/components/email/thread_message_block";
import { ThreadDraftBadge } from "@/components/email/thread_draft_badge";
import { PriorityBadge } from "@/components/email/priority_badge";
import { priority_from_headers } from "@/services/mail_priority";
import { use_preferences } from "@/contexts/preferences_context";
import { has_system_origin, is_system_email } from "@/lib/utils";
import { is_mail_item_in_trash } from "@/components/email/viewer_shared/trash_placement";
import {
  FailedOpenPendingReplies,
  OfflineCopyNotice,
} from "@/components/email/failed_open_pending_replies";

interface EmailDetailBodyProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  navigate: NavigateFunction;
  user: { display_name?: string; email?: string } | null;
  email: DecryptedEmail | null;
  mail_item: MailItem | null;
  conversation_size?: number;
  is_loading: boolean;
  error: string | null;
  on_go_back?: () => void;
  on_retry?: () => void;
  email_id?: string | null;
  is_offline_copy?: boolean;
  thread_messages: DecryptedThreadMessage[];
  thread_truncated?: boolean;
  pending_thread_count?: number;
  load_all_thread_messages?: () => void;
  thread_draft: DraftWithContent | null;
  current_user_email: string;
  set_is_block_sender_modal_open: (open: boolean) => void;
  on_block_message_sender?: (msg: DecryptedThreadMessage) => void;
  handle_per_message_archive: (msg: DecryptedThreadMessage) => void;
  handle_per_message_trash: (msg: DecryptedThreadMessage) => void;
  handle_per_message_print: (msg: DecryptedThreadMessage) => void;
  handle_per_message_view_source: (msg: DecryptedThreadMessage) => void;
  handle_per_message_report_phishing: (msg: DecryptedThreadMessage) => void;
  handle_per_message_spam?: (msg: DecryptedThreadMessage) => void;
  handle_per_message_not_spam?: (msg: DecryptedThreadMessage) => void;
  handle_toggle_message_read: (message_id: string, next_read: boolean) => void;
  handle_edit_thread_draft: (draft: DraftWithContent) => void;
  handle_thread_draft_deleted: () => void;
  on_external_content_detected?: (report: ExternalContentReport) => void;
}

export function EmailDetailBody({
  t,
  navigate,
  user,
  email,
  mail_item,
  conversation_size,
  is_loading,
  error,
  on_go_back = () => navigate(-1),
  on_retry,
  email_id = null,
  is_offline_copy = false,
  thread_messages,
  thread_truncated,
  pending_thread_count = 0,
  load_all_thread_messages,
  thread_draft,
  current_user_email,
  set_is_block_sender_modal_open,
  on_block_message_sender,
  handle_per_message_archive,
  handle_per_message_trash,
  handle_per_message_print,
  handle_per_message_view_source,
  handle_per_message_report_phishing,
  handle_per_message_spam,
  handle_per_message_not_spam,
  handle_toggle_message_read,
  handle_edit_thread_draft,
  handle_thread_draft_deleted,
  on_external_content_detected,
}: EmailDetailBodyProps) {
  const { preferences } = use_preferences();
  const [inline_reply_msg, set_inline_reply_msg] =
    useState<DecryptedThreadMessage | null>(null);
  const [inline_mode, set_inline_mode] = useState<
    "reply" | "reply_all" | "forward"
  >("reply");

  const handle_inline_reply = useCallback((msg: DecryptedThreadMessage) => {
    set_inline_reply_msg(msg);
    set_inline_mode("reply");
  }, []);

  const handle_inline_reply_all = useCallback((msg: DecryptedThreadMessage) => {
    set_inline_reply_msg(msg);
    set_inline_mode("reply_all");
  }, []);

  const handle_inline_forward = useCallback((msg: DecryptedThreadMessage) => {
    set_inline_reply_msg(msg);
    set_inline_mode("forward");
  }, []);

  const handle_close_inline_reply = useCallback(() => {
    set_inline_reply_msg(null);
  }, []);

  const header_email = email ? displayed_header(email, thread_messages) : null;

  const show_sender_name = email?.display_sender_name ?? email?.sender ?? "";
  const show_sender_email =
    email?.display_sender_email ?? email?.sender_email ?? "";

  const extraction = use_email_extraction(
    email
      ? {
          email_id: email.id,
          subject: email.subject ?? "",
          body_text: email.body ?? "",
          body_html: email.html_content,
          from_email: email.sender_email ?? "",
          from_name: email.sender ?? "",
        }
      : null,
  );

  return (
    <div
      data-key-scroll="message"
      className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-20 sm:pb-6"
    >
      {is_loading && !email ? (
        <div className="relative h-full min-h-[320px]">
          <EmailOpenSkeleton
            on_retry={on_retry}
            open_id={email_id}
            variant="detail"
          />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center h-full gap-4 px-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <ExclamationCircleIcon className="w-7 h-7 sm:w-8 sm:h-8 text-red-500" />
          </div>
          <div className="text-center">
            {on_retry && (
              <h3 className="text-sm sm:text-base font-semibold mb-1 text-txt-primary">
                {t("common.couldnt_load" as TranslationKey)}
              </h3>
            )}
            <p className="text-xs sm:text-sm text-txt-muted">{error}</p>
          </div>
          <div className="flex items-center gap-2">
            {on_retry && (
              <Button onClick={on_retry}>
                {t("common.retry" as TranslationKey)}
              </Button>
            )}
            <Button
              variant={on_retry ? "outline" : undefined}
              onClick={on_go_back}
            >
              {t("common.go_back" as TranslationKey)}
            </Button>
          </div>
          <FailedOpenPendingReplies email_id={email_id} thread_token={null} />
        </div>
      ) : email && header_email ? (
        <div className="w-full flex flex-col h-full">
          {is_offline_copy && (
            <div className="mb-4">
              <OfflineCopyNotice />
            </div>
          )}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6 gap-2 sm:gap-0">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 sm:mb-2">
                <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-txt-primary break-words flex-1 min-w-0">
                  <span
                    className="inline-flex items-center me-2"
                    dir="auto"
                    style={{ verticalAlign: "-0.15em" }}
                  >
                    <EncryptionInfoDropdown
                      message={header_email}
                      e2e_verified={!!header_email.e2e_verified}
                      sender_bound={!!header_email.e2e_sender_bound}
                      details_sealed={!!header_email.e2e_details_sealed}
                      sent_encryption_scope={header_email.sent_encryption_scope}
                      has_pq_protection={!!mail_item?.ephemeral_pq_key}
                      has_recipient_key={!!mail_item?.has_recipient_key}
                      is_external={!!mail_item?.is_external}
                      is_received={mail_item?.item_type === "received"}
                      system_origin={has_system_origin({
                        system_origin: mail_item?.system_origin,
                        is_external: mail_item?.is_external,
                        sender_identity: header_email.sender_identity,
                      })}
                      sender_verification={header_email.sender_verification}
                      size={20}
                    />
                    <SafetyNumberNotice
                      email={header_email.sender_email}
                      name={header_email.sender}
                    />
                  </span>
                  {header_email.subject || t("mail.no_subject")}
                </h1>
                {mail_item?.is_spam === true && (
                  <OpenSpamTag
                    dmarc_result={mail_item.dmarc_result}
                    raw_headers={header_email.raw_headers}
                  />
                )}
                {mail_item?.expires_at && (
                  <ExpirationCountdown
                    expires_at={mail_item.expires_at}
                    size="md"
                  />
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs sm:text-sm text-txt-muted">
                <span>{email.timestamp}</span>
                <PriorityBadge
                  priority={priority_from_headers(email.raw_headers)}
                />
                {thread_messages.length > 1 && (
                  <span className="inline-flex items-center gap-x-1.5 whitespace-nowrap">
                    <span aria-hidden="true">·</span>
                    <span>
                      {t("common.n_messages_count" as TranslationKey, {
                        count: thread_messages.length,
                      })}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <SendFailureBanner
            className="mb-4 sm:mb-6"
            send_error={mail_item?.send_error}
            send_status={mail_item?.send_status}
          />

          <VerificationCodeCard
            body_html={email.html_content}
            body_text={email.body}
            className="mb-4 sm:mb-6"
            code={extraction?.verification_code}
            email_id={email.id}
            is_spam={!!mail_item?.is_spam}
            read_target={copied_code_message_from_reader({
              id: email.id,
              is_read: email.is_read,
              thread_token: mail_item?.thread_token,
              thread_messages,
              pending_count: pending_thread_count,
            })}
            sender_email={email.sender_email}
            sender_name={email.sender}
          />

          {email.unsubscribe_info?.has_unsubscribe &&
            !is_system_email(email) && (
              <div className="mb-4 sm:mb-6">
                <UnsubscribeBanner
                  delivery={build_unsubscribe_delivery(mail_item, email)}
                  sender_email={email.sender_email}
                  sender_name={email.sender}
                  unsubscribe_info={email.unsubscribe_info}
                />
              </div>
            )}

          <CalendarInviteCard
            attachments={email.attachments}
            body={email.body}
            className="mb-4 sm:mb-6"
            email_id={email.id}
            has_attachment={email.has_attachment}
            html_content={email.html_content}
            sender_email={email.sender_email}
            {...invite_sender_proof(thread_messages, email)}
          />

          {extraction?.has_purchase_details && extraction.purchase && (
            <PurchaseDetailsBanner
              className="mb-4 sm:mb-6"
              details={extraction.purchase}
              email_id={email.id}
            />
          )}
          {extraction?.has_shipping_details && extraction.shipping && (
            <ShippingDetailsBanner
              className="mb-4 sm:mb-6"
              details={extraction.shipping}
              sender_email={show_sender_email}
              sender_name={show_sender_name}
            />
          )}

          {thread_truncated && load_all_thread_messages && (
            <div className="mb-3 flex items-center justify-center">
              <button
                className="text-xs text-txt-muted hover:text-txt-primary underline underline-offset-2 transition-colors"
                onClick={load_all_thread_messages}
              >
                {t("mail.load_all_thread_messages")}
              </button>
            </div>
          )}

          <div className="mt-4">
            <ThreadMessagesList
              key={email.id}
              conversation_size={conversation_size}
              hide_counter
              bin_source={
                mail_item?.is_trashed
                  ? "trash"
                  : mail_item?.is_spam
                    ? "spam"
                    : undefined
              }
              current_user_email={current_user_email}
              default_expanded_id={email.id}
              footer={
                thread_draft ? (
                  <ThreadDraftBadge
                    current_user_email={current_user_email}
                    current_user_name={user?.display_name}
                    draft={thread_draft}
                    on_deleted={handle_thread_draft_deleted}
                    on_edit={handle_edit_thread_draft}
                  />
                ) : null
              }
              force_all_dark_mode={preferences.force_dark_mode_emails}
              inline_mode={inline_mode}
              inline_reply_is_external={mail_item?.is_external ?? false}
              inline_reply_msg={inline_reply_msg}
              inline_reply_thread_token={mail_item?.thread_token}
              main_email_id={email.id}
              messages={
                thread_messages.length > 0
                  ? thread_messages
                  : [
                      {
                        id: email.id,
                        item_type: "received" as const,
                        sender_name: email.sender,
                        sender_email: email.sender_email,
                        display_sender_name: email.display_sender_name,
                        display_sender_email: email.display_sender_email,
                        forwarding_service: email.forwarding_service,
                        raw_headers: email.raw_headers,
                        subject: email.subject,
                        body: email.body,
                        body_was_encrypted: email.body_was_encrypted,
                        timestamp: email.timestamp,
                        is_read: email.is_read,
                        is_starred: email.is_starred,
                        is_deleted: false,
                        is_trashed: is_mail_item_in_trash(mail_item),
                        is_external: mail_item?.is_external ?? true,
                        system_origin: mail_item?.system_origin,
                        sender_aligned: mail_item?.sender_aligned,
                        spf_result: mail_item?.spf_result,
                        dkim_result: mail_item?.dkim_result,
                        dmarc_result: mail_item?.dmarc_result,
                        to_recipients: email.to.map((r) => ({
                          name: r.name || "",
                          email: r.email,
                        })),
                        cc_recipients: (email.cc || [])
                          .filter((r) => r.email)
                          .map((r) => ({
                            name: r.name || "",
                            email: r.email as string,
                          })),
                        bcc_recipients: (email.bcc || [])
                          .filter((r) => r.email)
                          .map((r) => ({
                            name: r.name || "",
                            email: r.email as string,
                          })),
                      },
                    ]
              }
              on_archive={handle_per_message_archive}
              on_block_sender={
                on_block_message_sender ??
                (() => set_is_block_sender_modal_open(true))
              }
              on_close_inline_reply={handle_close_inline_reply}
              on_external_content_detected={on_external_content_detected}
              on_forward={handle_inline_forward}
              on_not_spam={
                mail_item?.is_spam ? handle_per_message_not_spam : undefined
              }
              on_spam={mail_item?.is_spam ? undefined : handle_per_message_spam}
              on_print={handle_per_message_print}
              on_reply={handle_inline_reply}
              on_reply_all={handle_inline_reply_all}
              on_report_phishing={handle_per_message_report_phishing}
              on_set_inline_mode={set_inline_mode}
              on_toggle_message_read={handle_toggle_message_read}
              on_trash={handle_per_message_trash}
              on_view_source={handle_per_message_view_source}
              pending_earlier_count={pending_thread_count}
              size_bytes={mail_item?.metadata?.size_bytes}
              subject={email.subject}
              thread_token={mail_item?.thread_token}
            />
          </div>

          {email.attachments.length > 0 && (
            <div className="mt-4 sm:mt-6">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span className="text-xs sm:text-sm font-medium text-txt-primary">
                  {t("common.attachments_label")}
                </span>
                <span className="text-xs text-txt-muted">
                  (
                  {t("common.file_count", {
                    count: email.attachments.length,
                  })}
                  )
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2">
                {email.attachments.map((attachment, idx) => (
                  <button
                    key={idx}
                    className="flex items-center gap-2 px-2 sm:px-3 py-2 border rounded-xl cursor-pointer hover:bg-surf-hover w-full sm:w-auto bg-surf-card border-edge-secondary"
                  >
                    <div className="w-6 h-6 sm:w-7 sm:h-7 bg-[var(--accent-color)] rounded flex items-center justify-center flex-shrink-0">
                      <DocumentTextIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[var(--accent-fg,#ffffff)]" />
                    </div>
                    <div className="text-start min-w-0 flex-1">
                      <span className="text-xs sm:text-sm font-medium text-txt-primary block truncate">
                        {attachment.name}
                      </span>
                      <span className="text-xs text-txt-muted">
                        {attachment.size}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : mail_item ? (
        <div className="flex flex-col items-center justify-center h-full gap-4 px-4">
          <LockClosedIcon
            aria-hidden="true"
            className="h-8 w-8 text-txt-muted"
          />
          <div className="text-center max-w-sm">
            <h3 className="text-sm sm:text-base font-semibold mb-1 text-txt-primary">
              {t("common.unable_to_decrypt" as TranslationKey)}
            </h3>
            <p className="text-xs sm:text-sm text-txt-muted">
              {t("common.decrypt_session_expired_message" as TranslationKey)}
            </p>
          </div>
          <p className="max-w-sm text-center text-xs text-txt-secondary">
            {t("common.decrypt_try_sign_out" as TranslationKey)}
          </p>
          <Button onClick={on_go_back}>{t("auth.back_to_inbox")}</Button>
        </div>
      ) : null}
    </div>
  );
}
