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
import type { SenderOption } from "@/hooks/use_sender_aliases";
import type { MobileComposePageProps } from "./mobile_compose_helpers";

import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import {
  PaperAirplaneIcon,
  LockClosedIcon,
  PaperClipIcon,
  PhotoIcon,
  TrashIcon,
  ClockIcon,
  FireIcon,
  KeyIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

import {
  MobileSenderIcon,
  format_expiry_relative,
} from "./mobile_compose_helpers";
import { MobileRecipientRow } from "./mobile_compose_recipients";
import {
  MobileSenderSheet,
  MobileScheduleSheet,
  MobileExpirationSheet,
  MobileGhostSheet,
} from "./mobile_compose_bottom_sheets";
import { use_mobile_compose_images } from "./use_mobile_compose_images";

import { is_valid_email } from "@/components/compose/compose_shared";
import { ComposeTotalSizeRow } from "@/components/compose/compose_attachments";
import { ComposeQuoteCheck } from "@/components/compose/compose_quote_check";
import { ImageResizeOverlay } from "@/components/compose/image_resize_overlay";
import { split_recipient_list } from "@/utils/recipient_list";
import { format_datetime_hint } from "@/utils/date_format";
import { use_compose } from "@/components/compose/use_compose";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { handle_composer_key } from "@/lib/composer_keys";
import { use_compose_spellcheck } from "@/hooks/use_compose_spellcheck";
import { show_toast } from "@/components/toast/simple_toast";
import { use_preferences } from "@/contexts/preferences_context";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ReplyFromMismatchModal } from "@/components/modals/reply_from_mismatch_modal";
import { MobileHeader } from "@/components/mobile/mobile_header";
import { SendingLimitedTip } from "@/components/common/sending_limited_tip";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import { authenticate_biometric } from "@/native/biometric_auth";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { use_compose_readable_color } from "@/hooks/use_compose_readable_color";
import { use_compose_image_hydration } from "@/hooks/use_compose_image_hydration";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import {
  EXPIRATION_FEATURE,
  PASSWORD_FEATURE,
  prompt_expiry_upgrade,
} from "@/components/compose/expiry_plan_gate";
import {
  haptic_impact,
  haptic_send_success,
  haptic_error,
} from "@/native/haptic_feedback";
import { find_angle_content } from "@/lib/email_shape";
import { DraftOriginNotice } from "@/components/compose/draft_origin_notice";

function extract_recipient_address(text: string): string {
  const angle_match = find_angle_content(text);

  return (angle_match ?? text).trim();
}

