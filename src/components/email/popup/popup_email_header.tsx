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
import {
  message_chip_tip,
  type MessageChipKind,
} from "@/components/email/message_chip_tip";
import type { DecryptedThreadMessage } from "@/types/thread";
import { OpenSpamTag } from "@/components/email/open_spam_tag";
import {
  build_recipient_summary_labels,
  is_primary_address,
} from "@/utils/recipient_summary";
import { use_auth_safe } from "@/contexts/auth_context";
import { use_date_format } from "@/hooks/use_date_format";
import type { TranslationKey } from "@/lib/i18n";
import type { MailItem } from "@/services/api/mail";
import type { DecryptedEmail } from "@/components/email/hooks/use_popup_viewer";
import type { ExternalContentReport } from "@/lib/html_sanitizer";

import { useState, useMemo, useSyncExternalStore } from "react";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";

import {
  live_sender_identity_reader,
  no_live_sender_identity,
  sender_identity_notice_kind,
  subscribe_message_sender_identity,
} from "@/components/email/banners/sender_identity_notice";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import {
  CopyableAddress,
  RecipientAddress,
} from "@/components/email/copyable_address";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { displayed_header } from "@/components/email/shared/displayed_header";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { SafetyNumberNotice } from "@/components/common/safety_number/safety_number_notice";
import { TrackingProtectionShield } from "@/components/email/tracking_protection_shield";
import { ExpirationCountdown } from "@/components/email/expiration_countdown";
import { SnoozeBadge } from "@/components/ui/snooze_badge";
import {
  EmailTag,
  hex_to_variant,
  type TagIconName,
} from "@/components/ui/email_tag";
import { use_tags } from "@/hooks/use_tags";
import {
  has_system_origin,
  is_system_email,
  trust_source_for_display,
  is_aster_trusted_sender,
} from "@/lib/utils";
import { OfficialBadge } from "@/components/email/official_badge";
import { PriorityBadge } from "@/components/email/priority_badge";
import { priority_from_headers } from "@/services/mail_priority";
import { VerifiedSenderBadge } from "@/components/email/verified_sender_badge";
import {
  is_sender_judged,
  trusted_sender_name,
  use_sender_trust,
  use_sender_trust_context,
} from "@/hooks/use_sender_trust";
import { reply_to_header_value } from "@/utils/reply_to";
import { ForwardedViaLine } from "@/components/email/shared/forwarded_via_line";
import { get_label_hints, type LabelHint } from "@/stores/label_hints_store";

