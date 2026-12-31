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
import { message_chip_tip } from "@/components/email/message_chip_tip";
import type { DecryptedThreadMessage } from "@/types/thread";
import type { MailItem } from "@/services/api/mail";
import type {} from "@/services/api/multi_drafts";
import type { ExternalContentReport } from "@/lib/html_sanitizer";
import type { DecryptedEmail } from "@/components/email/use_email_viewer";
import type {} from "@/components/email/hooks/preload_cache";

import React, { useSyncExternalStore } from "react";

import {
  live_sender_identity_reader,
  no_live_sender_identity,
  sender_identity_notice_kind,
  subscribe_message_sender_identity,
} from "@/components/email/banners/sender_identity_notice";
import { use_i18n } from "@/lib/i18n/context";
import { use_date_format } from "@/hooks/use_date_format";
import {
  build_recipient_summary_labels,
  is_primary_address,
} from "@/utils/recipient_summary";
import { use_auth_safe } from "@/contexts/auth_context";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { BadgeChip } from "@/components/ui/badge_chip";
import { use_peer_profile } from "@/hooks/use_peer_profile";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { SafetyNumberNotice } from "@/components/common/safety_number/safety_number_notice";
import { TrackingProtectionShield } from "@/components/email/tracking_protection_shield";
import {
  has_system_origin,
  is_system_email,
  trust_source_for_display,
} from "@/lib/utils";
import { OfficialBadge } from "@/components/email/official_badge";
import { VerifiedSenderBadge } from "@/components/email/verified_sender_badge";
import {
  is_sender_judged,
  use_sender_trust,
  use_sender_trust_context,
} from "@/hooks/use_sender_trust";
import { reply_to_header_value } from "@/utils/reply_to";
import {
  EmailTag,
  hex_to_variant,
  type TagIconName,
} from "@/components/ui/email_tag";
import { EmailProfileTrigger } from "@/components/email/email_profile_trigger";
import { SnoozeBadge } from "@/components/ui/snooze_badge";
import { ExpirationCountdown } from "@/components/email/expiration_countdown";
import { ForwardedViaLine } from "@/components/email/shared/forwarded_via_line";

export interface ViewerEmailHeaderProps {
  email: DecryptedEmail;
  mail_item: MailItem | null;
  is_external: boolean;
  has_recipient_key?: boolean;
  has_pq_protection: boolean;
  thread_messages: DecryptedThreadMessage[];
  format_email_detail: (date: Date) => string;
  copy_to_clipboard: (text: string, label: string) => void;
  snoozed_until?: string;
  encryption_size?: number;
  hide_subject?: boolean;
  subject_class?: string;
  avatar_class?: string;
  avatar_size?: "xs" | "sm" | "md" | "lg" | "xl";
  gap_class?: string;
  email_button_hide_class?: string;
  flex_wrap_class?: string;
  popover_content_class?: string;
  tracking_report?: ExternalContentReport | null;
}

