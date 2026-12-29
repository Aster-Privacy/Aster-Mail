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
import { is_compose_image_drag } from "@/lib/compose_image_drag";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/solid";
import { MinusIcon } from "@heroicons/react/16/solid";

import {
  compose_shell_mode,
  shows_expanded_backdrop,
} from "@/components/compose/compose_shell_mode";
import { compose_fade } from "@/components/compose/compose_motion";
import { CloseIcon } from "@/components/common/icons";
import { ComposeAttachments } from "@/components/compose/compose_attachments";
import { ComposeQuoteCheck } from "@/components/compose/compose_quote_check";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ReplyFromMismatchModal } from "@/components/modals/reply_from_mismatch_modal";
import { SchedulePicker } from "@/components/compose/schedule_picker";
import { ExpirationPicker } from "@/components/compose/expiration_picker";
import { TemplatePicker } from "@/components/compose/template_picker";
import { SignaturePicker } from "@/components/compose/signature_picker";
import { SenderSelector } from "@/components/compose/sender_selector";
import { use_draggable_modal } from "@/hooks/use_draggable_modal";
import { prevent_drag_text_selection } from "@/lib/drag_selection_lock";
import { MODAL_SIZES } from "@/constants/modal";
import { use_should_reduce_motion } from "@/provider";
import {
  ErrorBoundary,
  ComposeErrorFallback,
} from "@/components/ui/error_boundary";
import { handle_composer_key } from "@/lib/composer_keys";
import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { use_compose } from "@/components/compose/use_compose";
import {
  ComposeFormFields,
  ComposeEditor,
  ComposeErrors,
  ComposeFileInput,
  ComposeToolbar,
  type EditDraftData,
} from "@/components/compose/compose_shared";
import { use_mail_drop_attach } from "@/components/compose/use_forward_as_attachment";
import { DraftOriginNotice } from "@/components/compose/draft_origin_notice";

interface ComposeModalProps {
  is_open: boolean;
  on_close: () => void;
  edit_draft?: EditDraftData | null;
  on_draft_cleared?: () => void;
  initial_to?: string;
  initial_attachments?: File[];
}

