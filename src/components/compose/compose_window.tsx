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
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/solid";
import { MinusIcon } from "@heroicons/react/16/solid";

import {
  compose_shell_mode,
  docked_size_limits,
  DOCKED_MIN_WIDTH,
  shows_expanded_backdrop,
  WINDOW_EDGE_GAP,
  WINDOW_HEIGHT_NORMAL,
  WINDOW_WIDTH,
  WINDOW_WIDTH_MINIMIZED,
} from "@/components/compose/compose_shell_mode";
import { compose_fade } from "@/components/compose/compose_motion";
import { CloseIcon } from "@/components/common/icons";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ReplyFromMismatchModal } from "@/components/modals/reply_from_mismatch_modal";
import { SchedulePicker } from "@/components/compose/schedule_picker";
import { ExpirationPicker } from "@/components/compose/expiration_picker";
import { TemplatePicker } from "@/components/compose/template_picker";
import { SignaturePicker } from "@/components/compose/signature_picker";
import { Spinner } from "@/components/ui/spinner";
import { SenderSelector } from "@/components/compose/sender_selector";
import { use_draggable_modal } from "@/hooks/use_draggable_modal";
import { use_min_width } from "@/hooks/use_min_width";
import {
  get_panel_inset,
  use_quick_panel_inset,
} from "@/hooks/use_panel_inset";
import {
  begin_drag_selection_guard,
  capture_drag_pointer,
  hold_drag_selection_guard_until_release,
  is_drag_handle_target,
  prevent_drag_text_selection,
} from "@/lib/drag_selection_lock";
import { use_shake_feedback } from "@/components/compose/use_shake_feedback";
import { PriorityTag } from "@/components/compose/compose_toolbar/priority_picker";
import { COMPOSE_ICON_BUTTON_CLASS } from "@/components/compose/compose_toolbar/shared";
import { use_should_reduce_motion } from "@/provider";
import {
  ErrorBoundary,
  ComposeErrorFallback,
} from "@/components/ui/error_boundary";
import { handle_composer_key } from "@/lib/composer_keys";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { ComposeQuoteCheck } from "@/components/compose/compose_quote_check";
import { use_compose } from "@/components/compose/use_compose";
import { compose_instance_storage_key } from "@/components/compose/compose_instance_key";
import {
  ComposeFormFields,
  ComposeEditor,
  ComposeAttachments,
  ComposeErrors,
  ComposeFileInput,
  ComposeToolbar,
  type EditDraftData,
} from "@/components/compose/compose_shared";
import { use_mail_drop_attach } from "@/components/compose/use_forward_as_attachment";
import { DraftOriginNotice } from "@/components/compose/draft_origin_notice";

interface ComposeWindowProps {
  instance_id: string;
  is_minimized: boolean;
  on_close: () => void;
  on_toggle_minimize: () => void;
  edit_draft?: EditDraftData | null;
  on_draft_cleared?: () => void;
  initial_to?: string;
  initial_ghost_mode?: boolean;
  initial_from_alias?: string | null;
  initial_attachments?: File[];
  initial_subject?: string;
}

const RESIZE_MIN_WIDTH = 420;
const RESIZE_MIN_HEIGHT = 340;

