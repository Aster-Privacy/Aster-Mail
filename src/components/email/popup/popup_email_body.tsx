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
import type { MessageChipKind } from "@/components/email/message_chip_tip";
import type { DecryptedThreadMessage } from "@/types/thread";
import type {
  ExtractedPurchaseDetails,
  ExtractedShippingDetails,
} from "@/services/extraction/types";
import type { ExternalContentReport } from "@/lib/html_sanitizer";
import type { RemoteContentGrants } from "@/lib/remote_content_grants";
import type { MailItem } from "@/services/api/mail";
import type { LabelHint } from "@/stores/label_hints_store";
import type { TranslationKey } from "@/lib/i18n";
import type { DraftContent, DraftType } from "@/services/api/multi_drafts";
import type { DecryptedEmail } from "@/components/email/hooks/use_popup_viewer";

import { useState, useCallback, useMemo } from "react";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button } from "@aster/ui";

import { PurchaseDetailsBanner } from "@/components/email/banners/purchase_details_banner";
import { VerificationCodeCard } from "@/components/email/banners/verification_code_card";
import { copied_code_message_from_reader } from "@/services/copied_code_read";
import { ShippingDetailsBanner } from "@/components/email/banners/shipping_details_banner";
import { invite_sender_proof } from "@/components/email/shared/sender_identity_carry";
import { CalendarInviteCard } from "@/components/email/banners/calendar_invite_card";
import { invite_attachment_hints } from "@/services/calendar/invite_detect";
import { ThreadMessagesList } from "@/components/email/thread_message_block";
import { use_preferences } from "@/contexts/preferences_context";
import {
  FailedOpenPendingReplies,
  OfflineCopyNotice,
} from "@/components/email/failed_open_pending_replies";
import { PopupEmailHeader } from "@/components/email/popup/popup_email_header";
import { EmailOpenSkeleton } from "@/components/email/viewer_shared/email_open_skeleton";
import { LockedMailNotice } from "@/components/email/viewer_shared/locked_mail_notice";
import { is_system_email } from "@/lib/utils";
import { execute_unsubscribe } from "@/utils/unsubscribe_detector";
import { show_unsubscribe_toast } from "@/utils/unsubscribe_toast";
import { build_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
import {
  persist_unsubscribe,
  use_unsubscribed_senders,
} from "@/hooks/use_unsubscribed_senders";

interface ExtractionResult {
  has_purchase_details: boolean;
  has_shipping_details: boolean;
  purchase: ExtractedPurchaseDetails | null;
  shipping: ExtractedShippingDetails | null;
  verification_code?: string | null;
}

interface PopupEmailBodyProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  email: DecryptedEmail | null;
  mail_item: MailItem | null;
  conversation_size?: number;
  error: string | null;
  decrypt_failed?: boolean;
  decrypt_failed_created_at?: string | null;
  payload_unavailable?: boolean;
  on_retry?: () => void;
  is_fullscreen: boolean;
  thread_messages: DecryptedThreadMessage[];
  pending_thread_count?: number;
  timestamp_date: React.MutableRefObject<Date | null>;
  extraction_result: ExtractionResult | null;
  external_content_state: {
    mode: "blocked" | "loaded" | "dismissed";
    report: ExternalContentReport | null;
  };
  external_content_mode: "always" | undefined;
  snoozed_until?: string;
  current_user_email: string;
  on_close: () => void;
  on_compose?: (email: string) => void;
  on_external_content_detected: (report: ExternalContentReport) => void;
  on_load_external_content: (message_id: string, types: string[]) => void;
  remote_content_grants: RemoteContentGrants;
  on_dismiss_external_content: () => void;
  on_per_message_reply: (msg: DecryptedThreadMessage) => void;
  on_per_message_reply_all: (msg: DecryptedThreadMessage) => void;
  on_per_message_forward: (msg: DecryptedThreadMessage) => void;
  on_per_message_archive: (msg: DecryptedThreadMessage) => void;
  on_per_message_trash: (msg: DecryptedThreadMessage) => void;
  on_per_message_print: (msg: DecryptedThreadMessage) => void;
  on_per_message_report_phishing: (msg: DecryptedThreadMessage) => void;
  on_per_message_block_sender?: (msg: DecryptedThreadMessage) => void;
  on_per_message_spam?: (msg: DecryptedThreadMessage) => void;
  on_per_message_not_spam?: (msg: DecryptedThreadMessage) => void;
  is_spam?: boolean;
  is_trashed?: boolean;
  on_toggle_message_read: (message_id: string, next_read: boolean) => void;
  on_draft_saved?: (draft: {
    id: string;
    version: number;
    reply_to_id?: string;
    content: DraftContent;
  }) => void;
  existing_draft?: {
    id: string;
    version: number;
    reply_to_id?: string;
    draft_type?: DraftType;
    content: DraftContent;
  } | null;
  thread_token?: string;
  email_id?: string | null;
  is_offline_copy?: boolean;
  label_hints?: {
    token: string;
    name: string;
    color?: string;
    icon?: string;
    show_icon?: boolean;
    kind?: MessageChipKind;
  }[];
  label_tokens: string[];
  is_hint_visible: (hint: LabelHint) => boolean;
}