function MobileComposePage({
  on_close,
  initial_to,
  edit_draft,
  selected_alias,
}: MobileComposePageProps) {
  const { t } = use_i18n();
  const spellcheck = use_compose_spellcheck();
  const reduce_motion = use_should_reduce_motion();
  const { preferences, update_preference, save_now } = use_preferences();
  const { limits: plan_limits, is_feature_locked } = use_plan_limits();
  const expiration_locked = is_feature_locked(EXPIRATION_FEATURE);
  const password_locked = is_feature_locked(PASSWORD_FEATURE);
  const [show_cc_bcc, set_show_cc_bcc] = useState(false);
  const [show_sender_sheet, set_show_sender_sheet] = useState(false);
  const [show_schedule_sheet, set_show_schedule_sheet] = useState(false);
  const [show_expiration_sheet, set_show_expiration_sheet] = useState(false);
  const [show_ghost_sheet, set_show_ghost_sheet] = useState(false);
  const [to_expanded, set_to_expanded] = useState(false);
  const [cc_expanded, set_cc_expanded] = useState(false);
  const [bcc_expanded, set_bcc_expanded] = useState(false);

  const compose = use_compose({
    on_close,
    initial_to,
    edit_draft,
    selected_alias,
    session_storage_key: "astermail_mobile_compose",
    enable_offline_queue: true,
    enable_ctrl_enter_send: false,
  });
  const show_reading_files = use_delayed_flag(compose.is_loading_attachments);

  use_compose_readable_color(compose.message_textarea_ref);
  use_compose_image_hydration(compose.message_textarea_ref);
  const editor_container_ref = useRef<HTMLDivElement>(null);

  const cc_bcc_visible =
    show_cc_bcc ||
    compose.recipients.cc.length > 0 ||
    compose.recipients.bcc.length > 0 ||
    compose.inputs.cc.trim() !== "" ||
    compose.inputs.bcc.trim() !== "";

  useEffect(() => {
    const handle_back = (e: Event) => {
      if (show_sender_sheet) {
        e.preventDefault();
        set_show_sender_sheet(false);
      } else if (show_schedule_sheet) {
        e.preventDefault();
        set_show_schedule_sheet(false);
      } else if (show_expiration_sheet) {
        e.preventDefault();
        set_show_expiration_sheet(false);
      } else if (show_ghost_sheet) {
        e.preventDefault();
        set_show_ghost_sheet(false);
      } else {
        e.preventDefault();
        compose.handle_close();
      }
    };

    window.addEventListener("capacitor:backbutton", handle_back);

    return () =>
      window.removeEventListener("capacitor:backbutton", handle_back);
  }, [
    show_sender_sheet,
    show_schedule_sheet,
    show_expiration_sheet,
    show_ghost_sheet,
    compose.handle_close,
  ]);
  const is_sending = compose.is_sending;
  const has_recipients = compose.has_sendable_recipients;

  const contact_avatar_map = useMemo(() => {
    const map = new Map<string, string>();

    for (const c of compose.contacts) {
      if (!c.avatar_url) continue;
      for (const email of c.emails) {
        map.set(email.toLowerCase(), c.avatar_url);
      }
    }

    return map;
  }, [compose.contacts]);

  const handle_send = useCallback(async () => {
    if (!has_recipients) {
      haptic_error();
      show_toast(t("errors.no_recipients"), "error");

      return;
    }
    haptic_impact("medium");
    compose.editor.flush_input();
    if (preferences.biometric_send_enabled) {
      const authenticated = await authenticate_biometric(
        t("common.authenticate_to_send"),
      );

      if (!authenticated) {
        haptic_error();
        show_toast(t("common.send_authentication_failed"), "error");

        return;
      }
    }
    try {
      if (compose.scheduled_time) {
        await compose.handle_scheduled_send();
      } else {
        await compose.handle_send();
      }
      haptic_send_success();
    } catch {
      haptic_error();
    }
  }, [compose, has_recipients, preferences.biometric_send_enabled, t]);

  const handle_trash_press = useCallback(() => {
    haptic_impact("light");
    if (preferences.skip_draft_delete_confirmation) {
      void compose.handle_delete_draft();
    } else {
      compose.handle_show_delete_confirm();
    }
  }, [preferences.skip_draft_delete_confirmation, compose]);

  const handle_dont_ask_delete = useCallback(async () => {
    update_preference("skip_draft_delete_confirmation", true, true);
    await save_now();
  }, [update_preference, save_now]);

  const commit_recipients = useCallback(
    (field: "to" | "cc" | "bcc", raw: string): string => {
      const leftover: string[] = [];

      split_recipient_list(raw).forEach((part) => {
        const email = extract_recipient_address(part);

        if (is_valid_email(email)) {
          compose.add_recipient(field, email);
        } else {
          leftover.push(part);
        }
      });

      return leftover.join(", ");
    },
    [compose],
  );

  const make_recipient_handler = useCallback(
    (field: "to" | "cc" | "bcc") => ({
      on_select: (email: string) => {
        compose.add_recipient(field, email);
        compose.update_input(field, "");
      },
      on_blur: () => {
        compose.update_input(
          field,
          commit_recipients(field, compose.inputs[field]),
        );
      },
    }),
    [compose, commit_recipients],
  );

  const to_handlers = useMemo(
    () => make_recipient_handler("to"),
    [make_recipient_handler],
  );
  const cc_handlers = useMemo(
    () => make_recipient_handler("cc"),
    [make_recipient_handler],
  );
  const bcc_handlers = useMemo(
    () => make_recipient_handler("bcc"),
    [make_recipient_handler],
  );

  const handle_select_sender = useCallback(
    (sender: SenderOption) => {
      compose.set_selected_sender(sender);
      set_show_sender_sheet(false);
    },
    [compose],
  );

  const handle_schedule = useCallback(
    (date: Date) => {
      compose.set_scheduled_time(date);
      set_show_schedule_sheet(false);
    },
    [compose],
  );

  const handle_clear_schedule = useCallback(() => {
    compose.set_scheduled_time(null);
  }, [compose]);

  const handle_set_expiration = useCallback(
    (date: Date) => {
      set_show_expiration_sheet(false);
      if (expiration_locked) {
        prompt_expiry_upgrade(
          EXPIRATION_FEATURE,
          t("settings.feature_requires_upgrade"),
        );

        return;
      }
      compose.set_expires_at(date);
    },
    [compose, expiration_locked, t],
  );

  const handle_clear_expiration = useCallback(() => {
    compose.set_expires_at(null);
    compose.set_expiry_password(null);
  }, [compose]);

  const handle_save_password = useCallback(
    (password: string | null) => {
      if (password && password_locked) {
        set_show_expiration_sheet(false);
        prompt_expiry_upgrade(
          PASSWORD_FEATURE,
          t("settings.feature_requires_upgrade"),
        );

        return;
      }
      compose.set_expiry_password(password);
    },
    [compose, password_locked, t],
  );

  const handle_open_expiration = useCallback(() => {
    if (expiration_locked) {
      if (plan_limits) {
        prompt_expiry_upgrade(
          EXPIRATION_FEATURE,
          t("settings.feature_requires_upgrade"),
        );
      }

      return;
    }
    set_show_expiration_sheet(true);
  }, [expiration_locked, plan_limits, t]);

  const { image_input_ref, handle_image_select, handle_paste_with_images } =
    use_mobile_compose_images(compose);

  const current_sender = compose.selected_sender ?? compose.sender_options[0];

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-primary)]"
      exit={{ opacity: 0 }}
      initial={reduce_motion ? false : { opacity: 0 }}
      transition={
        reduce_motion ? { duration: 0 } : { duration: 0.15, ease: "easeOut" }
      }
      data-compose-root=""
      onKeyDown={(e) => handle_composer_key(e, compose.handle_close)}
    >
      <MobileHeader
        on_back={compose.handle_close}
        right_actions={
          <SendingLimitedTip>
            <Button
              className="h-8 gap-1.5 px-4"
              disabled={
                is_sending ||
                compose.is_scheduling ||
                compose.is_loading_attachments
              }
              size="md"
              variant="depth"
              data-compose-tab="send"
              onClick={handle_send}
            >
              {compose.scheduled_time ? (
                <>
                  <ClockIcon className="h-4 w-4" />
                  {t("mail.schedule")}
                </>
              ) : (
                <>
                  <PaperAirplaneIcon className="h-4 w-4" />
                  {t("mail.send")}
                </>
              )}
              {(is_sending || compose.is_scheduling) && (
                <ButtonSpinner size="xs" />
              )}
            </Button>
          </SendingLimitedTip>
        }
        title={
          edit_draft?.draft_type === "reply"
            ? t("mail.reply")
            : edit_draft?.draft_type === "forward"
              ? t("mail.forward")
              : t("mail.new_message")
        }
      />

      <div className="flex-1 overflow-y-auto relative z-0">
        <div className="contents" data-compose-from="">
          <button
            aria-haspopup="dialog"
            className="flex w-full items-center gap-2 border-b border-[var(--border-primary)] px-4 py-2.5 text-start"
            type="button"
            onClick={() => set_show_sender_sheet(true)}
          >
            <span className="text-[13px] text-[var(--text-muted)]">
              {t("mail.from")}:
            </span>
            {current_sender && (
              <>
                <MobileSenderIcon option={current_sender} size="xs" />
                <span className="flex-1 truncate text-[14px] text-[var(--text-primary)]">
                  {current_sender.email}
                </span>
              </>
            )}
            {compose.sender_options.length > 1 && (
              <ChevronDownIcon className="h-4 w-4 text-[var(--text-muted)]" />
            )}
          </button>
        </div>

        <div className="border-b border-[var(--border-primary)] px-4 py-2">
          <div className="flex items-center gap-2">
            <MobileRecipientRow
              contact_avatar_map={contact_avatar_map}
              contacts={compose.contacts}
              input_value={compose.inputs.to}
              is_expanded={to_expanded}
              label={t("mail.to")}
              on_blur={() => {
                to_handlers.on_blur();
                set_to_expanded(false);
              }}
              on_expand={() => set_to_expanded(true)}
              on_input_change={(val) => compose.update_input("to", val)}
              on_remove={(email) => compose.remove_recipient("to", email)}
              on_select={to_handlers.on_select}
              placeholder={t("common.add_recipient")}
              recent_recipients={compose.recent_recipients}
              recipients={compose.recipients.to}
              tab_stop="to"
            />
            <button
              className="shrink-0 text-[13px] text-[var(--text-muted)]"
              data-compose-action="show_cc show_bcc"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                set_show_cc_bcc(!show_cc_bcc);
              }}
            >
              {t("common.cc_bcc_label")}
            </button>
          </div>
        </div>

        {cc_bcc_visible && (
          <div className="border-b border-[var(--border-primary)] px-4 py-2">
            <MobileRecipientRow
              contact_avatar_map={contact_avatar_map}
              contacts={compose.contacts}
              input_value={compose.inputs.cc}
              is_expanded={cc_expanded}
              label={t("common.cc_label")}
              on_blur={() => {
                cc_handlers.on_blur();
                set_cc_expanded(false);
              }}
              on_expand={() => set_cc_expanded(true)}
              on_input_change={(val) => compose.update_input("cc", val)}
              on_remove={(email) => compose.remove_recipient("cc", email)}
              on_select={cc_handlers.on_select}
              recent_recipients={compose.recent_recipients}
              recipients={compose.recipients.cc}
              tab_stop="cc"
            />
          </div>
        )}

        {cc_bcc_visible && (
          <div className="border-b border-[var(--border-primary)] px-4 py-2">
            <MobileRecipientRow
              contact_avatar_map={contact_avatar_map}
              contacts={compose.contacts}
              input_value={compose.inputs.bcc}
              is_expanded={bcc_expanded}
              label={t("common.bcc_label")}
              on_blur={() => {
                bcc_handlers.on_blur();
                set_bcc_expanded(false);
              }}
              on_expand={() => set_bcc_expanded(true)}
              on_input_change={(val) => compose.update_input("bcc", val)}
              on_remove={(email) => compose.remove_recipient("bcc", email)}
              on_select={bcc_handlers.on_select}
              recent_recipients={compose.recent_recipients}
              recipients={compose.recipients.bcc}
              tab_stop="bcc"
            />
          </div>
        )}

        <RecipientIdentityNotice
          class_name="border-b border-[var(--border-primary)] px-4 py-2"
          is_sending={is_sending || compose.is_scheduling}
          lane_viewer={compose.lane_viewer}
          recipients={[
            ...compose.recipients.to,
            ...compose.recipients.cc,
            ...compose.recipients.bcc,
          ]}
        />

        <div className="border-b border-[var(--border-primary)] px-4 py-2">
          <Input
            aria-label={t("mail.subject")}
            className="w-full bg-transparent"
            data-compose-tab="subject"
            maxLength={998}
            placeholder={t("mail.subject")}
            spellCheck={spellcheck}
            type="text"
            value={compose.subject}
            onChange={(e) => compose.set_subject(e.target.value)}
          />
        </div>

        {compose.is_draft_unconfirmed && <DraftOriginNotice />}

        {(compose.scheduled_time ||
          compose.expires_at ||
          compose.expiry_password ||
          compose.pgp_override === true) && (
          <div className="flex flex-wrap gap-2 border-b border-[var(--border-primary)] px-4 py-2">
            {compose.scheduled_time && (
              <span className="flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[12px] font-medium text-brand">
                <ClockIcon className="h-3.5 w-3.5" />
                {format_datetime_hint(compose.scheduled_time)}
                <button
                  aria-label={t("common.clear")}
                  className="-my-1 -me-1.5 flex h-7 w-7 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)]"
                  type="button"
                  onClick={handle_clear_schedule}
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            )}
            {(compose.expires_at || compose.expiry_password) && (
              <span className="flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-1 text-[12px] font-medium text-red-600 dark:text-red-400">
                {compose.expires_at ? (
                  <FireIcon className="h-3.5 w-3.5" />
                ) : (
                  <LockClosedIcon className="h-3.5 w-3.5" />
                )}
                {compose.expires_at
                  ? format_expiry_relative(compose.expires_at, t)
                  : t("common.password_protected")}
                {compose.expires_at && compose.expiry_password && (
                  <LockClosedIcon className="h-3 w-3" />
                )}
                <button
                  aria-label={t("common.clear")}
                  className="-my-1 -me-1.5 flex h-7 w-7 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)]"
                  type="button"
                  onClick={handle_clear_expiration}
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            )}
            {compose.pgp_override === true && (
              <span className="flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[12px] font-medium text-brand">
                <LockClosedIcon className="h-3.5 w-3.5" />
                {t("settings.encryption")}
                <button
                  aria-label={t("common.clear")}
                  className="-my-1 -me-1.5 flex h-7 w-7 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)]"
                  type="button"
                  onClick={compose.toggle_pgp}
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            )}
          </div>
        )}

        <div
          ref={editor_container_ref}
          className="relative flex-1 px-4 py-3 isolate [contain:paint]"
        >
          <div
            ref={compose.message_textarea_ref}
            contentEditable
            suppressContentEditableWarning
            aria-label={t("mail.write_message_placeholder")}
            aria-multiline="true"
            className="min-h-[200px] w-full text-[15px] text-[var(--text-primary)] outline-none"
            data-compose-editor=""
            role="textbox"
            spellCheck={spellcheck}
            onInput={compose.handle_editor_input}
            onPaste={handle_paste_with_images}
          />
          <ImageResizeOverlay
            container_ref={editor_container_ref}
            editor={compose.editor}
          />
        </div>

        <ComposeQuoteCheck compose={compose} />

        {(compose.attachments.length > 0 ||
          show_reading_files ||
          compose.is_loading_forward_attachments) && (
          <div
            ref={compose.attachments_scroll_ref}
            className="flex gap-2 overflow-x-auto border-t border-[var(--border-primary)] px-4 py-2"
          >
            {(compose.is_loading_forward_attachments || show_reading_files) && (
              <span className="flex shrink-0 items-center gap-2 self-center py-1.5 text-[13px] text-[var(--text-muted)]">
                <Spinner size="xs" />
                {compose.is_loading_forward_attachments
                  ? t("mail.attaching_original_files")
                  : t("common.loading")}
              </span>
            )}
            {compose.attachments.map((att) => (
              <div
                key={att.id}
                className="flex shrink-0 items-center gap-2 rounded-lg bg-[var(--bg-tertiary)] px-3 py-1.5"
              >
                <PaperClipIcon className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="max-w-[120px] truncate text-[13px] text-[var(--text-primary)]">
                  {att.name}
                </span>
                <button
                  aria-label={t("mail.remove_attachment")}
                  className="-me-2 flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] active:bg-[var(--bg-secondary)]"
                  type="button"
                  onClick={() => compose.remove_attachment(att.id)}
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
        <ComposeTotalSizeRow
          attachments={compose.attachments}
          className="px-2 pb-2"
          message_html={compose.message}
        />
      </div>

      {compose.draft_status === "error" && (
        <p
          className="px-4 py-2 text-[12px] text-red-700 dark:text-red-400"
          role="status"
        >
          {t("common.save_failed")}
        </p>
      )}

      <div className="flex items-center gap-1 border-t border-[var(--border-primary)] px-3 py-2 safe-area-pb">
        <input
          ref={compose.file_input_ref}
          multiple
          className="hidden"
          type="file"
          onChange={compose.handle_file_select}
        />
        <input
          ref={image_input_ref}
          multiple
          accept="image/*"
          className="hidden"
          type="file"
          onChange={handle_image_select}
        />
        <button
          aria-label={t("mail.attach_file")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)]"
          type="button"
          onClick={() => {
            compose.trigger_file_select();
          }}
        >
          <PaperClipIcon className="h-5 w-5" />
        </button>
        <button
          aria-label={t("mail.insert_image")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)]"
          type="button"
          onClick={() => {
            image_input_ref.current?.click();
          }}
        >
          <PhotoIcon className="h-5 w-5" />
        </button>
        <button
          aria-label={
            compose.public_key_available
              ? t("common.attach_public_key")
              : t("common.no_public_key_for_address")
          }
          aria-pressed={compose.attach_public_key}
          className={`flex h-9 w-9 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)] disabled:opacity-40 ${
            compose.attach_public_key
              ? "text-brand"
              : "text-[var(--text-secondary)]"
          }`}
          disabled={!compose.public_key_available}
          type="button"
          onClick={compose.toggle_attach_public_key}
        >
          <KeyIcon className="h-5 w-5" />
        </button>
        <button
          aria-label={t("mail.schedule_send")}
          className={`flex h-9 w-9 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)] ${
            compose.scheduled_time
              ? "text-brand"
              : "text-[var(--text-secondary)]"
          }`}
          type="button"
          onClick={() => {
            set_show_schedule_sheet(true);
          }}
        >
          <ClockIcon className="h-5 w-5" />
        </button>
        <button
          aria-label={
            expiration_locked
              ? t("settings.feature_requires_upgrade")
              : t("mail.self_destruct")
          }
          className={`flex h-9 w-9 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)] disabled:opacity-40 ${
            compose.expires_at || compose.expiry_password
              ? "text-red-500"
              : "text-[var(--text-secondary)]"
          }`}
          disabled={!has_recipients || (expiration_locked && !plan_limits)}
          type="button"
          onClick={handle_open_expiration}
        >
          <FireIcon className="h-5 w-5" />
        </button>
        <button
          aria-label={t("common.ghost_mode_title")}
          className={`flex h-9 w-9 items-center justify-center rounded-full active:bg-[var(--bg-tertiary)] ${
            compose.ghost_mode.is_ghost_enabled
              ? "text-brand"
              : "text-[var(--text-secondary)]"
          }`}
          disabled={compose.ghost_mode.is_creating}
          type="button"
          onClick={() => set_show_ghost_sheet(true)}
        >
          {compose.ghost_mode.is_creating ? (
            <svg
              className="h-5 w-5 animate-spin"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
              <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
        <div className="flex-1" />
        {compose.draft_status === "saved" && (
          <span className="text-[12px] text-[var(--text-muted)]">
            {t("mail.saved")}
          </span>
        )}
        <button
          aria-label={t("common.delete")}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-danger,#ef4444)] active:bg-[var(--bg-tertiary)]"
          type="button"
          onClick={handle_trash_press}
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>

      <MobileSenderSheet
        current_sender={current_sender}
        is_open={show_sender_sheet}
        on_close={() => set_show_sender_sheet(false)}
        on_select={handle_select_sender}
        on_set_preferred={compose.set_preferred_sender}
        preferred_id={compose.preferred_sender_id}
        sender_options={compose.sender_options}
        t={t}
      />

      <MobileScheduleSheet
        has_scheduled_time={!!compose.scheduled_time}
        is_open={show_schedule_sheet}
        on_clear={handle_clear_schedule}
        on_close={() => set_show_schedule_sheet(false)}
        on_schedule={handle_schedule}
        t={t}
      />

      <MobileExpirationSheet
        expiry_password={compose.expiry_password}
        has_expires_at={!!compose.expires_at}
        has_external_recipients={compose.has_external_recipients}
        is_open={show_expiration_sheet}
        on_clear={handle_clear_expiration}
        on_close={() => set_show_expiration_sheet(false)}
        on_save_password={handle_save_password}
        on_set_expiration={handle_set_expiration}
        password_locked={password_locked}
        t={t}
      />

      <MobileGhostSheet
        ghost_mode={compose.ghost_mode}
        is_open={show_ghost_sheet}
        on_close={() => set_show_ghost_sheet(false)}
      />

      <ConfirmationModal
        show_dont_ask_again
        cancel_text={t("common.cancel")}
        confirm_text={t("common.delete")}
        is_open={compose.show_delete_confirm}
        message={t("mail.delete_draft_confirmation")}
        on_cancel={compose.handle_hide_delete_confirm}
        on_confirm={() => void compose.handle_delete_draft()}
        on_dont_ask_again={handle_dont_ask_delete}
        title={t("common.delete_draft")}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("mail.discard")}
        is_open={compose.show_discard_confirm}
        message={t("common.unsaved_changes_body")}
        on_cancel={compose.cancel_discard_close}
        on_confirm={compose.confirm_discard_close}
        title={t("common.unsaved_changes_title")}
        variant="danger"
      />

      <ReplyFromMismatchModal {...compose.reply_from_mismatch} />
    </motion.div>
  );
}

export default MobileComposePage;