export function ComposeWindow({
  instance_id,
  is_minimized,
  on_close,
  on_toggle_minimize,
  edit_draft,
  on_draft_cleared,
  initial_to,
  initial_ghost_mode,
  initial_from_alias,
  initial_attachments,
  initial_subject,
}: ComposeWindowProps) {
  const reduce_motion = use_should_reduce_motion();
  const panel_inset = use_quick_panel_inset();
  const is_dockable = use_min_width(DOCKED_MIN_WIDTH);
  const fade = compose_fade(reduce_motion);
  const { t } = use_i18n();
  const attach_dropped_mail = use_mail_drop_attach();
  const { preferences } = use_preferences();
  const [is_expanded, set_is_expanded] = useState(
    () => (preferences.compose_window_mode ?? "default") === "fullscreen",
  );

  const shell_mode = compose_shell_mode(is_minimized, is_expanded);

  const [resize_state, set_resize_state] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [is_resizing, set_is_resizing] = useState(false);

  const effective_width = resize_state?.width ?? WINDOW_WIDTH;
  const effective_height = resize_state?.height ?? WINDOW_HEIGHT_NORMAL;

  const {
    handle_drag_start,
    get_position_style,
    has_been_moved,
    position,
    did_drag,
    reset: reset_drag_position,
  } = use_draggable_modal(shell_mode === "docked", {
    width: is_minimized ? WINDOW_WIDTH_MINIMIZED : effective_width,
    height: effective_height,
  });

  const resize_anchor_right_ref = useRef<number | null>(null);
  const resize_cleanup_ref = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      resize_cleanup_ref.current?.();
      resize_cleanup_ref.current = null;
    };
  }, []);

  const handle_resize_start = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      resize_cleanup_ref.current?.();
      capture_drag_pointer(e);

      const release_guard = begin_drag_selection_guard();

      const start_x = e.clientX;
      const start_y = e.clientY;
      const start_width = effective_width;
      const start_height = effective_height;

      resize_anchor_right_ref.current = has_been_moved
        ? window.innerWidth - (position.x + start_width)
        : null;

      set_is_resizing(true);

      let frame = 0;
      let pending: { width: number; height: number } | null = null;

      const flush = () => {
        frame = 0;
        if (!pending) return;
        set_resize_state(pending);
        pending = null;
      };

      const handle_move = (ev: PointerEvent) => {
        const dx = ev.clientX - start_x;
        const dy = ev.clientY - start_y;
        const max_width =
          window.innerWidth - WINDOW_EDGE_GAP - get_panel_inset();
        const max_height = window.innerHeight - 48;

        const new_width = Math.min(
          max_width,
          Math.max(RESIZE_MIN_WIDTH, start_width - dx),
        );
        const new_height = Math.min(
          max_height,
          Math.max(RESIZE_MIN_HEIGHT, start_height + dy),
        );

        pending = { width: new_width, height: new_height };

        if (frame === 0) frame = window.requestAnimationFrame(flush);
      };

      const detach = () => {
        if (frame !== 0) window.cancelAnimationFrame(frame);
        frame = 0;
        window.removeEventListener("pointermove", handle_move);
        window.removeEventListener("pointerup", handle_up);
        window.removeEventListener("pointercancel", handle_up);
        window.removeEventListener("blur", handle_up);
        release_guard();
        resize_cleanup_ref.current = null;
      };

      function handle_up() {
        flush();
        set_is_resizing(false);
        detach();
      }

      window.addEventListener("pointermove", handle_move);
      window.addEventListener("pointerup", handle_up);
      window.addEventListener("pointercancel", handle_up);
      window.addEventListener("blur", handle_up);
      resize_cleanup_ref.current = detach;
    },
    [effective_width, effective_height, has_been_moved, position],
  );

  const compose = use_compose({
    on_close,
    edit_draft,
    on_draft_cleared,
    initial_to,
    initial_attachments,
    initial_subject,
    selected_alias: initial_from_alias,
    session_storage_key: compose_instance_storage_key(instance_id),
    enable_offline_queue: true,
    enable_ctrl_enter_send: true,
    initial_ghost_mode,
  });

  useEffect(() => {
    if (!initial_ghost_mode) return;
    if (compose.ghost_mode.is_ghost_enabled) return;
    compose.ghost_mode.toggle_ghost_mode();
  }, [initial_ghost_mode]);

  const initial_ghost_ready = useRef(false);
  if (compose.selected_sender?.type === "ghost")
    initial_ghost_ready.current = true;
  const initial_ghost_pending =
    initial_ghost_mode && !initial_ghost_ready.current;
  const start_shake_watch = use_shake_feedback();

  const handle_fullscreen_click = useCallback(() => {
    if (is_minimized) {
      set_is_expanded(true);
      on_toggle_minimize();

      return;
    }
    set_is_expanded((expanded) => !expanded);
  }, [is_minimized, on_toggle_minimize]);

  const shows_exit_fullscreen = is_expanded && !is_minimized;

  const handle_header_click = useCallback(() => {
    if (did_drag()) {
      return;
    }
    on_toggle_minimize();
  }, [did_drag, on_toggle_minimize]);

  const handle_header_pointer_down = useCallback(
    (e: React.PointerEvent) => {
      if (is_minimized) {
        if (e.button !== 0 || !is_drag_handle_target(e.target)) return;
        e.preventDefault();
        hold_drag_selection_guard_until_release();

        return;
      }
      resize_anchor_right_ref.current = null;
      handle_drag_start(e);
      start_shake_watch(e);
    },
    [is_minimized, handle_drag_start, start_shake_watch],
  );

  useEffect(() => {
    if (is_minimized) {
      reset_drag_position();
      set_resize_state(null);
      resize_anchor_right_ref.current = null;
    }
  }, [is_minimized, reset_drag_position]);

  const schedule_picker = (
    <SchedulePicker
      disabled={
        !compose.has_sendable_recipients || compose.attachments.length > 0
      }
      on_schedule={compose.set_scheduled_time}
      scheduled_time={compose.scheduled_time}
      tooltip_key={
        compose.attachments.length > 0
          ? "common.scheduled_no_attachments"
          : "mail.schedule_send"
      }
    />
  );

  const expiration_picker = (
    <ExpirationPicker
      show_password_option
      disabled={!compose.has_sendable_recipients}
      expires_at={compose.expires_at}
      on_expiration_change={compose.set_expires_at}
      on_password_change={compose.set_expiry_password}
      password={compose.expiry_password}
    />
  );

  const template_picker = (
    <TemplatePicker
      disabled={compose.is_scheduling}
      on_select={compose.handle_template_select}
      open_direction="up"
    />
  );

  const compose_with_pickers = {
    ...compose,
    has_recipients: true,
    schedule_picker_element: schedule_picker,
    expiration_picker_element: expiration_picker,
    template_picker_element: template_picker,
  };

  const window_title =
    compose.subject ||
    (compose.recipients.to.length > 0
      ? compose.recipients.to[0].split("@")[0]
      : t("mail.new_message"));

  const is_mobile_fullscreen = shell_mode === "docked" && !is_dockable;

  return (
    <>
      {is_mobile_fullscreen && (
        <div
          className="fixed inset-0 z-40 aster_scrim sm:hidden"
          role="presentation"
          onClick={compose.handle_close}
        />
      )}
      <AnimatePresence>
        {shows_expanded_backdrop(is_minimized, is_expanded) && (
          <motion.div
            key="compose-backdrop"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 aster_scrim"
            exit={fade.exit}
            initial={fade.initial}
            transition={fade.transition}
            onClick={() => set_is_expanded(false)}
          />
        )}
      </AnimatePresence>
      <div
        className={`flex flex-col shadow-[var(--aster-floating-shadow)] overflow-hidden bg-[var(--aster-dialog-bg,var(--modal-bg))] ${
          shell_mode === "minimized"
            ? "rounded-t-[var(--aster-radius-floating)]"
            : shell_mode === "expanded"
              ? "fixed inset-4 z-50 rounded-[var(--aster-radius-floating)]"
              : has_been_moved
                ? "fixed inset-0 z-50 sm:relative sm:inset-auto sm:z-auto rounded-none sm:rounded-[var(--aster-radius-floating)]"
                : "fixed inset-0 z-50 sm:relative sm:inset-auto sm:z-auto rounded-none sm:rounded-t-[var(--aster-radius-floating)]"
        } ${has_been_moved && shell_mode === "docked" ? "sm:!fixed sm:!z-50" : ""}`}
        style={{
          ...(shell_mode === "minimized"
            ? {
                width: WINDOW_WIDTH_MINIMIZED,
                height: "auto",
                minWidth: WINDOW_WIDTH_MINIMIZED,
                maxWidth: WINDOW_WIDTH_MINIMIZED,
              }
            : shell_mode === "expanded"
              ? { width: "auto", height: "auto" }
              : !is_dockable
                ? {}
                : {
                    width: effective_width,
                    height: effective_height,
                    minWidth: RESIZE_MIN_WIDTH,
                    ...docked_size_limits(panel_inset),
                  }),
          ...(shell_mode === "docked" && is_dockable && has_been_moved
            ? resize_state && resize_anchor_right_ref.current !== null
              ? {
                  left: "auto",
                  top: `${position.y}px`,
                  right: `max(0px, min(${resize_anchor_right_ref.current}px, calc(100vw - ${effective_width}px)))`,
                  bottom: "auto",
                }
              : get_position_style()
            : {}),
          ...(is_resizing ? { transition: "none", userSelect: "none" } : {}),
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
            className={`flex items-center justify-between gap-2 ps-4 pe-2 py-2 border-b border-[var(--aster-floating-divider)] select-none touch-none flex-shrink-0 ${
              is_minimized ? "cursor-pointer" : "cursor-move"
            }`}
            data-press-skip
            draggable={false}
            role="presentation"
            onClick={handle_header_click}
            onMouseDown={prevent_drag_text_selection}
            onPointerDown={handle_header_pointer_down}
          >
            <div
              className="flex min-w-0 flex-1 items-center gap-2"
              data-testid="compose_header_title"
            >
              <h2
                className="min-w-0 truncate text-sm font-medium text-txt-primary select-none"
                draggable={false}
              >
                {window_title}
              </h2>
              <PriorityTag compose={compose_with_pickers} />
            </div>
            <div
              className="flex flex-shrink-0 items-center gap-0.5"
              role="presentation"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label={
                  is_minimized
                    ? t("mail.expand_compose")
                    : t("mail.minimize_compose")
                }
                className={COMPOSE_ICON_BUTTON_CLASS}
                data-compose-action="minimize"
                type="button"
                onClick={on_toggle_minimize}
              >
                <MinusIcon aria-hidden="true" className="w-[18px] h-[18px]" />
              </button>
              <button
                aria-label={
                  shows_exit_fullscreen
                    ? t("mail.exit_fullscreen")
                    : t("mail.enter_fullscreen")
                }
                className={COMPOSE_ICON_BUTTON_CLASS}
                type="button"
                onClick={handle_fullscreen_click}
              >
                {shows_exit_fullscreen ? (
                  <ArrowsPointingInIcon
                    aria-hidden="true"
                    className="w-[18px] h-[18px]"
                  />
                ) : (
                  <ArrowsPointingOutIcon
                    aria-hidden="true"
                    className="w-[18px] h-[18px]"
                  />
                )}
              </button>
              <button
                aria-label={t("mail.close_compose")}
                data-compose-action="close"
                className={COMPOSE_ICON_BUTTON_CLASS}
                type="button"
                onClick={compose.handle_close}
              >
                <CloseIcon className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          {!is_minimized && (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              <div className="relative z-20">
                <div
                  className="flex items-center gap-2 px-4 py-2 border-b border-[var(--aster-floating-divider)]"
                  data-compose-from=""
                >
                  <button
                    tabIndex={-1}
                    className="compose_field_label text-sm flex-shrink-0 text-txt-tertiary select-none"
                    draggable={false}
                    type="button"
                    onClick={(e) =>
                      e.currentTarget.parentElement
                        ?.querySelector<HTMLButtonElement>(
                          "button[aria-haspopup]",
                        )
                        ?.click()
                    }
                  >
                    {t("mail.from")}
                  </button>
                  {initial_ghost_pending ? (
                    <div
                      className="flex min-h-8 flex-1 items-center gap-2 text-sm text-txt-secondary"
                      role="status"
                    >
                      {compose.ghost_mode.error ? (
                        <>
                          <span>{compose.ghost_mode.error}</span>
                          <button
                            type="button"
                            className="text-brand underline"
                            onClick={compose.ghost_mode.toggle_ghost_mode}
                          >
                            {t("common.retry")}
                          </button>
                        </>
                      ) : (
                        <>
                          <Spinner size="sm" />
                          {t("common.creating")}
                        </>
                      )}
                    </div>
                  ) : (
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
                  )}
                </div>
              </div>

              <div className="min-h-0 overflow-y-auto">
                <ComposeFormFields
                  auto_focus_to={
                    !edit_draft && compose.recipients.to.length === 0
                  }
                  compose={compose}
                />
              </div>

              <ComposeEditor compose={compose} />
            </div>
          )}

          {!is_minimized && <ComposeAttachments compose={compose} />}

          {!is_minimized && <ComposeQuoteCheck compose={compose} />}

          {!is_minimized && compose.is_draft_unconfirmed && (
            <DraftOriginNotice />
          )}
          {!is_minimized && <ComposeErrors compose={compose} />}

          <ComposeFileInput compose={compose} />

          {!is_minimized && (
            <ComposeToolbar
              show_expiration
              show_priority_tag={false}
              compose={compose_with_pickers}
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
          )}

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
            confirm_text={t("common.remove_formatting")}
            is_open={compose.show_plain_text_confirm}
            message={t("common.remove_formatting_warning")}
            on_cancel={compose.cancel_plain_text_confirm}
            on_confirm={compose.confirm_plain_text_mode}
            title={t("common.remove_formatting")}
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
        {shell_mode === "docked" && (
          <div
            aria-label={t("mail.resize_compose")}
            className="hidden sm:block absolute bottom-0 start-0 w-4 h-4 cursor-nesw-resize z-10 touch-none"
            role="button"
            draggable={false}
            tabIndex={-1}
            onMouseDown={prevent_drag_text_selection}
            onPointerDown={handle_resize_start}
          />
        )}
      </div>
    </>
  );
}
