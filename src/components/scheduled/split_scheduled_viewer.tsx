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

import { useState, useCallback, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/20/solid";
import {
  PaperAirplaneIcon,
  PencilIcon,
  TrashIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@/components/ui/button";

import { copy_text_or_throw } from "@/utils/copy_text";
import { ScheduledFailureBanner } from "@/components/scheduled/scheduled_failure_banner";
import { EmailTag } from "@/components/ui/email_tag";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { use_i18n } from "@/lib/i18n/context";
import {
  send_scheduled_now,
  get_scheduled_email_for_edit,
  reschedule_email,
  type ScheduledEmailWithContent,
} from "@/services/api/scheduled";
import { cancel_scheduled_keeping_draft } from "@/services/scheduled_draft_copy";
import { SCHEDULED_KEPT } from "@/services/scheduled_discard_prompt";
import { SchedulePicker } from "@/components/compose/schedule_picker";
import { use_auth } from "@/contexts/auth_context";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { DdgFavicon } from "@/components/compose/ddg_favicon";
import { has_rich_html } from "@/lib/html_sanitizer";
import { use_preferences } from "@/contexts/preferences_context";
import { scheduled_body_html } from "@/components/scheduled/scheduled_body_html";
import { use_lockdown_held } from "@/hooks/use_lockdown_held";
import { get_email_username } from "@/lib/utils";
import { saved_contact_name } from "@/lib/sender_trust_store";
import { recipient_with_address } from "@/utils/recipient_summary";
import { use_sender_trust_context } from "@/hooks/use_sender_trust";
import { SandboxedEmailRenderer } from "@/components/email/sandboxed_email_renderer";
import {
  emit_email_sent,
  emit_mail_changed,
  emit_scheduled_changed,
} from "@/hooks/mail_events";
import {
  app_hour12,
  app_locale,
  get_display_time_zone,
} from "@/utils/date_format";
import { ButtonSpinner } from "@/components/ui/spinner";
import { is_scheduled_sending_limited } from "@/components/scheduled/scheduled_failure";

interface ScheduledData {
  id: string;
  to_recipients: string[];
  cc_recipients: string[];
  bcc_recipients: string[];
  subject: string;
  body: string;
  scheduled_at: string;
  status?: string;
  failure_reason?: string;
  content_verified?: boolean;
  owner_account_id?: string | null;
}

interface SplitScheduledViewerProps {
  scheduled_data: ScheduledData;
  on_close: () => void;
  on_edit?: (
    email: ScheduledEmailWithContent,
    owner_account_id?: string | null,
  ) => void;
}

function format_scheduled_time(
  iso_string: string,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
): string {
  const date = new Date(iso_string);
  const now = new Date();
  const diff_ms = date.getTime() - now.getTime();
  const diff_hours = diff_ms / (1000 * 60 * 60);

  if (diff_hours < 0) {
    return t("common.sending_soon");
  }

  if (diff_hours < 1) {
    const mins = Math.round(diff_hours * 60);

    return t("common.in_x_minutes", { count: mins });
  }

  if (diff_hours < 24) {
    return date.toLocaleTimeString(app_locale(), {
      timeZone: get_display_time_zone(),
      hour: "2-digit",
      hour12: app_hour12(),
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString(app_locale(), {
    timeZone: get_display_time_zone(),
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    hour12: app_hour12(),
    minute: "2-digit",
  });
}

function format_full_date(iso_string: string): string {
  const date = new Date(iso_string);

  return date.toLocaleDateString(app_locale(), {
    timeZone: get_display_time_zone(),
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    hour12: app_hour12(),
    minute: "2-digit",
  });
}

export function SplitScheduledViewer({
  scheduled_data,
  on_close,
  on_edit,
}: SplitScheduledViewerProps): React.ReactElement {
  const { t } = use_i18n();
  const { preferences } = use_preferences();

  use_lockdown_held();
  const { vault } = use_auth();
  const [show_cancel_confirm, set_show_cancel_confirm] = useState(false);
  const [is_cancelling, set_is_cancelling] = useState(false);
  const [is_sending_now, set_is_sending_now] = useState(false);
  const [is_loading_content, set_is_loading_content] = useState(false);
  const [is_rescheduling, set_is_rescheduling] = useState(false);
  const [current_scheduled_at, set_current_scheduled_at] = useState(
    scheduled_data.scheduled_at,
  );

  useEffect(() => {
    set_current_scheduled_at(scheduled_data.scheduled_at);
  }, [scheduled_data.scheduled_at]);

  const is_unreadable = scheduled_data.content_verified === false;

  const copy_to_clipboard = useCallback(
    async (text: string, label: string) => {
      try {
        await copy_text_or_throw(text);
        show_toast(t("common.item_copied", { label }), "success");
      } catch {
        show_toast(t("common.failed_to_copy"), "error");
      }
    },
    [t],
  );

  const handle_cancel = useCallback(async () => {
    set_is_cancelling(true);

    const response = await cancel_scheduled_keeping_draft(scheduled_data.id);

    set_is_cancelling(false);
    set_show_cancel_confirm(false);

    if (!response.error) {
      show_action_toast({
        message: t("common.scheduled_email_cancelled"),
        action_type: "trash",
        email_ids: [scheduled_data.id],
      });
      emit_scheduled_changed({
        action: "cancelled",
        email_id: scheduled_data.id,
      });
      emit_mail_changed();
      on_close();
    } else if (response.code !== SCHEDULED_KEPT) {
      show_toast(response.error || t("common.something_went_wrong"), "error");
    }
  }, [scheduled_data.id, on_close, t]);

  const handle_reschedule = useCallback(
    async (date: Date | null) => {
      if (!date || is_unreadable) return;

      set_is_rescheduling(true);

      const response = await reschedule_email(
        scheduled_data.id,
        date.toISOString(),
      );

      set_is_rescheduling(false);

      if (!response.error) {
        set_current_scheduled_at(date.toISOString());
        show_toast(t("common.send_time_updated"), "success");
        emit_scheduled_changed({
          action: "updated",
          email_id: scheduled_data.id,
        });
        emit_mail_changed();
      } else {
        show_toast(response.error || t("common.something_went_wrong"), "error");
      }
    },
    [scheduled_data.id, t, is_unreadable],
  );

  const handle_send_now = useCallback(async () => {
    if (is_unreadable) return;

    set_is_sending_now(true);

    const response = await send_scheduled_now(scheduled_data.id);

    set_is_sending_now(false);

    if (!response.error) {
      show_toast(t("common.email_sent_successfully"), "success");
      emit_scheduled_changed({
        action: "sent",
        email_id: scheduled_data.id,
      });
      emit_email_sent();
      emit_mail_changed();
      on_close();
    } else {
      show_toast(response.error || t("common.something_went_wrong"), "error");
    }
  }, [scheduled_data.id, on_close, t, is_unreadable]);

  const handle_edit = useCallback(async () => {
    if (!vault || !on_edit || is_unreadable) return;

    set_is_loading_content(true);

    const response = await get_scheduled_email_for_edit(
      scheduled_data.id,
      vault,
    );

    set_is_loading_content(false);

    if (!response.error && response.data) {
      on_edit(response.data, scheduled_data.owner_account_id ?? null);
      on_close();
    } else {
      show_toast(response.error || t("common.something_went_wrong"), "error");
    }
  }, [
    scheduled_data.id,
    scheduled_data.owner_account_id,
    vault,
    on_edit,
    on_close,
    t,
    is_unreadable,
  ]);

  use_sender_trust_context();

  const primary_recipient = scheduled_data.to_recipients[0] || "";
  const recipient_name =
    saved_contact_name(primary_recipient) ||
    get_email_username(primary_recipient) ||
    t("common.recipient");

  return (
    <div className="flex flex-col h-full bg-surf-primary">
      <div
        className="flex-1 overflow-y-auto viewer_scroll"
        data-key-scroll="message"
      >
        <div className="p-3 @md:p-4 @2xl:p-6">
          <div className="flex items-start justify-between gap-2 @lg:gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 mb-1 flex-wrap">
                <EmailTag
                  label={t("mail.scheduled")}
                  size="default"
                  variant="scheduled"
                />
                {!is_scheduled_sending_limited(scheduled_data) && (
                  <EmailTag
                    icon="clock"
                    label={format_scheduled_time(current_scheduled_at, t)}
                    size="default"
                    variant="scheduled"
                  />
                )}
              </div>
              <button
                className="text-base @md:text-lg @2xl:text-xl font-semibold cursor-pointer hover:opacity-80 transition-opacity text-start break-words min-w-0 text-txt-primary"
                type="button"
                onClick={() =>
                  copy_to_clipboard(
                    scheduled_data.subject || t("mail.no_subject"),
                    t("mail.subject"),
                  )
                }
              >
                {scheduled_data.subject || t("mail.no_subject")}
              </button>
            </div>
            <button
              aria-label={t("common.close")}
              className="p-1.5 rounded-xl transition-colors hover:bg-surf-hover flex-shrink-0 -mt-1 -me-1 text-txt-muted"
              onClick={on_close}
            >
              <XMarkIcon aria-hidden="true" className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-start gap-2 @lg:gap-3 mb-6">
            <ProfileAvatar
              use_domain_logo
              clickable
              email={primary_recipient}
              name={recipient_name}
              size="lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center min-w-0">
                  <span className="font-medium text-sm flex items-center gap-1 flex-wrap text-txt-primary">
                    <span>{t("mail.to")}:</span>
                    {scheduled_data.to_recipients.map((email, i) => (
                      <span
                        key={email}
                        className="inline-flex items-center gap-1"
                      >
                        <DdgFavicon email={email} size={14} />
                        <span>{recipient_with_address(email)}</span>
                        {i < scheduled_data.to_recipients.length - 1 && (
                          <span>,</span>
                        )}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
              {scheduled_data.cc_recipients.length > 0 && (
                <div className="text-xs mt-0.5 flex items-center gap-1 flex-wrap text-txt-muted">
                  <span>{t("mail.cc")}:</span>
                  {scheduled_data.cc_recipients.map((email, i) => (
                    <span
                      key={email}
                      className="inline-flex items-center gap-1"
                    >
                      <DdgFavicon email={email} size={12} />
                      <span>{recipient_with_address(email)}</span>
                      {i < scheduled_data.cc_recipients.length - 1 && (
                        <span>,</span>
                      )}
                    </span>
                  ))}
                </div>
              )}
              {scheduled_data.bcc_recipients.length > 0 && (
                <div className="text-xs mt-0.5 flex items-center gap-1 flex-wrap text-txt-muted">
                  <span>{t("mail.bcc")}:</span>
                  {scheduled_data.bcc_recipients.map((email, i) => (
                    <span
                      key={email}
                      className="inline-flex items-center gap-1"
                    >
                      <DdgFavicon email={email} size={12} />
                      <span>{recipient_with_address(email)}</span>
                      {i < scheduled_data.bcc_recipients.length - 1 && (
                        <span>,</span>
                      )}
                    </span>
                  ))}
                </div>
              )}
              <p className="text-xs mt-1 text-txt-muted">
                {t("mail.scheduled_for")}{" "}
                {format_full_date(current_scheduled_at)}
              </p>
            </div>
          </div>

          <ScheduledFailureBanner
            className="mx-4 mb-3"
            scheduled={scheduled_data}
          />
          <SandboxedEmailRenderer
            is_plain_text={!has_rich_html(scheduled_data.body)}
            sanitized_html={scheduled_body_html(
              scheduled_data.body,
              preferences,
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 @md:px-4 py-3 border-t border-edge-primary">
        {is_unreadable ? (
          <button
            className="flex-1 h-10 flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-surf-hover disabled:opacity-50 disabled:cursor-not-allowed bg-surf-secondary text-red-500 shadow-[0_1px_2px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_var(--border-primary)]"
            disabled={is_cancelling}
            type="button"
            onClick={() => set_show_cancel_confirm(true)}
          >
            <TrashIcon aria-hidden="true" className="w-4 h-4" />
            {t("common.cancel_scheduled")}
          </button>
        ) : (
          <>
            <Button
              className="flex-1"
              disabled={is_sending_now}
              is_loading={is_sending_now}
              variant="depth"
              onClick={handle_send_now}
            >
              <PaperAirplaneIcon className="w-4 h-4" />
              {t("common.send_now")}
            </Button>
            <SchedulePicker
              force_picker
              on_schedule={handle_reschedule}
              scheduled_time={new Date(current_scheduled_at)}
              tooltip_key="common.reschedule"
              trigger={
                <button
                  className="flex-1 h-10 flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-surf-hover disabled:opacity-50 disabled:cursor-not-allowed bg-surf-secondary text-txt-primary shadow-[0_1px_2px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_var(--border-primary)]"
                  disabled={is_rescheduling}
                  type="button"
                >
                  <ClockIcon className="w-4 h-4" />
                  {t("common.reschedule")}
                </button>
              }
            />
            {on_edit && (
              <button
                className="flex-1 h-10 flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-surf-hover disabled:opacity-50 disabled:cursor-not-allowed bg-surf-secondary text-txt-primary shadow-[0_1px_2px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_var(--border-primary)]"
                disabled={is_loading_content}
                onClick={handle_edit}
              >
                <PencilIcon className="w-4 h-4" />
                {t("common.edit")}
                {is_loading_content && <ButtonSpinner />}
              </button>
            )}
            <button
              aria-label={t("mail.cancel_scheduled_email")}
              className="h-10 w-10 flex items-center justify-center rounded-lg transition-colors hover:bg-surf-hover disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={is_cancelling}
              onClick={() => set_show_cancel_confirm(true)}
            >
              <TrashIcon aria-hidden="true" className="w-4 h-4 text-red-500" />
            </button>
          </>
        )}
      </div>

      <ConfirmationModal
        cancel_text={t("mail.keep_scheduled")}
        confirm_text={t("mail.cancel_email")}
        is_loading={is_cancelling}
        is_open={show_cancel_confirm}
        message={t("mail.cancel_scheduled_confirmation")}
        on_cancel={() => set_show_cancel_confirm(false)}
        on_confirm={handle_cancel}
        title={t("mail.cancel_scheduled_email")}
        variant="danger"
      />
    </div>
  );
}
