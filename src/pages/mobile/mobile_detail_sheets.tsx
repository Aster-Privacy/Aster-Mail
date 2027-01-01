//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";
import type { UserPreferences } from "@/services/api/preferences";
import type { TranslationKey } from "@/lib/i18n";

import { useState } from "react";
import { StarIcon } from "@/components/icons/theme_icons";
import {
  StarIcon as StarSolidIcon,
  ArchiveBoxIcon,
  InboxIcon,
  TrashIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  PrinterIcon,
  CodeBracketIcon,
  ClipboardDocumentIcon,
  DocumentTextIcon,
  AdjustmentsHorizontalIcon,
  HandRaisedIcon,
  BellSnoozeIcon,
  CalendarIcon,
  MoonIcon,
  SunIcon,
  InformationCircleIcon,
  Squares2X2Icon,
  ArrowDownTrayIcon,
  TagIcon,
  LanguageIcon,
} from "@heroicons/react/24/solid";

import { message_date_label } from "@/components/email/message_header_date";
import { format_safe_date } from "./mobile_thread_message";
import {
  TOOLBAR_ACTION_MAP,
  ALL_TOOLBAR_ACTION_IDS,
  DEFAULT_TOOLBAR,
  MAX_TOOLBAR_ACTIONS,
} from "./mobile_detail_toolbar";

import { ReadToggleIcon } from "@/components/email/read_state_icons";
import {
  NotSpamIcon,
  ReportPhishingIcon,
  ReportSpamIcon,
} from "@/components/email/spam_action_icons";
import {
  format_datetime_hint,
  format_exact_datetime,
} from "@/utils/date_format";
import { compute_snooze_target } from "@/utils/snooze_targets";
import { CustomSnoozeModal } from "@/components/modals/custom_snooze_modal";
import { trigger_download } from "@/utils/download_blob";
import { copy_text_or_throw } from "@/utils/copy_text";
import { PinIcon } from "@/components/common/icons";
import { use_i18n } from "@/lib/i18n/context";
import { MobileBottomSheet } from "@/components/mobile/mobile_bottom_sheet";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import {
  sender_trust_for,
  trusted_sender_name,
  use_sender_trust_context,
} from "@/hooks/use_sender_trust";
import { reply_to_header_value } from "@/utils/reply_to";
import { show_toast } from "@/components/toast/simple_toast";
import {
  format_bytes,
  has_sender_identity_doubt,
  has_system_origin,
} from "@/lib/utils";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { shows_end_to_end } from "@/services/crypto/sent_encryption_evidence";
import {
  format_raw_headers,
  get_message_id,
} from "@/utils/message_header_details";
import {
  BodyFormatRow,
  DetailsRow,
  EmailAuthDetails,
  HeadersBox,
  HeadersViewToggle,
  MailingListValue,
  ReplyToValue,
  get_header_insights,
  type HeadersViewMode,
} from "@/components/email/message_details_sections";

function sheet_sender(
  message: DecryptedThreadMessage | null,
  placeholder: string,
): { name: string; plain: boolean } {
  if (!message) return { name: "", plain: false };

  const trust =
    message.item_type === "received" || has_sender_identity_doubt(message)
      ? sender_trust_for({
          ...message,
          reply_to: reply_to_header_value(message.raw_headers),
          e2e_sender_bound: !!message.e2e_sender_bound,
        })
      : null;

  return {
    name: trusted_sender_name(
      trust,
      message.display_sender_name ?? message.sender_name,
      placeholder,
    ),
    plain: trust?.show_identity_marks === false,
  };
}