interface PopupEmailHeaderProps {
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  email: DecryptedEmail;
  mail_item: MailItem | null;
  is_fullscreen: boolean;
  thread_messages: DecryptedThreadMessage[];
  pending_thread_count?: number;
  timestamp_date: React.MutableRefObject<Date | null>;
  snoozed_until?: string;
  on_close: () => void;
  on_compose?: (email: string) => void;
  tracking_report?: ExternalContentReport | null;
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

export function PopupEmailHeader({
  t,
  email: opened_email,
  mail_item,
  is_fullscreen,
  thread_messages,
  pending_thread_count = 0,
  timestamp_date,
  snoozed_until,
  on_close,
  on_compose,
  tracking_report,
  label_hints,
  label_tokens,
  is_hint_visible,
}: PopupEmailHeaderProps) {
  const { format_exact_datetime } = use_date_format();
  const source_email = displayed_header(opened_email, thread_messages);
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
  const [show_headers, set_show_headers] = useState(false);
  const auth = use_auth_safe();
  const recipient_labels = build_recipient_summary_labels(
    email.to,
    email.cc,
    (address) => is_primary_address(address, auth?.user?.email),
    t("common.me"),
  );
  const { get_tag_by_token } = use_tags();
  const label_chips = useMemo(() => {
    const seen = new Set<string>();
    const from_item: {
      token: string;
      name: string;
      color?: string;
      icon?: string;
      show_icon: boolean;
      kind: MessageChipKind;
    }[] = [];

    for (const f of mail_item?.labels ?? []) {
      if (f.name && !seen.has(f.token)) {
        seen.add(f.token);
        from_item.push({
          token: f.token,
          name: f.name,
          color: f.color as string | undefined,
          icon: f.icon,
          show_icon: true,
          kind: "folder",
        });
      }
    }
    for (const f of mail_item?.folders ?? []) {
      if (f.name && !seen.has(f.token)) {
        seen.add(f.token);
        from_item.push({
          token: f.token,
          name: f.name,
          color: (f.color as string | undefined) || "#3b82f6",
          icon: f.icon || "folder",
          show_icon: true,
          kind: "folder",
        });
      }
    }
    for (const token of label_tokens) {
      const tag = get_tag_by_token(token);

      if (tag?.name && !seen.has(token)) {
        seen.add(token);
        from_item.push({
          token,
          name: tag.name,
          color: tag.color,
          icon: tag.icon,
          show_icon: true,
          kind: "label",
        });
      }
    }
    const resolved =
      from_item.length === 0
        ? (label_hints?.length
            ? label_hints
            : get_label_hints(mail_item?.id ?? email.id)
          ).filter(is_hint_visible)
        : [
            ...from_item,
            ...(label_hints ?? []).filter(
              (hint) => !seen.has(hint.token) && is_hint_visible(hint),
            ),
          ];

    if (is_system_email(email)) {
      return [
        {
          token: "__system__",
          name: t("common.system"),
          color: "#3b82f6",
          icon: "info",
          show_icon: true,
          kind: "system" as const,
        },
        ...resolved,
      ];
    }

    return resolved;
  }, [
    mail_item?.labels,
    mail_item?.folders,
    label_tokens,
    is_hint_visible,
    mail_item?.id,
    label_hints,
    get_tag_by_token,
    email.id,
    email.sender_email,
    email.sender_identity,
    email.system_origin,
    email.is_external,
    t,
  ]);

  const raw_sender_name = email.display_sender_name ?? email.sender;
  const reply_to_value = useMemo(
    () => reply_to_header_value(email.raw_headers) ?? email.reply_to?.email,
    [email.raw_headers, email.reply_to?.email],
  );
  const show_sender_email = email.display_sender_email ?? email.sender_email;
  const evaluated_trust = use_sender_trust(
    {
      sender_name: email.sender,
      sender_email: email.sender_email,
      display_sender_name: email.display_sender_name,
      display_sender_email: email.display_sender_email,
      reply_to: reply_to_value,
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
    { shown_name: raw_sender_name, shown_email: show_sender_email },
  );
  const { own_addresses } = use_sender_trust_context();
  const sender_trust = is_sender_judged(
    mail_item?.item_type,
    email,
    own_addresses,
  )
    ? evaluated_trust
    : null;
  const marks_hidden = sender_trust?.show_identity_marks === false;
  const show_sender_name = trusted_sender_name(
    sender_trust,
    raw_sender_name,
    t("common.unknown_sender"),
  );

  return (
    <>
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-1 flex-shrink-0">
          <EncryptionInfoDropdown
            message={email}
            e2e_verified={!!email.e2e_verified}
            sender_bound={!!email.e2e_sender_bound}
            details_sealed={!!email.e2e_details_sealed}
            sent_encryption_scope={email.sent_encryption_scope}
            has_pq_protection={!!mail_item?.ephemeral_pq_key}
            has_recipient_key={!!mail_item?.has_recipient_key}
            is_external={!!mail_item?.is_external}
            is_received={mail_item?.item_type === "received"}
            system_origin={has_system_origin(email)}
            sender_verification={email.sender_verification}
            size={20}
          />
          <SafetyNumberNotice email={email.sender_email} name={email.sender} />
          {tracking_report && (
            <TrackingProtectionShield report={tracking_report} size={20} />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 flex-1 min-w-0">
          <h1
            className="text-lg font-semibold leading-snug break-words text-txt-primary"
            dir="auto"
          >
            {email.subject || t("mail.no_subject")}
          </h1>
          {mail_item?.is_spam === true && (
            <OpenSpamTag
              dmarc_result={mail_item.dmarc_result}
              raw_headers={email.raw_headers}
            />
          )}
          {label_chips.map((chip) => (
            <EmailTag
              key={chip.token}
              className="mail_label_open flex-shrink-0"
              custom_color={chip.color}
              icon={(chip.icon as TagIconName) || "folder"}
              label={chip.name}
              show_icon={chip.show_icon}
              tip={message_chip_tip(t, chip.kind, chip.name)}
              variant={chip.color ? hex_to_variant(chip.color) : "neutral"}
            />
          ))}
        </div>
        {email.expires_at && (
          <ExpirationCountdown expires_at={email.expires_at} size="sm" />
        )}
        {is_fullscreen && (
          <button
            aria-label={t("common.close")}
            className="p-1 rounded hover:bg-[var(--aster-hover)] transition-colors flex-shrink-0"
            onClick={on_close}
          >
            <XMarkIcon className="w-5 h-5 text-txt-muted" />
          </button>
        )}
      </div>

      {thread_messages.length + pending_thread_count > 1 && (
        <div className="flex items-start gap-3">
          <ProfileAvatar
            clickable
            use_domain_logo
            email={show_sender_email}
            name={show_sender_name}
            on_compose={on_compose}
            plain={marks_hidden}
            sender_authenticated={
              !marks_hidden &&
              is_aster_trusted_sender(
                trust_source_for_display(email, show_sender_email),
              )
            }
            size="md"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm text-txt-primary">
                {show_sender_name}
              </span>
              {!sender_trust?.warning && !marks_hidden && (
                <OfficialBadge sender={email} />
              )}
              {(!sender_trust || sender_trust.show_verified_badge === true) && (
                <VerifiedSenderBadge
                  domain={email.sender_verified_domain}
                  shown_email={show_sender_email}
                />
              )}
              {snoozed_until && (
                <SnoozeBadge
                  className="flex-shrink-0"
                  size="default"
                  snoozed_until={snoozed_until}
                />
              )}
              <PriorityBadge
                priority={priority_from_headers(email.raw_headers)}
              />
            </div>

            <ForwardedViaLine
              className="block w-fit max-w-full truncate text-xs text-txt-muted"
              sender={email}
            />
            <div className="flex items-center gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="group -ms-2 flex min-w-0 max-w-[36ch] items-center gap-1 rounded-[var(--aster-radius-control)] px-2 py-1 text-start text-xs text-txt-muted transition-colors hover:bg-[var(--aster-island-hover)] hover:text-txt-primary data-[state=open]:bg-[var(--aster-island-hover)] data-[state=open]:text-txt-primary"
                    type="button"
                  >
                    <span className="truncate">
                      {recipient_labels.length > 0
                        ? `${t("common.to_label")} ${recipient_labels.join(", ")}`
                        : t("common.to_me")}
                    </span>
                    <ChevronDownIcon className="h-3.5 w-3.5 flex-shrink-0 stroke-[2.25] transition-transform duration-150 group-data-[state=open]:rotate-180" />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  data-message-details=""
                  data-selectable=""
                  className="select-text w-max min-w-[20rem] max-w-[90vw] max-h-[min(var(--radix-popover-content-available-height,80dvh),40rem)] overflow-y-auto overscroll-contain p-3 text-xs space-y-2"
                  collisionPadding={12}
                  side="bottom"
                >
                  <div className="grid grid-cols-[3.5rem_1fr] gap-x-2 items-start">
                    <span className="whitespace-nowrap font-medium text-txt-muted">
                      {t("common.from_label")}
                    </span>
                    <span className="min-w-0 text-txt-secondary break-words">
                      {show_sender_name ? `${show_sender_name} ` : ""}
                      <CopyableAddress
                        address={show_sender_email}
                        className="text-txt-muted [overflow-wrap:anywhere]"
                      >
                        &lt;{show_sender_email}&gt;
                      </CopyableAddress>
                    </span>
                  </div>
                  <div className="grid grid-cols-[3.5rem_1fr] gap-x-2 items-start">
                    <span className="whitespace-nowrap font-medium pt-0.5 text-txt-muted">
                      {t("common.to_label")}
                    </span>
                    <span className="min-w-0 flex flex-wrap items-center gap-1 text-txt-secondary">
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
                              <RecipientAddress email={r.email} name={r.name} />
                              {i < email.to.length - 1 && <span>,</span>}
                            </span>
                          ))
                        : t("common.me")}
                    </span>
                  </div>
                  {email.cc.length > 0 && (
                    <div className="grid grid-cols-[3.5rem_1fr] gap-x-2 items-start">
                      <span className="whitespace-nowrap font-medium pt-0.5 text-txt-muted">
                        {t("common.cc_label")}
                      </span>
                      <span className="min-w-0 flex flex-wrap items-center gap-1 text-txt-secondary">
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
                            <RecipientAddress email={r.email} name={r.name} />
                            {i < email.cc.length - 1 && <span>,</span>}
                          </span>
                        ))}
                      </span>
                    </div>
                  )}
                  {email.bcc.length > 0 && (
                    <div className="grid grid-cols-[3.5rem_1fr] gap-x-2 items-start">
                      <span className="whitespace-nowrap font-medium pt-0.5 text-txt-muted">
                        {t("common.bcc_label")}
                      </span>
                      <span className="min-w-0 flex flex-wrap items-center gap-1 text-txt-secondary">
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
                            <RecipientAddress email={r.email} name={r.name} />
                            {i < email.bcc.length - 1 && <span>,</span>}
                          </span>
                        ))}
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-[3.5rem_1fr] gap-x-2 items-start">
                    <span className="whitespace-nowrap font-medium text-txt-muted">
                      {t("common.date_label")}
                    </span>
                    <span className="min-w-0 text-txt-secondary">
                      {timestamp_date.current
                        ? format_exact_datetime(timestamp_date.current)
                        : email.timestamp}
                    </span>
                  </div>
                  <div className="grid grid-cols-[3.5rem_1fr] gap-x-2 items-start">
                    <span className="whitespace-nowrap font-medium text-txt-muted">
                      {t("common.subject_label")}
                    </span>
                    <span
                      className="min-w-0 text-txt-secondary break-words"
                      dir="auto"
                    >
                      {email.subject || t("mail.no_subject")}
                    </span>
                  </div>
                  {email.raw_headers && email.raw_headers.length > 0 && (
                    <>
                      <div className="border-t border-[var(--aster-floating-divider,var(--border-secondary))] pt-2 mt-1">
                        <button
                          className="text-xs text-brand hover:text-brand-hover transition-colors"
                          onClick={() => set_show_headers(!show_headers)}
                        >
                          {show_headers
                            ? t("mail.hide_headers")
                            : t("mail.show_headers")}
                        </button>
                      </div>
                      {show_headers && (
                        <div className="max-h-64 overflow-y-auto space-y-1.5 text-[11px] font-mono">
                          {email.raw_headers.map((header, index) => (
                            <div key={index} className="flex gap-2">
                              <span className="flex-shrink-0 font-semibold text-txt-muted whitespace-nowrap">
                                {header.name}:
                              </span>
                              <span className="text-txt-secondary break-all">
                                {header.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </PopoverContent>
              </Popover>
              {(mail_item?.thread_message_count ?? thread_messages.length) >
                1 && (
                <span className="text-xs text-txt-muted">
                  {mail_item?.thread_message_count ?? thread_messages.length}{" "}
                  {t("mail.messages_label")}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
