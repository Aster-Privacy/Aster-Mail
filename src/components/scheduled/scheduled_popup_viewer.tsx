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
import { SectionSpinner } from "@/components/ui/section_spinner";
import type { TranslationKey } from "@/lib/i18n";

import { useState, useCallback, useEffect } from "react";
import { Tooltip } from "@aster/ui";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDownIcon,
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon,
  ArrowTopRightOnSquareIcon,
  PaperAirplaneIcon,
  PencilIcon,
  TrashIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import { EllipsisHorizontalIcon } from "@heroicons/react/16/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";

import { Button } from "@/components/ui/button";
import { ScheduledFailureBanner } from "@/components/scheduled/scheduled_failure_banner";
import { EmailTag } from "@/components/ui/email_tag";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { use_i18n } from "@/lib/i18n/context";
import {
  send_scheduled_now,
  get_scheduled_email_for_edit,
  reschedule_email,
  type ScheduledEmailWithContent,
} from "@/services/api/scheduled";
import { cancel_scheduled_keeping_draft } from "@/services/scheduled_draft_copy";
import { SchedulePicker } from "@/components/compose/schedule_picker";
import { use_auth } from "@/contexts/auth_context";
import { use_should_reduce_motion } from "@/provider";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { use_popup_drag_resize } from "@/components/email/hooks/popup_viewer_drag";
import { FULLSCREEN_MARGIN } from "@/components/email/hooks/popup_viewer_types";
import { has_rich_html } from "@/lib/html_sanitizer";
import { use_preferences } from "@/contexts/preferences_context";
import { scheduled_body_html } from "@/components/scheduled/scheduled_body_html";
import { use_lockdown_held } from "@/hooks/use_lockdown_held";
import { get_email_username } from "@/lib/utils";
import { saved_contact_name } from "@/lib/sender_trust_store";
import { recipient_with_address } from "@/utils/recipient_summary";
import { use_sender_trust_context } from "@/hooks/use_sender_trust";
import { SandboxedEmailRenderer } from "@/components/email/sandboxed_email_renderer";
import { DdgFavicon } from "@/components/compose/ddg_favicon";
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

interface ScheduledPopupViewerProps {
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

export function ScheduledPopupViewer({
  scheduled_data,
  on_close,
  on_edit,
}: ScheduledPopupViewerProps) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();