export function MobileActionMenuSheet({
  menu_message,
  menu_source,
  on_close,
  on_reply,
  on_reply_all,
  on_forward,
  on_toggle_star,
  on_toggle_pin,
  on_toggle_read,
  on_snooze,
  on_unsnooze,
  on_move_to_category,
  on_labels,
  on_archive,
  is_archived = false,
  on_spam,
  on_not_spam,
  is_spam,
  on_trash,
  on_toggle_dark_mode,
  on_toggle_all_dark_mode,
  on_print,
  on_view_source,
  plain_view,
  on_toggle_plain_view,
  on_translate,
  on_copy_id,
  on_message_details,
  on_block,
  on_report_phishing,
  can_report = true,
  is_phishing_reported = false,
  on_customize_toolbar,
  is_starred,
  is_pinned,
  is_all_dark,
  is_message_dark,
  format_detail,
  t,
}: {
  menu_message: DecryptedThreadMessage | null;
  menu_source: "message" | "toolbar";
  on_close: () => void;
  on_reply: () => void;
  on_reply_all: () => void;
  on_forward: () => void;
  on_toggle_star: () => void;
  on_toggle_pin: () => void;
  on_toggle_read: () => void;
  on_snooze: () => void;
  on_unsnooze?: () => void;
  on_move_to_category?: () => void;
  on_labels?: () => void;
  on_archive: () => void;
  is_archived?: boolean;
  on_spam?: () => void;
  on_not_spam: () => void;
  is_spam: boolean;
  on_trash: () => void;
  on_toggle_dark_mode: () => void;
  on_toggle_all_dark_mode: () => void;
  on_print: () => void;
  on_view_source: () => void;
  plain_view?: { available: boolean; active: boolean };
  on_toggle_plain_view?: () => void;
  on_translate?: () => void;
  on_copy_id: () => void;
  on_message_details: () => void;
  on_block: () => void;
  on_report_phishing: () => void;
  can_report?: boolean;
  is_phishing_reported?: boolean;
  on_customize_toolbar: () => void;
  is_starred: boolean;
  is_pinned: boolean;
  is_all_dark: boolean;
  is_message_dark: boolean;
  format_detail: (date: Date) => string;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}) {
  use_sender_trust_context();

  const menu_sender = sheet_sender(menu_message, t("common.unknown_sender"));

  return (
    <MobileBottomSheet
      aria_label={t("common.actions")}
      is_open={!!menu_message}
      on_close={on_close}
    >
      <div className="px-4 pb-4">
        {menu_message && (
          <div className="mb-3 flex items-center gap-3">
            <ProfileAvatar
              use_domain_logo
              email={
                menu_message.display_sender_email ?? menu_message.sender_email
              }
              name={menu_sender.name}
              plain={menu_sender.plain}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <p
                className="truncate text-[14px] font-medium text-[var(--text-primary)]"
                dir="auto"
              >
                {menu_sender.name}
              </p>
              <p className="truncate text-[12px] text-[var(--text-muted)]">
                {format_safe_date(menu_message.timestamp, format_detail)}
              </p>
            </div>
          </div>
        )}

        <div className="space-y-0.5">
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_reply}
          >
            <ArrowUturnLeftIcon className="h-5 w-5 text-[var(--text-muted)] rtl:-scale-x-100" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("mail.reply")}
            </span>
          </button>
          {menu_message &&
            (menu_message.to_recipients?.length ?? 0) +
              (menu_message.cc_recipients?.length ?? 0) >=
              2 && (
              <button
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={on_reply_all}
              >
                <ArrowUturnLeftIcon className="h-5 w-5 text-[var(--text-muted)] rtl:-scale-x-100" />
                <span className="text-[14px] text-[var(--text-primary)]">
                  {t("mail.reply_all")}
                </span>
              </button>
            )}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_forward}
          >
            <ArrowUturnRightIcon className="h-5 w-5 text-[var(--text-muted)] rtl:-scale-x-100" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("mail.forward")}
            </span>
          </button>

          <div className="my-1 h-px bg-[var(--border-primary)]" />

          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_toggle_star}
          >
            {is_starred ? (
              <StarSolidIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            ) : (
              <StarIcon className="h-5 w-5 text-[var(--text-muted)]" />
            )}
            <span className="text-[14px] text-[var(--text-primary)]">
              {is_starred ? t("mail.unstar") : t("mail.star")}
            </span>
          </button>
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_toggle_pin}
          >
            <PinIcon
              className={`h-5 w-5 ${is_pinned ? "-rotate-[38deg] text-[var(--accent-color,#3b82f6)]" : "text-[var(--text-muted)]"}`}
              filled={is_pinned}
            />
            <span className="text-[14px] text-[var(--text-primary)]">
              {is_pinned ? t("mail.unpin") : t("mail.pin_to_top")}
            </span>
          </button>
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_toggle_read}
          >
            <ReadToggleIcon
              className="h-5 w-5 text-[var(--text-muted)]"
              is_read={menu_message?.is_read}
            />
            <span className="text-[14px] text-[var(--text-primary)]">
              {menu_message?.is_read
                ? t("mail.mark_unread")
                : t("mail.mark_read")}
            </span>
          </button>

          <div className="my-1 h-px bg-[var(--border-primary)]" />

          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_snooze}
          >
            <BellSnoozeIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("common.snooze_label")}
            </span>
          </button>
          {on_unsnooze && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_unsnooze}
            >
              <InboxIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <span className="text-[14px] text-[var(--text-primary)]">
                {t("mail.unsnooze")}
              </span>
            </button>
          )}
          {on_move_to_category && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_move_to_category}
            >
              <Squares2X2Icon className="h-5 w-5 text-[var(--text-muted)]" />
              <span className="text-[14px] text-[var(--text-primary)]">
                {t("mail.move_to_category")}
              </span>
            </button>
          )}
          {on_labels && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_labels}
            >
              <TagIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <span className="text-[14px] text-[var(--text-primary)]">
                {t("common.labels")}
              </span>
            </button>
          )}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_archive}
          >
            {is_archived ? (
              <InboxIcon className="h-5 w-5 text-[var(--text-muted)]" />
            ) : (
              <ArchiveBoxIcon className="h-5 w-5 text-[var(--text-muted)]" />
            )}
            <span className="text-[14px] text-[var(--text-primary)]">
              {is_archived ? t("mail.move_to_inbox") : t("mail.archive_action")}
            </span>
          </button>
          {is_spam ? (
            <>
              <button
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={on_not_spam}
              >
                <NotSpamIcon className="h-5 w-5 text-emerald-500" />
                <span className="text-[14px] text-[var(--text-primary)]">
                  {t("mail.not_spam")}
                </span>
              </button>
              <p className="ps-11 pe-3 pb-2 text-[12px] text-[var(--text-muted)]">
                {t("mail.not_spam_reports_domains")}
              </p>
            </>
          ) : on_spam ? (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_spam}
            >
              <ReportSpamIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <span className="text-[14px] text-amber-600 dark:text-amber-400">
                {t("mail.report_spam")}
              </span>
            </button>
          ) : null}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_trash}
          >
            <TrashIcon
              className={`h-5 w-5 ${menu_message?.is_trashed ? "text-[var(--color-danger,#ef4444)]" : "text-[var(--text-secondary)]"}`}
            />
            <span
              className={`text-[14px] ${menu_message?.is_trashed ? "text-[var(--color-danger,#ef4444)]" : "text-[var(--text-primary)]"}`}
            >
              {menu_message?.is_trashed
                ? t("mail.delete_permanently")
                : t("mail.move_to_trash")}
            </span>
          </button>

          <div className="my-1 h-px bg-[var(--border-primary)]" />

          {menu_source === "message" && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_toggle_dark_mode}
            >
              {is_message_dark ? (
                <SunIcon className="h-5 w-5 text-[var(--text-muted)]" />
              ) : (
                <MoonIcon className="h-5 w-5 text-[var(--text-muted)]" />
              )}
              <span className="text-[14px] text-[var(--text-primary)]">
                {is_message_dark
                  ? t("mail.exit_dark_mode")
                  : t("mail.view_dark_mode")}
              </span>
            </button>
          )}
          {menu_source === "toolbar" && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_toggle_all_dark_mode}
            >
              {is_all_dark ? (
                <SunIcon className="h-5 w-5 text-[var(--text-muted)]" />
              ) : (
                <MoonIcon className="h-5 w-5 text-[var(--text-muted)]" />
              )}
              <span className="text-[14px] text-[var(--text-primary)]">
                {is_all_dark
                  ? t("mail.exit_all_dark_mode")
                  : t("mail.view_all_dark_mode")}
              </span>
            </button>
          )}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_print}
          >
            <PrinterIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("mail.print")}
            </span>
          </button>
          {plain_view?.available && on_toggle_plain_view && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_toggle_plain_view}
            >
              <DocumentTextIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <span className="text-[14px] text-[var(--text-primary)]">
                {plain_view.active
                  ? t("mail.show_original")
                  : t("mail.show_plain_text")}
              </span>
            </button>
          )}
          {on_translate && (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={on_translate}
            >
              <LanguageIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <span className="text-[14px] text-[var(--text-primary)]">
                {t("mail.translation_translate")}
              </span>
            </button>
          )}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_view_source}
          >
            <CodeBracketIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("mail.view_source")}
            </span>
          </button>
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_copy_id}
          >
            <ClipboardDocumentIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("mail.copy_message_id")}
            </span>
          </button>
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_message_details}
          >
            <InformationCircleIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("mail.message_details")}
            </span>
          </button>

          {can_report && (
            <>
              <button
                className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={on_block}
              >
                <HandRaisedIcon className="h-5 w-5 text-[var(--color-danger,#ef4444)]" />
                <span className="text-[14px] text-[var(--color-danger,#ef4444)]">
                  {t("mail.block_sender")}
                </span>
              </button>

              <div className="my-1 h-px bg-[var(--border-primary)]" />

              <button
                className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)] disabled:opacity-50"
                disabled={is_phishing_reported}
                type="button"
                onClick={on_report_phishing}
              >
                <ReportPhishingIcon className="h-5 w-5 text-red-600 dark:text-red-400" />
                <span className="text-[14px] text-red-600 dark:text-red-400">
                  {is_phishing_reported
                    ? t("common.reported_as_phishing")
                    : t("common.report_phishing")}
                </span>
              </button>

              <div className="my-1 h-px bg-[var(--border-primary)]" />
            </>
          )}

          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_customize_toolbar}
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("settings.customize_toolbar")}
            </span>
          </button>
        </div>
      </div>
    </MobileBottomSheet>
  );
}