export function ViewerEmailHeader({
  email: source_email,
  mail_item,
  is_external,
  has_recipient_key,
  has_pq_protection,
  thread_messages,
  format_email_detail,
  copy_to_clipboard,
  snoozed_until,
  encryption_size = 20,
  hide_subject = false,
  subject_class = "text-xl sm:text-2xl font-semibold truncate flex-1 min-w-0",
  avatar_class = "w-8 h-8 sm:w-10 sm:h-10",
  avatar_size = "lg",
  gap_class = "gap-3 sm:gap-4",
  email_button_hide_class = "hidden sm:inline",
  flex_wrap_class = "flex-wrap sm:flex-nowrap",
  tracking_report,
}: ViewerEmailHeaderProps): React.ReactElement {
  const live_identity = useSyncExternalStore(
    subscribe_message_sender_identity,
    live_sender_identity_reader(source_email.id),
    no_live_sender_identity,
  );
  const identity_kind = sender_identity_notice_kind(
    source_email.sender_identity,
    live_identity,
  );
  const email =
    identity_kind === source_email.sender_identity
      ? source_email
      : { ...source_email, sender_identity: identity_kind };
  const { t } = use_i18n();
  const { format_exact_datetime } = use_date_format();
  const auth = use_auth_safe();
  const recipient_labels = build_recipient_summary_labels(
    email.to,
    email.cc,
    (address) => is_primary_address(address, auth?.user?.email),
    t("common.me"),
  );
  const peer_profile = use_peer_profile(
    is_system_email(email) ? null : email.sender_email,
  );
  const peer_badge = peer_profile?.active_badge ?? null;
  const show_sender_badge =
    (peer_profile?.show_badge_profile ?? false) && !!peer_badge;
  const display_sender = email.e2e_details_sealed
    ? email.display_sender_name || email.sender
    : peer_profile?.display_name || email.display_sender_name || email.sender;
  const show_sender_email = email.display_sender_email ?? email.sender_email;
  const evaluated_trust = use_sender_trust(
    {
      sender_name: email.sender,
      sender_email: email.sender_email,
      display_sender_name: email.display_sender_name,
      display_sender_email: email.display_sender_email,
      reply_to:
        reply_to_header_value(email.raw_headers) ?? email.reply_to?.email,
      spf_result: mail_item?.spf_result,
      dkim_result: mail_item?.dkim_result,
      dmarc_result: mail_item?.dmarc_result,
      sender_aligned: mail_item?.sender_aligned ?? email.sender_aligned,
      sender_verified_domain: email.sender_verified_domain,
      is_external: mail_item?.is_external ?? email.is_external ?? true,
      system_origin: email.system_origin,
      sender_verification: email.sender_verification,
      item_type: mail_item?.item_type,
      e2e_sender_bound: !!email.e2e_sender_bound,
      sender_identity: email.sender_identity,
    },
    {
      shown_name: email.display_sender_name ?? email.sender,
      shown_email: show_sender_email,
    },
  );
  const { own_addresses } = use_sender_trust_context();
  const sender_trust = is_sender_judged(
    mail_item?.item_type,
    email,
    own_addresses,
  )
    ? evaluated_trust
    : null;

  return (
    <>
      {!hide_subject && (
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1 flex-shrink-0">
            <EncryptionInfoDropdown
              message={email}
              e2e_verified={!!email.e2e_verified}
              sender_bound={!!email.e2e_sender_bound}
              details_sealed={!!email.e2e_details_sealed}
              sent_encryption_scope={email.sent_encryption_scope}
              has_pq_protection={has_pq_protection}
              has_recipient_key={has_recipient_key}
              is_external={is_external}
              is_received={mail_item?.item_type === "received"}
              system_origin={has_system_origin(email)}
              sender_verification={email.sender_verification}
              size={encryption_size}
            />
            <SafetyNumberNotice
              email={email.sender_email}
              name={email.sender}
            />
            {tracking_report && (
              <TrackingProtectionShield
                report={tracking_report}
                size={encryption_size}
              />
            )}
          </div>
          <h1 className={`${subject_class} text-txt-primary`} dir="auto">
            {email.subject || t("mail.no_subject")}
          </h1>
          {mail_item?.labels
            ?.filter((l) => l.name)
            .map((label) => (
              <EmailTag
                key={label.token}
                className="mail_label_open flex-shrink-0"
                custom_color={label.color}
                icon={(label.icon as TagIconName) || "folder"}
                label={label.name}
                tip={message_chip_tip(t, "folder", label.name)}
                variant={label.color ? hex_to_variant(label.color) : "neutral"}
              />
            ))}
          {email.expires_at && (
            <ExpirationCountdown expires_at={email.expires_at} size="md" />
          )}
        </div>
      )}

      <div className={`flex items-start ${gap_class} mb-6`}>
        <ProfileAvatar
          clickable
          use_domain_logo
          className={avatar_class}
          email={show_sender_email}
          image_url={peer_profile?.profile_picture ?? undefined}
          name={display_sender}
          sender_authenticated={is_system_email(
            trust_source_for_display(email, show_sender_email),
          )}
          size={avatar_size}
        />
        <div className="flex-1 min-w-0">
          <div
            className={`flex items-start sm:items-center justify-between gap-2 ${flex_wrap_class}`}
          >
            <div className="flex items-center min-w-0 flex-shrink gap-2">
              <EmailProfileTrigger
                className="font-medium text-sm truncate"
                email={email.sender_email}
                name={display_sender}
              >
                <span className="text-txt-primary">{display_sender}</span>
              </EmailProfileTrigger>
              <OfficialBadge sender={email} size="md" />
              {(!sender_trust || sender_trust.show_verified_badge === true) && (
                <VerifiedSenderBadge
                  domain={email.sender_verified_domain}
                  shown_email={show_sender_email}
                  size="md"
                />
              )}
              {show_sender_badge && peer_badge && (
                <BadgeChip
                  badge={peer_badge}
                  className="flex-shrink-0"
                  show_find_order={false}
                  size="sm"
                />
              )}
              <button
                className={`text-xs whitespace-nowrap ${email_button_hide_class} hover:underline transition-all text-txt-muted`}
                onClick={() =>
                  copy_to_clipboard(show_sender_email, t("common.email"))
                }
              >
                &lt;{show_sender_email}&gt;
              </button>
              {is_system_email(email) && (
                <EmailTag
                  className="flex-shrink-0"
                  icon="info"
                  label={t("common.system")}
                  tip={t("common.system_email_tip")}
                  variant="blue"
                />
              )}
              {snoozed_until && (
                <SnoozeBadge
                  className="flex-shrink-0"
                  snoozed_until={snoozed_until}
                />
              )}
            </div>
            <span className="text-xs flex-shrink-0 whitespace-nowrap text-txt-muted">
              {format_email_detail(new Date(email.timestamp))}
            </span>
          </div>
          <ForwardedViaLine sender={email} />
          <div className="flex items-center gap-2 mt-0.5">
            <Popover>
              <PopoverTrigger asChild>
                <button className="text-xs hover:text-[var(--text-secondary)] transition-colors text-start text-txt-muted">
                  {recipient_labels.length > 0
                    ? `${t("common.to_label")} ${recipient_labels.join(", ")}`
                    : `${t("common.to_recipient")} ${t("common.me")}`}{" "}
                  &#9660;
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                data-message-details=""
                data-selectable=""
                className="select-text w-80 max-h-[min(var(--radix-popover-content-available-height,80dvh),40rem)] overflow-y-auto overscroll-contain p-3 text-xs space-y-2"
                collisionPadding={12}
                side="bottom"
              >
                <div className="flex">
                  <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 font-medium text-txt-muted">
                    {t("common.from_label")}
                  </span>
                  <span className="text-txt-secondary">
                    {email.sender ? `${email.sender} ` : ""}
                    <button
                      className="hover:underline text-txt-muted"
                      onClick={() =>
                        copy_to_clipboard(email.sender_email, t("common.email"))
                      }
                    >
                      &lt;{email.sender_email}&gt;
                    </button>
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 font-medium pt-0.5 text-txt-muted">
                    {t("common.to_label")}
                  </span>
                  <span className="flex-1 flex flex-wrap items-center gap-1 text-txt-secondary">
                    {email.to.length > 0
                      ? email.to.map((r, i) => (
                          <span
                            key={r.email || i}
                            className="inline-flex items-center gap-1"
                          >
                            <ProfileAvatar
                              use_domain_logo
                              email={r.email}
                              name={r.name || ""}
                              size="xs"
                            />
                            <span>
                              {r.name || r.email || t("common.unknown")}
                            </span>
                            {i < email.to.length - 1 && <span>,</span>}
                          </span>
                        ))
                      : t("common.me")}
                  </span>
                </div>
                {email.cc.length > 0 && (
                  <div className="flex items-start">
                    <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 font-medium pt-0.5 text-txt-muted">
                      {t("common.cc_label")}
                    </span>
                    <span className="flex-1 flex flex-wrap items-center gap-1 text-txt-secondary">
                      {email.cc.map((r, i) => (
                        <span
                          key={r.email || i}
                          className="inline-flex items-center gap-1"
                        >
                          <ProfileAvatar
                            use_domain_logo
                            email={r.email}
                            name={r.name || ""}
                            size="xs"
                          />
                          <span>
                            {r.name || r.email || t("common.unknown")}
                          </span>
                          {i < email.cc.length - 1 && <span>,</span>}
                        </span>
                      ))}
                    </span>
                  </div>
                )}
                {email.bcc.length > 0 && (
                  <div className="flex items-start">
                    <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 font-medium pt-0.5 text-txt-muted">
                      {t("common.bcc_label")}
                    </span>
                    <span className="flex-1 flex flex-wrap items-center gap-1 text-txt-secondary">
                      {email.bcc.map((r, i) => (
                        <span
                          key={r.email || i}
                          className="inline-flex items-center gap-1"
                        >
                          <ProfileAvatar
                            use_domain_logo
                            email={r.email}
                            name={r.name || ""}
                            size="xs"
                          />
                          <span>
                            {r.name || r.email || t("common.unknown")}
                          </span>
                          {i < email.bcc.length - 1 && <span>,</span>}
                        </span>
                      ))}
                    </span>
                  </div>
                )}
                <div className="flex">
                  <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 font-medium text-txt-muted">
                    {t("common.date_label")}
                  </span>
                  <span className="text-txt-secondary">
                    {format_exact_datetime(new Date(email.timestamp))}
                  </span>
                </div>
                <div className="flex">
                  <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 font-medium text-txt-muted">
                    {t("common.subject_label")}
                  </span>
                  <span
                    className="min-w-0 text-txt-secondary break-words"
                    dir="auto"
                  >
                    {email.subject || t("mail.no_subject")}
                  </span>
                </div>
              </PopoverContent>
            </Popover>
            {(mail_item?.thread_message_count ?? thread_messages.length) >
              1 && (
              <span className="text-xs text-txt-muted">
                {t("mail.n_messages", {
                  count:
                    mail_item?.thread_message_count ?? thread_messages.length,
                })}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