  use_lockdown_held();
  const { vault } = use_auth();
  const reduce_motion = use_should_reduce_motion();
  const {
    popup_size,
    position,
    is_dragging,
    is_fullscreen,
    is_exiting_fullscreen,
    dimensions,
    popup_ref,
    handle_drag_start,
    toggle_size,
    handle_fullscreen,
  } = use_popup_drag_resize(preferences.open_popup_maximized === true);
  const [show_details, set_show_details] = useState(false);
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
    } else if (!response.kept) {
      show_toast(response.error || t("common.something_went_wrong"), "error");
    }
  }, [scheduled_data.id, on_close, t]);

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

  const popup_left = is_fullscreen ? FULLSCREEN_MARGIN : position.x;

  const popup_top = is_fullscreen ? FULLSCREEN_MARGIN : position.y;

  const popup_content = (
    <motion.div
      ref={popup_ref}
      animate={{ opacity: 1 }}
      data-toast-clear="card"
      className="fixed z-50 flex flex-col shadow-2xl bg-modal-bg"
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      style={{
        left: popup_left,
        top: popup_top,
        width: dimensions.width,
        height: dimensions.height,
        cursor: is_fullscreen
          ? "default"
          : is_dragging
            ? "grabbing"
            : "default",
        borderRadius: is_fullscreen ? "16px" : "12px",
        willChange: "opacity",
      }}
      transition={{ duration: reduce_motion ? 0 : 0.15, ease: "easeOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="flex items-center gap-1 px-3 py-2 flex-shrink-0 select-none"
        role="presentation"
        style={{
          cursor: is_fullscreen ? "default" : is_dragging ? "grabbing" : "grab",
          borderTopLeftRadius: is_fullscreen ? "16px" : "12px",
          borderTopRightRadius: is_fullscreen ? "16px" : "12px",
        }}
        onMouseDown={handle_drag_start}
      >
        <Tooltip tip={t("common.close")}>
          <Button
            data-no-drag
            aria-label={t("common.close")}
            className="aster_popup_close"
            size="icon"
            variant="ghost"
            onClick={on_close}
          >
            <XMarkIcon aria-hidden="true" className="size-5 shrink-0" />
          </Button>
        </Tooltip>

        {!is_fullscreen && (
          <Tooltip
            tip={
              popup_size === "default"
                ? t("common.expand")
                : t("common.minimize")
            }
          >
            <Button
              data-no-drag
              aria-label={
                popup_size === "default"
                  ? t("common.expand")
                  : t("common.minimize")
              }
              className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
              size="icon"
              variant="ghost"
              onClick={toggle_size}
            >
              {popup_size === "default" ? (
                <ArrowsPointingOutIcon
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />
              ) : (
                <ArrowsPointingInIcon
                  aria-hidden="true"
                  className="size-5 shrink-0"
                />
              )}
            </Button>
          </Tooltip>
        )}

        <Tooltip
          tip={
            is_fullscreen ? t("common.exit_fullscreen") : t("common.fullscreen")
          }
        >
          <Button
            data-no-drag
            aria-label={
              is_fullscreen
                ? t("common.exit_fullscreen")
                : t("common.fullscreen")
            }
            className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
            size="icon"
            variant="ghost"
            onClick={handle_fullscreen}
          >
            {is_fullscreen ? (
              <ArrowsPointingInIcon
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            ) : (
              <ArrowTopRightOnSquareIcon
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            )}
          </Button>
        </Tooltip>

        <div className="w-px h-4 mx-1 bg-edge-secondary" />

        <EmailTag label={t("common.scheduled_label")} variant="scheduled" />

        <div className="flex-1" />

        {!is_unreadable && (
          <>
            <SchedulePicker
              force_picker
              on_schedule={handle_reschedule}
              scheduled_time={new Date(current_scheduled_at)}
              tooltip_key="common.reschedule"
              trigger={
                <Button
                  data-no-drag
                  aria-label={t("common.reschedule")}
                  className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
                  disabled={is_rescheduling}
                  size="icon"
                  variant="ghost"
                >
                  <ClockIcon aria-hidden="true" className="size-5 shrink-0" />
                </Button>
              }
            />

            {on_edit && (
              <Tooltip tip={t("common.edit")}>
                <Button
                  data-no-drag
                  aria-label={t("common.edit")}
                  className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
                  disabled={is_loading_content}
                  size="icon"
                  variant="ghost"
                  onClick={handle_edit}
                >
                  <PencilIcon aria-hidden="true" className="size-5 shrink-0" />
                </Button>
              </Tooltip>
            )}
          </>
        )}

        <Tooltip tip={t("mail.cancel_scheduled_email")}>
          <Button
            data-no-drag
            aria-label={t("mail.cancel_scheduled_email")}
            className="trash_btn h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
            disabled={is_cancelling}
            size="icon"
            variant="ghost"
            onClick={() => set_show_cancel_confirm(true)}
          >
            <TrashIcon aria-hidden="true" className="size-5 shrink-0" />
          </Button>
        </Tooltip>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              data-no-drag
              aria-label={t("common.more")}
              title={t("common.more")}
              className="h-9 w-9 rounded-full hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] text-[var(--icon-secondary)] hover:text-txt-primary"
              size="icon"
              variant="ghost"
            >
              <EllipsisHorizontalIcon
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-48">
            {!is_unreadable && (
              <>
                <DropdownMenuItem
                  disabled={is_sending_now}
                  onClick={handle_send_now}
                >
                  <PaperAirplaneIcon className="w-4 h-4 me-2" />
                  {is_sending_now ? t("common.sending") : t("common.send_now")}
                </DropdownMenuItem>
                {on_edit && (
                  <DropdownMenuItem
                    disabled={is_loading_content}
                    onClick={handle_edit}
                  >
                    <PencilIcon className="w-4 h-4 me-2" />
                    {is_loading_content ? (
                      <SectionSpinner className="w-auto py-0" />
                    ) : (
                      t("common.edit_reschedule")
                    )}
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem
              className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
              onClick={() => set_show_cancel_confirm(true)}
            >
              <TrashIcon className="w-4 h-4 me-2" />
              {t("common.cancel_scheduled")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h1
            className="text-lg font-semibold leading-snug mb-4 break-words text-txt-primary"
            dir="auto"
          >
            {scheduled_data.subject || t("mail.no_subject")}
          </h1>

          <div className="flex items-start gap-3">
            <ProfileAvatar
              use_domain_logo
              clickable
              email={primary_recipient}
              name={recipient_name}
              size="md"
            />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm flex items-center gap-1 flex-wrap text-txt-primary">
                  <span>{t("common.to_label")}</span>
                  {scheduled_data.to_recipients.map((email, i) => (
                    <span
                      key={email}
                      className="inline-flex items-center gap-1"
                    >
                      <DdgFavicon email={email} size={14} />
                      <span title={email}>
                        {saved_contact_name(email) || email}
                      </span>
                      {i < scheduled_data.to_recipients.length - 1 && (
                        <span>,</span>
                      )}
                    </span>
                  ))}
                </span>
              </div>

              <button
                aria-expanded={show_details}
                className="inline-flex items-center gap-1 text-xs text-txt-secondary hover:text-txt-primary transition-colors text-start"
                type="button"
                onClick={() => set_show_details(!show_details)}
              >
                {show_details
                  ? t("common.hide_details")
                  : t("common.show_details")}
                <ChevronDownIcon
                  aria-hidden="true"
                  className={`h-4 w-4 ${show_details ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {show_details && (
                  <motion.div
                    animate={{ height: "auto", opacity: 1 }}
                    className="overflow-hidden"
                    exit={{ height: 0, opacity: 0 }}
                    initial={reduce_motion ? false : { height: 0, opacity: 0 }}
                    transition={{ duration: reduce_motion ? 0 : 0.15 }}
                  >
                    <div className="mt-2 p-2 rounded-md text-xs space-y-1 bg-surf-secondary">
                      <div className="flex items-start">
                        <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 pt-0.5 text-txt-muted">
                          {t("common.to_label")}
                        </span>
                        <span className="flex-1 flex flex-wrap items-center gap-1 text-txt-secondary">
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
                      {scheduled_data.cc_recipients.length > 0 && (
                        <div className="flex items-start">
                          <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 pt-0.5 text-txt-muted">
                            {t("common.cc_label")}
                          </span>
                          <span className="flex-1 flex flex-wrap items-center gap-1 text-txt-secondary">
                            {scheduled_data.cc_recipients.map((email, i) => (
                              <span
                                key={email}
                                className="inline-flex items-center gap-1"
                              >
                                <DdgFavicon email={email} size={14} />
                                <span>{recipient_with_address(email)}</span>
                                {i <
                                  scheduled_data.cc_recipients.length - 1 && (
                                  <span>,</span>
                                )}
                              </span>
                            ))}
                          </span>
                        </div>
                      )}
                      {scheduled_data.bcc_recipients.length > 0 && (
                        <div className="flex items-start">
                          <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 pt-0.5 text-txt-muted">
                            {t("common.bcc_label")}
                          </span>
                          <span className="flex-1 flex flex-wrap items-center gap-1 text-txt-secondary">
                            {scheduled_data.bcc_recipients.map((email, i) => (
                              <span
                                key={email}
                                className="inline-flex items-center gap-1"
                              >
                                <DdgFavicon email={email} size={14} />
                                <span>{recipient_with_address(email)}</span>
                                {i <
                                  scheduled_data.bcc_recipients.length - 1 && (
                                  <span>,</span>
                                )}
                              </span>
                            ))}
                          </span>
                        </div>
                      )}
                      <div className="flex">
                        <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 text-txt-muted">
                          {t("common.subject_label")}
                        </span>
                        <span className="text-txt-secondary" dir="auto">
                          {scheduled_data.subject || t("mail.no_subject")}
                        </span>
                      </div>
                      <div className="flex">
                        <span className="min-w-14 flex-shrink-0 whitespace-nowrap pe-2 text-txt-muted">
                          {t("common.send_at_label")}
                        </span>
                        <span className="text-txt-secondary">
                          {format_full_date(current_scheduled_at)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              {!is_scheduled_sending_limited(scheduled_data) && (
                <EmailTag
                  icon="clock"
                  label={format_scheduled_time(current_scheduled_at, t)}
                  variant="scheduled"
                />
              )}
            </div>
          </div>
        </div>

        <div className="px-4 pb-4">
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

      <div
        className="flex-shrink-0 bg-modal-bg"
        style={{
          borderBottomLeftRadius: is_fullscreen ? "16px" : "12px",
          borderBottomRightRadius: is_fullscreen ? "16px" : "12px",
        }}
      >
        <div className="flex flex-wrap items-center gap-2 p-3">
          {is_unreadable ? (
            <Button
              className="flex-1 text-red-600 dark:text-red-400"
              disabled={is_cancelling}
              type="button"
              variant="outline"
              onClick={() => set_show_cancel_confirm(true)}
            >
              <TrashIcon aria-hidden="true" className="w-4 h-4" />
              {t("common.cancel_scheduled")}
            </Button>
          ) : (
            <>
              <Button
                className="flex-auto whitespace-nowrap"
                disabled={is_sending_now}
                is_loading={is_sending_now}
                variant="depth"
                onClick={handle_send_now}
              >
                <PaperAirplaneIcon className="hidden h-4 w-4 sm:block" />
                {t("common.send_now")}
              </Button>
              <SchedulePicker
                force_picker
                on_schedule={handle_reschedule}
                scheduled_time={new Date(current_scheduled_at)}
                tooltip_key="common.reschedule"
                trigger={
                  <Button
                    className="flex-auto whitespace-nowrap"
                    disabled={is_rescheduling}
                    type="button"
                    variant="outline"
                  >
                    <ClockIcon className="hidden h-4 w-4 sm:block" />
                    {t("common.reschedule")}
                  </Button>
                }
              />
              {on_edit && (
                <Button
                  className="flex-auto whitespace-nowrap"
                  disabled={is_loading_content}
                  type="button"
                  variant="outline"
                  onClick={handle_edit}
                >
                  <PencilIcon className="hidden h-4 w-4 sm:block" />
                  {t("common.edit")}
                  {is_loading_content && <ButtonSpinner />}
                </Button>
              )}
            </>
          )}
        </div>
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
    </motion.div>
  );

  if (is_fullscreen) {
    return (
      <motion.div
        animate={{ opacity: is_exiting_fullscreen ? 0 : 1 }}
        className="fixed inset-0 z-[60] flex items-center justify-center"
        initial={reduce_motion ? false : { opacity: 0 }}
        transition={{ duration: reduce_motion ? 0 : 0.2 }}
      >
        <div
          className="absolute inset-0 aster_scrim"
          role="button"
          tabIndex={0}
          onClick={on_close}
          onKeyDown={(e) => {
            if (e["key"] === "Enter" || e["key"] === " ") {
              e.preventDefault();
              on_close();
            }
          }}
        />
        {popup_content}
      </motion.div>
    );
  }

  return popup_content;
}