export function MobileViewSourceSheet({
  message,
  on_close,
  t,
}: {
  message: DecryptedThreadMessage | null;
  on_close: () => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}) {
  return (
    <MobileBottomSheet
      aria_label={t("mail.view_source")}
      is_open={!!message}
      on_close={on_close}
    >
      <div className="px-4 pb-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
            {t("mail.view_source")}
          </h3>
          <button
            className="rounded-[var(--aster-radius-control)] px-2.5 py-1 text-[13px] font-medium text-[var(--accent-color,#3b82f6)] active:opacity-70"
            type="button"
            onClick={() => {
              if (message) {
                const source = message.html_content || message.body || "";

                copy_text_or_throw(source)
                  .then(() => {
                    show_toast(t("common.copied"), "success");
                  })
                  .catch(() => show_toast(t("common.failed_to_copy"), "error"));
              }
            }}
          >
            {t("common.copy")}
          </button>
        </div>
        <pre className="max-h-[60vh] overflow-auto rounded-xl bg-[var(--bg-tertiary)] p-4 text-[12px] leading-relaxed text-[var(--text-secondary)]">
          {message?.html_content || message?.body || ""}
        </pre>
      </div>
    </MobileBottomSheet>
  );
}

export function MobileSnoozeSheet({
  is_open,
  on_close,
  on_snooze,
}: {
  is_open: boolean;
  on_close: () => void;
  on_snooze: (date: Date) => void;
}) {
  const { t } = use_i18n();
  const [is_custom_open, set_is_custom_open] = useState(false);

  return (
    <>
      <MobileBottomSheet
        aria_label={t("common.snooze_label")}
        is_open={is_open}
        on_close={on_close}
      >
        <div className="px-4 pb-4">
          <h3 className="mb-3 text-[16px] font-semibold text-[var(--text-primary)]">
            {t("common.snooze_label")}
          </h3>
          <div className="space-y-1">
            {[
              {
                label: t("mail.later_today_snooze"),
                date: compute_snooze_target("later_today"),
              },
              {
                label: t("mail.tomorrow_snooze"),
                date: compute_snooze_target("tomorrow"),
              },
              {
                label: t("mail.this_weekend_snooze"),
                date: compute_snooze_target("this_weekend"),
              },
              {
                label: t("mail.next_week_snooze"),
                date: compute_snooze_target("next_week"),
              },
              {
                label: t("mail.next_month_snooze"),
                date: compute_snooze_target("next_month"),
              },
            ].map((opt) => (
              <button
                key={opt.label}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start active:bg-[var(--bg-tertiary)]"
                type="button"
                onClick={() => on_snooze(opt.date)}
              >
                <BellSnoozeIcon className="h-5 w-5 text-[var(--text-muted)]" />
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-[var(--text-primary)]">
                    {opt.label}
                  </p>
                  <p className="text-[12px] text-[var(--text-muted)]">
                    {format_datetime_hint(opt.date, true)}
                  </p>
                </div>
              </button>
            ))}
            <button
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={() => {
                set_is_custom_open(true);
                on_close();
              }}
            >
              <CalendarIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <p className="flex-1 text-[14px] font-medium text-[var(--text-primary)]">
                {t("mail.pick_date_time")}
              </p>
            </button>
          </div>
        </div>
      </MobileBottomSheet>
      <CustomSnoozeModal
        is_open={is_custom_open}
        on_close={() => set_is_custom_open(false)}
        on_snooze={async (date) => on_snooze(date)}
      />
    </>
  );
}

