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
import type { MailPriority } from "@/services/mail_priority";
import type { TranslationKey } from "@/lib/i18n";
import { use_compose_spellcheck } from "@/hooks/use_compose_spellcheck";
import type { UseEditorReturn } from "@/hooks/use_editor";
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { useEffect, useRef } from "react";
import { Tooltip } from "@aster/ui";
import { PencilIcon } from "@heroicons/react/24/solid";

import { sanitize_compose_paste } from "@/lib/html_sanitizer";
import { proxy_compose_image_sources } from "@/lib/compose_image_sources";
import { use_compose_readable_color } from "@/hooks/use_compose_readable_color";
import { use_compose_image_hydration } from "@/hooks/use_compose_image_hydration";
import { defer_compose_images } from "@/lib/compose_deferred_images";
import { ComposeNotice } from "@/components/compose/compose_notice";
import { QuoteCheckRow } from "@/components/compose/quote_check_row";
import { QuotedHtmlPreview } from "@/components/compose/quoted_html_preview";
import { CloseIcon } from "@/components/common/icons";
import { ImageResizeOverlay } from "@/components/compose/image_resize_overlay";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  ReplyFromMismatchModal,
  type ReplyFromMismatchState,
} from "@/components/modals/reply_from_mismatch_modal";
import { ReplyFromMismatchBanner } from "@/components/modals/reply/reply_from_mismatch_banner";
import { ExpirationPicker } from "@/components/compose/expiration_picker";
import { SchedulePicker } from "@/components/compose/schedule_picker";
import { TemplatePicker } from "@/components/compose/template_picker";
import { SignaturePicker } from "@/components/compose/signature_picker";
import {
  type Attachment,
  type DraftStatus,
  ComposeToolbar,
  ComposeFileInputSimple,
  AttachmentListSimple,
} from "@/components/compose/compose_shared";
import { DraftOriginNotice } from "@/components/compose/draft_origin_notice";

interface ReplyBodyProps {
  selected_sender: SenderOption | null;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  reduce_motion: boolean;
  is_minimized: boolean;
  message_editor_ref: React.RefObject<HTMLDivElement>;
  message_content?: string;
  editor: UseEditorReturn;
  can_send: boolean;
  scheduled_time: Date | null;
  handle_scheduled_send: () => void;
  handle_send: () => void;
  original_body: string;
  show_quoted: boolean;
  set_show_quoted: (val: boolean) => void;
  include_quoted: boolean;
  set_include_quoted: (val: boolean) => void;
  quote_inlined?: boolean;
  quote_unavailable?: boolean;
  quote_withheld?: boolean;
  quote_needs_confirmation?: boolean;
  confirm_quote?: () => void;
  inline_quoted_text?: () => void;
  build_quoted_content: (for_display?: boolean) => string;
  attachments: Attachment[];
  attachments_scroll_ref: React.RefObject<HTMLDivElement>;
  remove_attachment: (id: string) => void;
  handle_files_drop: (files: File[]) => Promise<number>;
  trigger_file_select: () => void;
  error_message: string | null;
  set_error_message: (val: string | null) => void;
  attachment_error: string | null;
  is_draft_unconfirmed?: boolean;
  set_attachment_error: (val: string | null) => void;
  file_input_ref: React.RefObject<HTMLInputElement>;
  handle_file_select: (event: React.ChangeEvent<HTMLInputElement>) => void;
  is_scheduling: boolean;
  is_sending: boolean;
  is_valid: boolean;
  set_scheduled_time: (val: Date | null) => void;
  expires_at: Date | null;
  set_expires_at: (val: Date | null) => void;
  expiry_password: string | null;
  set_expiry_password: (val: string | null) => void;
  active_formats: Set<string>;
  exec_format_command: (command: string) => void;
  draft_status: DraftStatus;
  last_saved_time: Date | null;
  draft_id: string | null;
  set_show_delete_confirm: (val: boolean) => void;
  show_delete_confirm: boolean;
  handle_delete_draft: () => void;
  is_plain_text_mode: boolean;
  toggle_plain_text_mode: () => void;
  priority?: MailPriority;
  set_priority?: (priority: MailPriority) => void;
  attach_public_key?: boolean;
  public_key_available?: boolean;
  toggle_attach_public_key?: () => void;
  handle_template_select: (content: string) => void;
  is_mac: boolean;
  from_mismatch?: ReplyFromMismatchState;
}