export function ComposeModal({
  is_open,
  on_close,
  edit_draft,
  on_draft_cleared,
  initial_to,
  initial_attachments,
}: ComposeModalProps) {
  const { t } = use_i18n();
  const attach_dropped_mail = use_mail_drop_attach();
  const reduce_motion = use_should_reduce_motion();
  const fade = compose_fade(reduce_motion);
  const [is_minimized, set_is_minimized] = useState(false);
  const [is_expanded, set_is_expanded] = useState(false);
  const { handle_drag_start, get_position_style } = use_draggable_modal(
    is_open,
    MODAL_SIZES.large,
  );

  const compose = use_compose({
    on_close,
    edit_draft,
    on_draft_cleared,
    initial_to,
    initial_attachments,
    session_storage_key: "astermail_pending_send",
    init_trigger: is_open,
    load_contacts_trigger: is_open,
    restore_undo_in_place: is_open,
  });

  const is_mobile = useMemo(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 640;
    }

    return false;
  }, []);

  use_escape_layer(
    is_open && !compose.show_discard_confirm,
    compose.handle_close,
    "compose_modal",
  );

  return (
    <AnimatePresence>
      {is_open && (
        <>
          <motion.div
            key="compose-backdrop-mobile"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 aster_scrim sm:hidden"
            exit={fade.exit}
            initial={fade.initial}
            transition={fade.transition}
            onClick={compose.handle_close}
          />
          <AnimatePresence>
            {shows_expanded_backdrop(is_minimized, is_expanded) && (
              <motion.div
                key="compose-backdrop"
                animate={{ opacity: 1 }}
                className="fixed inset-0 z-40 aster_scrim hidden sm:block"
                exit={fade.exit}
                initial={fade.initial}
                transition={fade.transition}
              />
            )}
          </AnimatePresence>
          <motion.div
            key="compose-modal"
            animate={{ opacity: 1, y: 0 }}
            className={`fixed z-50 flex flex-col shadow-[var(--aster-floating-shadow)] bg-[var(--aster-dialog-bg,var(--modal-bg))] ${
              compose_shell_mode(is_minimized, is_expanded) === "minimized"
                ? "sm:w-[320px] sm:h-auto sm:rounded-t-[var(--aster-radius-floating)]"
                : compose_shell_mode(is_minimized, is_expanded) === "expanded"
                  ? "inset-0 sm:inset-4 sm:w-auto sm:h-auto sm:rounded-[var(--aster-radius-floating)]"
                  : "inset-0 sm:inset-auto sm:bottom-auto sm:start-auto sm:end-auto sm:h-[600px] sm:w-[700px] sm:max-w-[90vw] sm:max-h-[85vh] sm:rounded-[var(--aster-radius-floating)]"
            }`}
            exit={{ ...fade.exit, y: is_mobile ? 100 : 0 }}
            initial={
              reduce_motion ? false : { opacity: 0, y: is_mobile ? 100 : 0 }
            }
            style={{
              willChange: "opacity, transform",
              ...(window.innerWidth >= 640 && !is_expanded && !is_minimized
                ? get_position_style()
                : {}),
              ...(is_minimized && window.innerWidth >= 640
                ? { bottom: 0, right: 24, top: "auto", left: "auto" }
                : {}),
            }}
            transition={{
              ...fade.transition,
              ease: [0.32, 0.72, 0, 1],
            }}
            data-compose-root=""
            onKeyDown={handle_composer_key}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (is_compose_image_drag(e.dataTransfer)) return;
              const files = Array.from(e.dataTransfer?.files || []);

              if (files.length > 0) {
                compose.handle_files_drop(files);
              } else {
                attach_dropped_mail(e.dataTransfer, compose.handle_files_drop);
              }
            }}
          >
            <ErrorBoundary fallback={<ComposeErrorFallback />}>
              <div
                className="flex items-center justify-between px-4 py-2 sm:py-3 border-b border-[var(--aster-floating-divider)] sm:cursor-move select-none sm:touch-none"
                draggable={false}
                role="presentation"
                onMouseDown={prevent_drag_text_selection}
                onPointerDown={handle_drag_start}
              >
                <h2
                  className="text-sm font-medium text-txt-primary select-none"
                  draggable={false}
                >
                  {edit_draft ? t("mail.edit_draft") : t("common.new_message")}
                </h2>
                <div
                  className="flex items-center gap-1"
                  role="presentation"
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <button
                    className="hidden sm:flex transition-colors duration-150 p-1.5 w-7 h-7 items-center justify-center rounded hover_bg text-txt-muted"
                    aria-label={t("mail.minimize_compose")}
                    data-compose-action="minimize"
                    type="button"
                    onClick={() => set_is_minimized(!is_minimized)}
                  >
                    <MinusIcon aria-hidden="true" className="w-4 h-4" />
                  </button>
                  <button
                    className="hidden sm:flex transition-colors duration-150 p-1.5 w-7 h-7 items-center justify-center rounded hover_bg text-txt-muted"
                    aria-label={t(
                      is_expanded && !is_minimized
                        ? "mail.exit_fullscreen"
                        : "mail.enter_fullscreen",
                    )}
                    type="button"
                    onClick={() => {
                      set_is_expanded(is_minimized || !is_expanded);
                      set_is_minimized(false);
                    }}
                  >
                    {is_expanded && !is_minimized ? (
                      <ArrowsPointingInIcon
                        aria-hidden="true"
                        className="w-4 h-4"
                      />
                    ) : (
                      <ArrowsPointingOutIcon
                        aria-hidden="true"
                        className="w-4 h-4"
                      />
                    )}
                  </button>
                  <button
                    aria-label={t("mail.close_compose")}
                    data-compose-action="close"
                    className="transition-colors duration-150 p-1.5 w-7 h-7 flex items-center justify-center rounded hover_bg text-txt-muted"
                    onClick={compose.handle_close}
                  >
                    <CloseIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {!is_minimized && (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="relative z-20">
                    <div
                      className="flex items-center gap-2 px-4 py-2 border-b border-[var(--aster-floating-divider)]"
                      data-compose-from=""
                    >
                      <span
                        className="compose_field_label text-sm flex-shrink-0 text-txt-tertiary select-none"
                        draggable={false}
                      >
                        {t("mail.from")}
                      </span>
                      <SenderSelector
                        disabled={compose.aliases_loading}
                        ghost_error={compose.ghost_mode.error}
                        ghost_expiry_days={
                          compose.ghost_mode.new_ghost_expiry_days
                        }
                        ghost_locked={compose.ghost_mode.is_thread_locked}
                        is_creating_ghost={compose.ghost_mode.is_creating}
                        on_create_ghost={compose.ghost_mode.create_new_ghost}
                        on_select={compose.set_selected_sender}
                        on_select_typed={compose.select_typed_sender}
                        on_set_ghost_expiry={
                          compose.ghost_mode.set_new_ghost_expiry_days
                        }
                        on_set_preferred={compose.set_preferred_sender}
                        options={compose.sender_options}
                        preferred_id={compose.preferred_sender_id}
                        selected={compose.selected_sender}
                      />
                    </div>
                  </div>

                  <div className="pb-1 min-h-0 overflow-y-auto">
                    <ComposeFormFields
                      auto_focus_to={!edit_draft}
                      compose={compose}
                    />
                  </div>

                  <ComposeEditor
                    compose={compose}
                    placeholder={t("mail.write_message_placeholder")}
                  />
                </div>
              )}

              <ComposeAttachments show_add_button compose={compose} />

              <ComposeQuoteCheck compose={compose} />

              {compose.is_draft_unconfirmed && <DraftOriginNotice />}
              <ComposeErrors compose={compose} />

              <ComposeFileInput compose={compose} />

              <ComposeToolbar
                show_expiration
                compose={{
                  ...compose,
                  has_recipients: true,
                  schedule_picker_element: (
                    <SchedulePicker
                      disabled={
                        !compose.has_sendable_recipients ||
                        compose.attachments.length > 0
                      }
                      on_schedule={compose.set_scheduled_time}
                      scheduled_time={compose.scheduled_time}
                      tooltip_key={
                        compose.attachments.length > 0
                          ? "common.scheduled_no_attachments"
                          : "mail.schedule_send"
                      }
                    />
                  ),
                  expiration_picker_element: (
                    <ExpirationPicker
                      show_password_option
                      disabled={!compose.has_sendable_recipients}
                      expires_at={compose.expires_at}
                      on_expiration_change={compose.set_expires_at}
                      on_password_change={compose.set_expiry_password}
                      password={compose.expiry_password}
                    />
                  ),
                  template_picker_element: (
                    <TemplatePicker
                      disabled={compose.is_scheduling}
                      on_select={compose.handle_template_select}
                      open_direction="up"
                    />
                  ),
                }}
                extra_toolbar_items={
                  <SignaturePicker
                    disabled={compose.is_scheduling}
                    sender={compose.selected_sender}
                    on_select={(content) => {
                      compose.editor.apply_signature(content || null);
                    }}
                    open_direction="up"
                  />
                }
                reduce_motion={reduce_motion}
              />

              <ConfirmationModal
                cancel_text={t("common.cancel")}
                confirm_text={t("common.delete")}
                is_open={compose.show_delete_confirm}
                message={t("mail.delete_draft_confirmation")}
                on_cancel={compose.handle_hide_delete_confirm}
                on_confirm={compose.handle_delete_draft}
                title={t("common.delete_draft")}
                variant="danger"
              />

              <ConfirmationModal
                cancel_text={t("common.cancel")}
                confirm_text={t("mail.remove_formatting")}
                is_open={compose.show_plain_text_confirm}
                message={t("mail.plain_text_warning")}
                on_cancel={compose.cancel_plain_text_confirm}
                on_confirm={compose.confirm_plain_text_mode}
                title={t("mail.remove_formatting")}
                variant="warning"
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
            </ErrorBoundary>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