export function MobileToolbarCustomizerSheet({
  is_open,
  on_close,
  preferences_toolbar_actions,
  update_preference,
  t,
}: {
  is_open: boolean;
  on_close: () => void;
  preferences_toolbar_actions?: string[];
  update_preference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K],
    immediate?: boolean,
  ) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}) {
  return (
    <MobileBottomSheet
      aria_label={t("settings.customize_toolbar")}
      is_open={is_open}
      on_close={on_close}
    >
      <div className="px-4 pb-4" style={{ minHeight: 320 }}>
        <h3 className="mb-1 text-[16px] font-semibold text-[var(--text-primary)]">
          {t("settings.customize_toolbar")}
        </h3>
        <p className="mb-4 text-[13px] text-[var(--text-muted)]">
          {t("settings.customize_toolbar_description")}
        </p>

        {(["quick", "organize"] as const).map((group) => {
          const group_label =
            group === "quick"
              ? t("settings.toolbar_section_quick_actions")
              : t("settings.toolbar_section_organize");
          const group_actions = ALL_TOOLBAR_ACTION_IDS.filter(
            (id) => TOOLBAR_ACTION_MAP[id].group === group,
          );

          return (
            <div key={group} className="mb-3">
              <p className="mb-2 text-[12px] font-semibold text-[var(--text-muted)]">
                {group_label}
              </p>
              <div className="space-y-1">
                {group_actions.map((id) => {
                  const config = TOOLBAR_ACTION_MAP[id];
                  const current =
                    preferences_toolbar_actions ?? DEFAULT_TOOLBAR;
                  const is_active = current.includes(id);
                  const at_limit =
                    !is_active && current.length >= MAX_TOOLBAR_ACTIONS;
                  const Icon = config.icon;

                  return (
                    <button
                      key={id}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 active:bg-[var(--bg-tertiary)] ${
                        at_limit ? "opacity-40" : ""
                      }`}
                      disabled={at_limit}
                      type="button"
                      onClick={() => {
                        if (is_active && current.length <= 1) return;
                        const next = is_active
                          ? current.filter((a) => a !== id)
                          : [...current, id];

                        update_preference("mobile_toolbar_actions", next, true);
                      }}
                    >
                      <Icon
                        className={`h-5 w-5 ${config.is_danger ? "text-[var(--color-danger,#ef4444)]" : "text-[var(--text-muted)]"}`}
                      />
                      <span className="flex-1 text-start text-[14px] text-[var(--text-primary)]">
                        {t(config.label_key as TranslationKey)}
                      </span>
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-md ${
                          is_active
                            ? ""
                            : "border border-[var(--border-primary)]"
                        }`}
                        style={
                          is_active
                            ? {
                                background:
                                  "linear-gradient(180deg, var(--accent-color, #3b82f6) 0%, var(--accent-color-hover, #2563eb) 100%)",
                                boxShadow:
                                  "0 1px 2px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
                              }
                            : undefined
                        }
                      >
                        {is_active && (
                          <svg
                            className="h-3 w-3 text-[var(--accent-fg,#ffffff)]"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 12 12"
                          >
                            <path d="M2 6l3 3 5-5" />
                          </svg>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        <p className="mt-1 text-[12px] text-[var(--text-muted)]">
          {t("settings.toolbar_dots_hint")}
        </p>
      </div>
    </MobileBottomSheet>
  );
}

function build_message_headers(message: DecryptedThreadMessage): string {
  const raw = format_raw_headers(message.raw_headers);

  if (raw) return raw;

  const lines: string[] = [];

  lines.push(`From: ${message.sender_name} <${message.sender_email}>`);

  if (message.to_recipients && message.to_recipients.length > 0) {
    const to_value = message.to_recipients
      .map((r) => (r.name ? `${r.name} <${r.email}>` : r.email))
      .join(", ");

    lines.push(`To: ${to_value}`);
  }

  lines.push(`Subject: ${message.subject}`);
  lines.push(`Date: ${new Date(message.timestamp).toUTCString()}`);
  lines.push(`Message-ID: <${message.id}@astermail.org>`);
  lines.push(`MIME-Version: 1.0`);
  lines.push(`Content-Type: text/html`);
  lines.push(`X-Mailer: AsterMail/1.0`);

  return lines.join("\n");
}

function get_mobile_location_label(
  message: DecryptedThreadMessage,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
): string {
  if (message.is_deleted || message.is_trashed) return t("mail.trashed_label");
  if (message.item_type === "sent") return t("mail.sent_label");
  if (message.item_type === "draft") return t("mail.draft");

  return t("common.mail");
}

export function MobileMessageDetailsSheet({
  message,
  on_close,
  size_bytes,
  t,
}: {
  message: DecryptedThreadMessage | null;
  on_close: () => void;
  size_bytes?: number;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}) {
  use_sender_trust_context();

  const details_sender = sheet_sender(message, t("common.unknown_sender"));
  const headers = message ? build_message_headers(message) : "";
  const [headers_mode, set_headers_mode] =
    useState<HeadersViewMode>("formatted");
  const insights = get_header_insights(
    message?.raw_headers,
    message ?? {},
    message?.sender_email ?? "",
  );
  const message_id = get_message_id(message?.raw_headers);
  const has_raw_headers = !!message?.raw_headers?.length;

  const handle_copy_headers = () => {
    copy_text_or_throw(headers)
      .then(() => {
        show_toast(t("mail.headers_copied"), "success");
      })
      .catch(() => show_toast(t("common.failed_to_copy"), "error"));
  };

  const handle_download_headers = () => {
    if (!message) return;

    trigger_download(
      new Blob([headers], { type: "text/plain;charset=utf-8" }),
      `headers-${message.id}.txt`,
    );
  };

  return (
    <MobileBottomSheet
      aria_label={t("mail.message_details")}
      is_open={!!message}
      on_close={on_close}
    >
      <div className="px-4 pb-4">
        <h3 className="mb-3 text-[16px] font-semibold text-[var(--text-primary)]">
          {t("mail.message_details")}
        </h3>

        {message && (
          <div className="space-y-2.5 mb-4">
            <div className="flex">
              <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                {t("common.from_label")}
              </span>
              <span
                className="min-w-0 text-[12px] text-[var(--text-secondary)] break-all"
                dir="auto"
              >
                {details_sender.name} &lt;
                {message.display_sender_email ?? message.sender_email}&gt;
              </span>
            </div>

            {insights.reply_to && (
              <DetailsRow label={t("mail.reply_to_label")} variant="mobile">
                <ReplyToValue {...insights.reply_to} />
              </DetailsRow>
            )}

            {message.to_recipients && message.to_recipients.length > 0 && (
              <div className="flex">
                <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                  {t("common.to_label")}
                </span>
                <span className="min-w-0 text-[12px] text-[var(--text-secondary)] break-all">
                  {message.to_recipients
                    .map((r) => (r.name ? `${r.name} <${r.email}>` : r.email))
                    .join(", ")}
                </span>
              </div>
            )}

            {message.cc_recipients && message.cc_recipients.length > 0 && (
              <div className="flex">
                <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                  {t("common.cc_label")}
                </span>
                <span className="min-w-0 text-[12px] text-[var(--text-secondary)] break-all">
                  {message.cc_recipients
                    .map((r) => (r.name ? `${r.name} <${r.email}>` : r.email))
                    .join(", ")}
                </span>
              </div>
            )}

            {message.bcc_recipients && message.bcc_recipients.length > 0 && (
              <div className="flex">
                <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                  {t("common.bcc_label")}
                </span>
                <span className="min-w-0 text-[12px] text-[var(--text-secondary)] break-all">
                  {message.bcc_recipients
                    .map((r) => (r.name ? `${r.name} <${r.email}>` : r.email))
                    .join(", ")}
                </span>
              </div>
            )}

            <div className="flex">
              <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                {message_date_label(message, t)}
              </span>
              <span className="text-[12px] text-[var(--text-secondary)]">
                {format_safe_date(message.timestamp, (date) =>
                  format_exact_datetime(date, undefined, t),
                )}
              </span>
            </div>

            <div className="flex">
              <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                {t("common.subject_label")}
              </span>
              <span
                className="min-w-0 text-[12px] text-[var(--text-secondary)] break-words"
                dir="auto"
              >
                {message.subject || t("mail.no_subject")}
              </span>
            </div>

            {insights.mailing_list && (
              <DetailsRow label={t("mail.mailing_list_label")} variant="mobile">
                <MailingListValue {...insights.mailing_list} />
              </DetailsRow>
            )}

            {message_id && (
              <div className="flex">
                <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                  {t("mail.message_id_label")}
                </span>
                <span className="min-w-0 text-[12px] text-[var(--text-secondary)] break-all">
                  {message_id}
                </span>
              </div>
            )}

            {size_bytes != null && size_bytes > 0 && (
              <div className="flex">
                <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                  {t("mail.size_label")}
                </span>
                <span className="text-[12px] text-[var(--text-secondary)]">
                  {format_bytes(size_bytes)}
                </span>
              </div>
            )}

            <div className="flex">
              <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                {t("mail.location_label")}
              </span>
              <span className="text-[12px] text-[var(--text-secondary)]">
                {get_mobile_location_label(message, t)}
              </span>
            </div>

            <div className="flex items-center">
              <span className="min-w-20 flex-shrink-0 whitespace-nowrap pe-2 text-[12px] font-medium text-[var(--text-muted)]">
                {t("mail.encryption_label")}
              </span>
              <EncryptionInfoDropdown
                e2e_verified={!!message.e2e_verified}
                sender_bound={!!message.e2e_sender_bound}
                details_sealed={!!message.e2e_details_sealed}
                has_pq_protection={false}
                has_recipient_key={message.has_recipient_key}
                is_external={message.is_external}
                is_received={message.item_type === "received"}
                system_origin={has_system_origin(message)}
                label={
                  shows_end_to_end({
                    ...message,
                    is_received: message.item_type === "received",
                  })
                    ? t("mail.zero_access_encrypted")
                    : t("common.protected_in_transit")
                }
                sender_verification={message.sender_verification}
                sent_encryption_scope={message.sent_encryption_scope}
                size={14}
              />
            </div>

            <BodyFormatRow format={insights.body_format} variant="mobile" />
          </div>
        )}

        {message?.item_type === "received" && (
          <section className="mb-4 space-y-2.5 border-t border-[var(--border-secondary)] pt-3">
            <h4 className="text-[14px] font-semibold text-[var(--text-primary)]">
              {t("mail.authentication_section")}
            </h4>
            <EmailAuthDetails
              results={message}
              sender_email={
                message.display_sender_email ?? message.sender_email
              }
              variant="mobile"
            />
            {insights.signed_by && (
              <DetailsRow label={t("mail.signed_by_label")} variant="mobile">
                <bdi dir="ltr">{insights.signed_by}</bdi>
              </DetailsRow>
            )}
            {insights.mailed_by && (
              <DetailsRow label={t("mail.mailed_by_label")} variant="mobile">
                <bdi dir="ltr">{insights.mailed_by}</bdi>
              </DetailsRow>
            )}
          </section>
        )}

        <div>
          <h4 className="mb-2 text-[14px] font-semibold text-[var(--text-primary)]">
            {t("mail.message_headers")}
          </h4>
          <div className="mb-2 flex items-center justify-between gap-2">
            {has_raw_headers ? (
              <HeadersViewToggle
                mode={headers_mode}
                on_change={set_headers_mode}
              />
            ) : (
              <span />
            )}
            <div className="flex items-center gap-1">
              <button
                className="inline-flex items-center gap-1 rounded-[var(--aster-radius-control)] px-2 py-1 text-[12px] font-medium text-[var(--accent-color,#3b82f6)] active:opacity-70"
                type="button"
                onClick={handle_copy_headers}
              >
                <ClipboardDocumentIcon className="h-3.5 w-3.5" />
                {t("mail.copy_headers")}
              </button>
              <button
                className="inline-flex items-center gap-1 rounded-[var(--aster-radius-control)] px-2 py-1 text-[12px] font-medium text-[var(--accent-color,#3b82f6)] active:opacity-70"
                type="button"
                onClick={handle_download_headers}
              >
                <ArrowDownTrayIcon className="h-3.5 w-3.5" />
                {t("mail.download_headers")}
              </button>
            </div>
          </div>
          <HeadersBox
            className="rounded-xl text-[11px]"
            mode={headers_mode}
            raw_headers={message?.raw_headers}
            text={headers}
          />
        </div>
      </div>
    </MobileBottomSheet>
  );
}
