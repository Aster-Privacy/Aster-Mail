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
import { motion, AnimatePresence } from "framer-motion";

import {
  compose_shell_mode,
  shows_expanded_backdrop,
} from "@/components/compose/compose_shell_mode";
import { use_forward_modal } from "@/components/modals/hooks/use_forward_modal";
import { ForwardHeader } from "@/components/modals/forward/forward_header";
import { ForwardBody } from "@/components/modals/forward/forward_body";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { is_valid_email } from "@/components/compose/compose_shared";
import { handle_composer_key } from "@/lib/composer_keys";
import { use_mail_drop_attach } from "@/components/compose/use_forward_as_attachment";

interface ForwardModalProps {
  is_open: boolean;
  on_close: () => void;
  sender_name: string;
  sender_email: string;
  sender_avatar: string;
  email_subject: string;
  email_body?: string;
  email_timestamp?: string;
  is_external?: boolean;
  original_mail_id?: string;
  thread_token?: string;
  thread_ghost_email?: string;
}

export function ForwardModal({
  is_open,
  on_close,
  sender_name,
  sender_email,
  email_subject,
  email_body = "",
  email_timestamp = new Date().toISOString(),
  is_external = false,
  original_mail_id,
  thread_token,
  thread_ghost_email,
}: ForwardModalProps) {
  const attach_dropped_mail = use_mail_drop_attach();
  const modal = use_forward_modal({
    is_open,
    on_close,
    sender_name,
    sender_email,
    email_subject,
    email_body,
    email_timestamp,
    is_external,
    original_mail_id,
    thread_token,
    thread_ghost_email,
  });

  return (
    <AnimatePresence>
      {is_open && (
        <>
          <motion.div
            key="forward-backdrop-mobile"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 aster_scrim sm:hidden"
            exit={{ opacity: 0 }}
            initial={modal.reduce_motion ? false : { opacity: 0 }}
            transition={{ duration: modal.reduce_motion ? 0 : 0.2 }}
            onClick={modal.handle_close}
          />
          <AnimatePresence>
            {shows_expanded_backdrop(modal.is_minimized, modal.is_expanded) && (
              <motion.div
                key="forward-backdrop"
                animate={{ opacity: 1 }}
                className="fixed inset-0 z-40 aster_scrim hidden sm:block"
                exit={{ opacity: 0 }}
                initial={modal.reduce_motion ? false : { opacity: 0 }}
                transition={{ duration: modal.reduce_motion ? 0 : 0.2 }}
              />
            )}
          </AnimatePresence>
          <motion.div
            key="forward-modal"
            animate={{ opacity: 1, y: 0 }}
            data-toast-clear="card"
            className={`fixed z-50 flex flex-col shadow-[var(--aster-floating-shadow)] bg-[var(--aster-dialog-bg,var(--modal-bg))] ${
              compose_shell_mode(modal.is_minimized, modal.is_expanded) ===
              "minimized"
                ? "sm:w-[320px] sm:h-auto sm:rounded-t-[var(--aster-radius-floating)]"
                : compose_shell_mode(modal.is_minimized, modal.is_expanded) ===
                    "expanded"
                  ? "inset-0 sm:inset-4 sm:w-auto sm:h-auto sm:rounded-[var(--aster-radius-floating)]"
                  : "inset-0 sm:inset-auto sm:bottom-auto sm:start-auto sm:end-auto sm:h-[600px] sm:w-[700px] sm:max-w-[90vw] sm:max-h-[85vh] sm:rounded-[var(--aster-radius-floating)]"
            }`}
            exit={{ opacity: 0, y: modal.is_mobile ? 100 : 0 }}
            initial={
              modal.reduce_motion
                ? false
                : { opacity: 0, y: modal.is_mobile ? 100 : 0 }
            }
            style={{
              willChange: "opacity, transform",
              ...(window.innerWidth >= 640 &&
              !modal.is_expanded &&
              !modal.is_minimized
                ? modal.get_position_style()
                : {}),
              ...(modal.is_minimized && window.innerWidth >= 640
                ? { bottom: 0, right: 24, top: "auto", left: "auto" }
                : {}),
            }}
            transition={{
              duration: modal.reduce_motion ? 0 : 0.25,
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
                modal.handle_files_drop(files);
              } else {
                attach_dropped_mail(e.dataTransfer, modal.handle_files_drop);
              }
            }}
          >
            <ForwardHeader
              contacts={modal.contacts}
              dispatch_recipients={modal.dispatch_recipients}
              is_sending={modal.is_sending || modal.is_scheduling}
              lane_viewer={modal.lane_viewer}
              lock_scope={modal.lock_scope}
              email_subject={modal.email_subject}
              ghost_error={modal.ghost_mode.error}
              ghost_expiry_days={modal.ghost_mode.new_ghost_expiry_days}
              handle_close={modal.handle_close}
              handle_drag_start={modal.handle_drag_start}
              inputs={modal.inputs}
              is_creating_ghost={modal.ghost_mode.is_creating}
              is_expanded={modal.is_expanded}
              is_minimized={modal.is_minimized}
              on_create_ghost={
                modal.ghost_mode.is_thread_locked
                  ? undefined
                  : modal.ghost_mode.create_new_ghost
              }
              on_set_ghost_expiry={modal.ghost_mode.set_new_ghost_expiry_days}
              on_set_preferred={modal.handle_set_preferred}
              preferred_id={modal.preferred_sender_id}
              recipients={modal.recipients}
              selected_sender={modal.selected_sender}
              sender_options={modal.sender_options}
              set_inputs={modal.set_inputs}
              set_is_expanded={modal.set_is_expanded}
              set_is_minimized={modal.set_is_minimized}
              set_selected_sender={modal.set_selected_sender}
              set_visibility={modal.set_visibility}
              t={modal.t}
              visibility={modal.visibility}
            />

            <ForwardBody
              active_formats={modal.active_formats}
              attachment_error={modal.attachment_error}
              attachments={modal.attachments}
              attachments_scroll_ref={modal.attachments_scroll_ref}
              can_send={modal.can_send}
              draft_status={modal.draft_status}
              editor={modal.editor}
              error_message={modal.error_message}
              exec_format_command={modal.exec_format_command}
              expires_at={modal.expires_at}
              expiry_password={modal.expiry_password}
              file_input_ref={modal.file_input_ref}
              forward_content_ref={modal.forward_content_ref}
              on_forward_content_change={modal.update_forward_content}
              handle_file_select={modal.handle_file_select}
              handle_forward={modal.handle_forward}
              handle_scheduled_send={modal.handle_scheduled_send}
              handle_template_select={modal.handle_template_select}
              is_forward_visible={modal.is_forward_visible}
              is_loading_attachments={modal.is_loading_attachments}
              is_minimized={modal.is_minimized}
              is_plain_text_mode={modal.is_plain_text_mode}
              is_scheduling={modal.is_scheduling}
              is_sending={modal.is_sending}
              last_saved_time={modal.last_saved_time}
              message_content={modal.forward_message}
              message_editor_ref={modal.message_editor_ref}
              on_discard={modal.request_discard}
              priority={modal.priority}
              recipients_count={
                modal.recipients.to.length +
                (is_valid_email(modal.inputs.to.trim()) ? 1 : 0)
              }
              reduce_motion={modal.reduce_motion}
              handle_files_drop={modal.handle_files_drop}
              remove_attachment={modal.remove_attachment}
              scheduled_time={modal.scheduled_time}
              selected_sender={modal.selected_sender}
              set_attachment_error={modal.set_attachment_error}
              set_error_message={modal.set_error_message}
              set_expires_at={modal.set_expires_at}
              set_expiry_password={modal.set_expiry_password}
              set_is_forward_visible={modal.set_is_forward_visible}
              set_priority={modal.set_priority}
              attach_public_key={modal.attach_public_key}
              public_key_available={modal.public_key_available}
              toggle_attach_public_key={modal.toggle_attach_public_key}
              set_scheduled_time={modal.set_scheduled_time}
              confirm_quote={modal.confirm_quote}
              include_quote={modal.include_quote}
              quote_needs_confirmation={modal.quote_needs_confirmation}
              quote_unavailable={modal.quote_unavailable}
              quote_withheld={modal.quote_withheld}
              source_email_id={original_mail_id}
              t={modal.t}
              toggle_plain_text_mode={modal.toggle_plain_text_mode}
              trigger_file_select={modal.trigger_file_select}
              withheld_attachment_names={modal.withheld_attachment_names}
            />
          </motion.div>
          <ConfirmModal
            hide_dont_ask
            confirm_text={modal.t("mail.discard")}
            confirm_variant="destructive"
            description={modal.t("common.unsaved_changes_body")}
            dont_ask={false}
            on_cancel={modal.cancel_discard}
            on_confirm={modal.confirm_discard}
            on_dont_ask_change={() => {}}
            show={modal.is_discard_open}
            title={modal.t("common.unsaved_changes_title")}
          />
        </>
      )}
    </AnimatePresence>
  );
}