export function PopupEmailBody({
  t,
  email,
  mail_item,
  conversation_size,
  error,
  decrypt_failed = false,
  decrypt_failed_created_at = null,
  payload_unavailable = false,
  on_retry,
  is_fullscreen,
  thread_messages,
  pending_thread_count = 0,
  timestamp_date,
  extraction_result,
  external_content_state,
  external_content_mode,
  snoozed_until,
  current_user_email,
  on_close,
  on_compose,
  on_external_content_detected,
  on_load_external_content,
  remote_content_grants,
  on_dismiss_external_content: _on_dismiss_external_content,
  on_per_message_reply: _on_per_message_reply,
  on_per_message_reply_all: _on_per_message_reply_all,
  on_per_message_forward: _on_per_message_forward,
  on_per_message_archive,
  on_per_message_trash,
  on_per_message_print,
  on_per_message_report_phishing,
  on_per_message_block_sender,
  on_per_message_spam,
  on_per_message_not_spam,
  is_spam,
  is_trashed,
  on_toggle_message_read,
  on_draft_saved,
  existing_draft,
  thread_token,
  email_id = null,
  is_offline_copy = false,
  label_hints,
  label_tokens,
  is_hint_visible,
}: PopupEmailBodyProps) {
  const { preferences } = use_preferences();
  const { is_unsubscribed, mark_unsubscribed } = use_unsubscribed_senders();
  const invite_attachments = useMemo(
    () => invite_attachment_hints(thread_messages, email?.id),
    [thread_messages, email?.id],
  );
  const [inline_reply_msg, set_inline_reply_msg] =
    useState<DecryptedThreadMessage | null>(null);
  const [inline_mode, set_inline_mode] = useState<
    "reply" | "reply_all" | "forward"
  >("reply");

  const handle_inline_reply = useCallback((msg: DecryptedThreadMessage) => {
    if (is_system_email(msg)) return;
    set_inline_reply_msg(msg);
    set_inline_mode("reply");
  }, []);

  const handle_inline_reply_all = useCallback((msg: DecryptedThreadMessage) => {
    if (is_system_email(msg)) return;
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

  const is_external_thread = thread_messages.some((m) => m.is_external);

  const handle_unsubscribe = useCallback(async (): Promise<
    "success" | "manual"
  > => {
    if (!email?.unsubscribe_info?.has_unsubscribe) return "success";
    if (is_system_email(email)) return "success";

    const info = email.unsubscribe_info;

    try {
      const result = await execute_unsubscribe(
        info,
        build_unsubscribe_delivery(mail_item, email),
      );

      const record = () =>
        persist_unsubscribe(email.sender_email, email.sender || "", {
          unsubscribe_link: info.unsubscribe_link,
          list_unsubscribe_header: info.list_unsubscribe_header,
        });

      show_unsubscribe_toast({
        outcome: result,
        info,
        t,
        on_page_opened: record,
      });

      if (result === "api") {
        mark_unsubscribed(email.sender_email);
        record();

        return "success";
      }

      return "manual";
    } catch {
      show_unsubscribe_toast({ outcome: "error", info, t });

      return "manual";
    }
  }, [email, mail_item, t, mark_unsubscribed]);

  if (error) {
    return (
      <div data-key-scroll="message" className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center justify-center h-full gap-3 p-6">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <XMarkIcon className="w-6 h-6 text-red-500" />
          </div>
          {decrypt_failed && !payload_unavailable ? (
            <LockedMailNotice
              button_class_name="px-4 py-2 text-sm font-medium rounded-xl transition-colors bg-brand text-[var(--accent-fg,#ffffff)]"
              error={error}
              message_created_at={decrypt_failed_created_at}
              on_recovered={on_close}
              secondary_button_class_name="px-4 py-2 text-sm font-medium rounded-xl transition-colors bg-surf-secondary text-txt-primary"
              text_class_name="text-sm text-txt-secondary text-center max-w-sm"
            />
          ) : (
            <p className="text-sm text-txt-secondary text-center">{error}</p>
          )}
          {on_retry && (payload_unavailable || !decrypt_failed) && (
            <Button size="md" variant="outline" onClick={on_retry}>
              {payload_unavailable
                ? t("common.unavailable_try_again")
                : t("common.retry")}
            </Button>
          )}
          <Button size="md" variant="outline" onClick={on_close}>
            {t("common.close")}
          </Button>
          <FailedOpenPendingReplies
            email_id={email_id}
            thread_token={thread_token}
          />
        </div>
      </div>
    );
  }

  if (!email) {
    return (
      <div className="relative flex-1 min-h-0">
        <EmailOpenSkeleton
          on_retry={on_retry}
          open_id={email_id}
          variant="popup"
        />
      </div>
    );
  }

  return (
    <>
      {is_offline_copy && <OfflineCopyNotice />}
      <div
        data-key-scroll="message"
        className="flex-1 overflow-y-auto px-3 sm:px-4 md:px-6 pt-3 sm:pt-4 pb-6"
      >
        <div className="w-full min-w-0">
          <VerificationCodeCard
            body_html={email.html_content}
            body_text={email.body}
            className="mb-4 sm:mb-6"
            code={extraction_result?.verification_code}
            email_id={email.id}
            is_spam={!!is_spam}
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

          {extraction_result?.has_purchase_details &&
            extraction_result.purchase && (
              <PurchaseDetailsBanner
                className="mb-4 sm:mb-6"
                details={extraction_result.purchase}
                email_id={email?.id}
              />
            )}

          {extraction_result?.has_shipping_details &&
            extraction_result.shipping && (
              <ShippingDetailsBanner
                className="mb-4 sm:mb-6"
                details={extraction_result.shipping}
                sender_email={email.sender_email}
                sender_name={email.sender}
              />
            )}

          <CalendarInviteCard
            attachments={invite_attachments}
            body={email.body}
            className="mb-4 sm:mb-6"
            email_id={email.id}
            html_content={email.html_content}
            sender_email={email.sender_email}
            {...invite_sender_proof(thread_messages, email)}
          />

          <PopupEmailHeader
            email={email}
            is_fullscreen={is_fullscreen}
            is_hint_visible={is_hint_visible}
            label_hints={label_hints}
            label_tokens={label_tokens}
            mail_item={mail_item}
            on_close={on_close}
            on_compose={on_compose}
            pending_thread_count={pending_thread_count}
            snoozed_until={snoozed_until}
            t={t}
            thread_messages={thread_messages}
            timestamp_date={timestamp_date}
            tracking_report={external_content_state.report}
          />

          <div className="mt-4">
            <ThreadMessagesList
              key={email.id}
              conversation_size={conversation_size}
              hide_counter
              bin_source={is_trashed ? "trash" : is_spam ? "spam" : undefined}
              current_user_email={current_user_email}
              default_expanded_id={email.id}
              existing_draft={existing_draft}
              external_content_mode={external_content_mode}
              force_all_dark_mode={preferences.force_dark_mode_emails}
              inline_mode={inline_mode}
              inline_reply_is_external={is_external_thread}
              inline_reply_msg={inline_reply_msg}
              inline_reply_thread_token={thread_token}
              main_email_id={email?.id}
              messages={thread_messages}
              on_archive={on_per_message_archive}
              on_close_inline_reply={handle_close_inline_reply}
              on_draft_saved={on_draft_saved}
              on_external_content_detected={on_external_content_detected}
              on_forward={handle_inline_forward}
              on_load_external_content={on_load_external_content}
              remote_content_grants={remote_content_grants}
              on_manual_unsubscribed={() => {
                if (!email) return;
                persist_unsubscribe(email.sender_email, email.sender || "", {
                  unsubscribe_link: email.unsubscribe_info?.unsubscribe_link,
                  list_unsubscribe_header:
                    email.unsubscribe_info?.list_unsubscribe_header,
                });
              }}
              on_not_spam={is_spam ? on_per_message_not_spam : undefined}
              on_spam={is_spam ? undefined : on_per_message_spam}
              on_print={on_per_message_print}
              on_reply={handle_inline_reply}
              on_reply_all={handle_inline_reply_all}
              on_block_sender={on_per_message_block_sender}
              on_report_phishing={on_per_message_report_phishing}
              on_set_inline_mode={set_inline_mode}
              on_toggle_message_read={on_toggle_message_read}
              on_trash={on_per_message_trash}
              on_unsubscribe={
                email.unsubscribe_info?.has_unsubscribe &&
                !is_system_email(email) &&
                !is_unsubscribed(email.sender_email)
                  ? handle_unsubscribe
                  : undefined
              }
              pending_earlier_count={pending_thread_count}
              subject={email.subject}
              thread_token={thread_token}
              unsubscribe_sender={email.sender_email}
              unsubscribe_url={email.unsubscribe_info?.unsubscribe_link}
            />
          </div>
        </div>
      </div>
    </>
  );
}