export function ReplyBody({
  selected_sender,
  t,
  reduce_motion,
  is_minimized,
  message_editor_ref,
  message_content,
  editor,
  can_send,
  scheduled_time,
  handle_scheduled_send,
  handle_send,
  original_body,
  show_quoted,
  set_show_quoted,
  include_quoted,
  set_include_quoted,
  quote_inlined,
  quote_unavailable,
  quote_withheld,
  quote_needs_confirmation,
  confirm_quote,
  inline_quoted_text,
  build_quoted_content,
  attachments,
  attachments_scroll_ref,
  remove_attachment,
  handle_files_drop,
  trigger_file_select,
  error_message,
  set_error_message,
  attachment_error,
  is_draft_unconfirmed,
  set_attachment_error,
  file_input_ref,
  handle_file_select,
  is_scheduling,
  is_sending,
  is_valid,
  set_scheduled_time,
  expires_at,
  set_expires_at,
  expiry_password,
  set_expiry_password,
  active_formats,
  exec_format_command,
  draft_status,
  last_saved_time,
  draft_id,
  set_show_delete_confirm,
  show_delete_confirm,
  handle_delete_draft,
  is_plain_text_mode,
  toggle_plain_text_mode,
  priority,
  set_priority,
  attach_public_key,
  public_key_available,
  toggle_attach_public_key,
  handle_template_select,
  is_mac,
  from_mismatch,
}: ReplyBodyProps) {
  const spellcheck = use_compose_spellcheck();
  use_compose_readable_color(message_editor_ref);
  use_compose_image_hydration(message_editor_ref);
  const editor_scroll_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = message_editor_ref.current;

    if (el && message_content && !el.innerHTML) {
      el.innerHTML = defer_compose_images(
        proxy_compose_image_sources(sanitize_compose_paste(message_content)),
      );
    }
  });

  return (
    <>
      {!is_minimized && (
        <div className="flex-1 flex flex-col min-h-0">
          {from_mismatch && (
            <ReplyFromMismatchBanner
              can_use_received={from_mismatch.can_use_received}
              on_dismiss={from_mismatch.on_banner_dismiss ?? (() => {})}
              on_use_received={
                from_mismatch.on_banner_use_received ?? (() => {})
              }
              received={from_mismatch.received}
              selected={from_mismatch.selected}
              visible={!!from_mismatch.banner_visible}
            />
          )}
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            <div
              ref={editor_scroll_ref}
              className="relative flex-1 overflow-auto px-4 pt-2 pb-2 isolate [contain:paint]"
            >
              <div
                ref={message_editor_ref}
                contentEditable
                suppressContentEditableWarning
                aria-label={t("common.write_your_reply")}
                aria-multiline="true"
                className="w-full h-full text-sm leading-relaxed border-none outline-none bg-transparent text-txt-primary"
                data-compose-editor=""
                data-placeholder={t("common.write_your_reply")}
                role="textbox"
                spellCheck={spellcheck}
                style={{
                  minHeight: "150px",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
                onBlur={editor.handle_input}
                onDragOver={editor.handle_drag_over}
                onDrop={editor.handle_drop}
                onInput={editor.handle_input}
                onKeyDown={(e) => {
                  if (
                    e["key"] === "Enter" &&
                    (e.metaKey || e.ctrlKey) &&
                    !e.shiftKey &&
                    can_send
                  ) {
                    e.preventDefault();
                    if (scheduled_time) {
                      handle_scheduled_send();
                    } else {
                      handle_send();
                    }
                  }
                }}
                onPaste={editor.handle_paste}
              />
              <ImageResizeOverlay
                container_ref={editor_scroll_ref}
                editor={editor}
              />
            </div>
            <style>{`
              [contenteditable=true]:empty:before {
                content: attr(data-placeholder);
                color: var(--text-muted);
                pointer-events: none;
              }
              [data-compose-editor] img {
                cursor: pointer;
              }
              [data-compose-editor] img:hover {
                outline: 2px solid color-mix(in srgb, var(--accent-color, #3b82f6) 50%, transparent);
                outline-offset: 2px;
              }
            `}</style>
          </div>
        </div>
      )}

      {!is_minimized && quote_unavailable && (
        <QuoteCheckRow message={t("common.unable_to_decrypt")} />
      )}

      {!is_minimized && original_body && quote_withheld && (
        <QuoteCheckRow
          action={t("mail.include_quoted_text")}
          message={t("mail.quote_withheld")}
          on_action={() => set_include_quoted(true)}
        />
      )}

      {!is_minimized && quote_needs_confirmation && confirm_quote && (
        <QuoteCheckRow
          action={t("mail.confirm_quote_recipients")}
          message={t("mail.quote_check_recipients")}
          on_action={confirm_quote}
        />
      )}

      {!is_minimized &&
        original_body &&
        !include_quoted &&
        !quote_inlined &&
        !quote_withheld && (
          <div className="px-4 pb-2 flex items-center gap-2">
            <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              {t("mail.quoted_text_removed")}
            </span>
            <button
              className="text-xs underline transition-colors"
              style={{ color: "var(--text-tertiary)" }}
              type="button"
              onClick={() => set_include_quoted(true)}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-secondary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-tertiary)")
              }
            >
              {t("mail.restore_quoted_text")}
            </button>
          </div>
        )}

      {!is_minimized && original_body && include_quoted && (
        <div className="px-4 pb-2">
          <div className="inline-flex h-6 items-center rounded-full bg-[var(--aster-hover)] text-txt-secondary">
            <Tooltip
              tip={
                show_quoted
                  ? t("mail.hide_quoted_text")
                  : t("mail.show_quoted_text")
              }
            >
              <button
                aria-expanded={show_quoted}
                aria-label={
                  show_quoted
                    ? t("mail.hide_quoted_text")
                    : t("mail.show_quoted_text")
                }
                className="inline-flex h-6 min-w-10 items-center justify-center rounded-full px-3 hover:bg-[var(--aster-hover)] hover:text-txt-primary aria-expanded:text-txt-primary"
                type="button"
                onClick={() => set_show_quoted(!show_quoted)}
              >
                <span
                  aria-hidden="true"
                  className="flex items-center gap-[2.5px]"
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span className="h-1 w-1 rounded-full bg-current" />
                  <span className="h-1 w-1 rounded-full bg-current" />
                </span>
              </button>
            </Tooltip>
            {inline_quoted_text && (
              <Tooltip tip={t("mail.edit_quoted_text")}>
                <button
                  aria-label={t("mail.edit_quoted_text")}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-txt-muted hover:bg-[var(--aster-hover)] hover:text-txt-primary"
                  type="button"
                  onClick={inline_quoted_text}
                >
                  <PencilIcon className="h-3 w-3" />
                </button>
              </Tooltip>
            )}
            <Tooltip tip={t("mail.remove_quoted_text")}>
              <button
                aria-label={t("mail.remove_quoted_text")}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-txt-muted hover:bg-[var(--aster-hover)] hover:text-txt-primary"
                type="button"
                onClick={() => {
                  set_include_quoted(false);
                  set_show_quoted(false);
                }}
              >
                <CloseIcon className="h-3 w-3" />
              </button>
            </Tooltip>
          </div>
          {show_quoted && (
            <QuotedHtmlPreview html={build_quoted_content(true)} />
          )}
        </div>
      )}

      {!is_minimized && (
        <AttachmentListSimple
          add_files={handle_files_drop}
          add_label={t("mail.add_file")}
          attachments={attachments}
          attachments_scroll_ref={attachments_scroll_ref}
          message_html={message_content}
          remove_attachment={remove_attachment}
          trigger_file_select={trigger_file_select}
        />
      )}

      {!is_minimized && is_draft_unconfirmed && <DraftOriginNotice />}

      {!is_minimized && error_message && (
        <ComposeNotice
          message={error_message}
          on_dismiss={() => set_error_message(null)}
        />
      )}

      {!is_minimized && attachment_error && (
        <ComposeNotice
          message={attachment_error}
          on_dismiss={() => set_attachment_error(null)}
        />
      )}

      <ComposeFileInputSimple
        file_input_ref={file_input_ref as React.RefObject<HTMLInputElement>}
        handle_file_select={handle_file_select}
      />

      {!is_minimized && (
        <ComposeToolbar
          show_expiration
          compose={{
            scheduled_time,
            is_scheduling,
            is_sending,
            has_recipients: can_send || is_sending,
            handle_scheduled_send,
            handle_send,
            is_mac,
            schedule_picker_element: (
              <SchedulePicker
                disabled={!is_valid}
                on_schedule={set_scheduled_time}
                scheduled_time={scheduled_time}
              />
            ),
            expiration_picker_element: (
              <ExpirationPicker
                clear_disabled={is_sending}
                disabled={is_sending}
                expires_at={expires_at}
                on_expiration_change={set_expires_at}
                on_password_change={set_expiry_password}
                password={expiry_password}
                show_password_option={false}
              />
            ),
            template_picker_element: (
              <TemplatePicker
                disabled={is_scheduling}
                on_select={handle_template_select}
                open_direction="up"
              />
            ),
            active_formats,
            exec_format_command,
            trigger_file_select,
            draft_status,
            last_saved_time,
            handle_show_delete_confirm: () => {
              const has_content =
                !!draft_id ||
                attachments.length > 0 ||
                (message_editor_ref.current?.innerText.trim().length ?? 0) > 0;

              if (has_content) {
                set_show_delete_confirm(true);

                return;
              }
              handle_delete_draft();
            },
            editor,
            is_plain_text_mode,
            toggle_plain_text_mode,
            priority,
            set_priority,
            attach_public_key,
            public_key_available,
            toggle_attach_public_key,
          }}
          extra_toolbar_items={
            <SignaturePicker
              disabled={is_scheduling}
              sender={selected_sender}
              on_select={(content) => {
                editor.apply_signature(content || null);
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
        is_open={show_delete_confirm}
        message={t("mail.delete_this_draft")}
        on_cancel={() => set_show_delete_confirm(false)}
        on_confirm={handle_delete_draft}
        title={t("common.delete_draft")}
        variant="danger"
      />

      {from_mismatch && <ReplyFromMismatchModal {...from_mismatch} />}
    </>
  );
}
