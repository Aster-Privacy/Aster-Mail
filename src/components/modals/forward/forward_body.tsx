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

import { useEffect, useRef, useState } from "react";

import { sanitize_compose_paste } from "@/lib/html_sanitizer";
import { proxy_compose_image_sources } from "@/lib/compose_image_sources";
import { use_compose_readable_color } from "@/hooks/use_compose_readable_color";
import { use_compose_image_hydration } from "@/hooks/use_compose_image_hydration";
import { defer_compose_images } from "@/lib/compose_deferred_images";
import { ComposeNotice } from "@/components/compose/compose_notice";
import { QuoteCheckRow } from "@/components/compose/quote_check_row";
import { EditableQuotedHtml } from "@/components/compose/editable_quoted_html";
import { ImageResizeOverlay } from "@/components/compose/image_resize_overlay";
import { without_quoted_inline_images } from "@/services/forward_attachments";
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

interface ForwardBodyProps {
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
  handle_forward: () => void;
  is_forward_visible: boolean;
  set_is_forward_visible: (val: boolean) => void;
  forward_content_ref: React.RefObject<string>;
  on_forward_content_change: (html: string) => void;
  attachments: Attachment[];
  is_loading_attachments?: boolean;
  attachments_scroll_ref: React.RefObject<HTMLDivElement>;
  remove_attachment: (id: string) => void;
  handle_files_drop: (files: File[]) => Promise<number>;
  trigger_file_select: () => void;
  error_message: string | null;
  set_error_message: (val: string | null) => void;
  attachment_error: string | null;
  set_attachment_error: (val: string | null) => void;
  file_input_ref: React.RefObject<HTMLInputElement>;
  handle_file_select: (event: React.ChangeEvent<HTMLInputElement>) => void;
  is_scheduling: boolean;
  is_sending: boolean;
  recipients_count: number;
  set_scheduled_time: (val: Date | null) => void;
  expires_at: Date | null;
  set_expires_at: (val: Date | null) => void;
  expiry_password: string | null;
  set_expiry_password: (val: string | null) => void;
  active_formats: Set<string>;
  exec_format_command: (command: string) => void;
  draft_status: DraftStatus;
  last_saved_time: Date | null;
  is_plain_text_mode: boolean;
  toggle_plain_text_mode: () => void;
  priority?: MailPriority;
  set_priority?: (priority: MailPriority) => void;
  attach_public_key?: boolean;
  public_key_available?: boolean;
  toggle_attach_public_key?: () => void;
  handle_template_select: (content: string) => void;
  on_discard?: () => void;
  source_email_id?: string;
  quote_unavailable?: boolean;
  quote_withheld?: boolean;
  withheld_attachment_names?: string[];
  quote_needs_confirmation?: boolean;
  include_quote?: () => void;
  confirm_quote?: () => void;
}

export function ForwardBody({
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
  handle_forward,
  is_forward_visible,
  set_is_forward_visible,
  forward_content_ref,
  on_forward_content_change,
  attachments,
  is_loading_attachments,
  attachments_scroll_ref,
  remove_attachment,
  handle_files_drop,
  trigger_file_select,
  error_message,
  set_error_message,
  attachment_error,
  set_attachment_error,
  file_input_ref,
  handle_file_select,
  is_scheduling,
  is_sending,
  recipients_count,
  set_scheduled_time,
  expires_at,
  set_expires_at,
  expiry_password,
  set_expiry_password,
  active_formats,
  exec_format_command,
  draft_status,
  last_saved_time,
  is_plain_text_mode,
  toggle_plain_text_mode,
  priority,
  set_priority,
  attach_public_key,
  public_key_available,
  toggle_attach_public_key,
  handle_template_select,
  on_discard,
  source_email_id,
  quote_unavailable,
  quote_withheld,
  withheld_attachment_names = [],
  quote_needs_confirmation,
  include_quote,
  confirm_quote,
}: ForwardBodyProps) {
  const spellcheck = use_compose_spellcheck();
  use_compose_readable_color(message_editor_ref);
  use_compose_image_hydration(message_editor_ref);
  const editor_scroll_ref = useRef<HTMLDivElement>(null);
  const [has_shown_forward, set_has_shown_forward] = useState(false);
  const [edited_quote, set_edited_quote] = useState<string | null>(null);
  const listed_attachments = is_plain_text_mode
    ? attachments
    : without_quoted_inline_images(
        attachments,
        edited_quote ?? forward_content_ref.current ?? "",
      );

  useEffect(() => {
    set_edited_quote(null);
  }, [source_email_id]);

  const handle_quote_change = (html: string) => {
    set_edited_quote(html);
    on_forward_content_change(html);
  };

  useEffect(() => {
    if (is_forward_visible) set_has_shown_forward(true);
  }, [is_forward_visible]);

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
          <div className="flex-1 overflow-hidden flex flex-col min-h-0">
            <div
              ref={editor_scroll_ref}
              className="relative flex-1 overflow-auto px-4 pt-2 pb-2 isolate [contain:paint]"
            >
              <div
                ref={message_editor_ref}
                contentEditable
                suppressContentEditableWarning
                aria-label={t("mail.write_message")}
                aria-multiline="true"
                className="w-full text-sm leading-relaxed border-none outline-none bg-transparent text-txt-primary"
                data-compose-editor=""
                data-placeholder={t("mail.write_message")}
                role="textbox"
                spellCheck={spellcheck}
                style={{
                  minHeight: "80px",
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
                      handle_forward();
                    }
                  }
                }}
                onPaste={editor.handle_paste}
              />
              <div className="mt-1">
                <button
                  className="flex items-center gap-1.5 text-xs transition-colors"
                  style={{ color: "var(--text-tertiary)" }}
                  type="button"
                  onClick={() => set_is_forward_visible(!is_forward_visible)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--text-secondary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--text-tertiary)")
                  }
                >
                  <svg
                    className={`w-3 h-3 transition-transform ${is_forward_visible ? "rotate-90" : ""}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6 6L14 10L6 14V6Z" />
                  </svg>
                  <span>
                    {is_forward_visible
                      ? t("mail.hide_forwarded")
                      : t("mail.show_forwarded")}
                  </span>
                </button>
                {(is_forward_visible || has_shown_forward) && (
                  <EditableQuotedHtml
                    html={forward_content_ref.current ?? ""}
                    is_hidden={!is_forward_visible}
                    label={t("common.forwarded_message")}
                    on_change={handle_quote_change}
                    source_email_id={source_email_id}
                  />
                )}
              </div>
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

      {!is_minimized && quote_withheld && include_quote && (
        <QuoteCheckRow
          action={
            withheld_attachment_names.length > 0
              ? t("mail.include_text_and_attachments")
              : t("mail.include_quoted_text")
          }
          message={
            withheld_attachment_names.length > 0
              ? t("mail.quote_withheld_with_attachments", {
                  names: withheld_attachment_names.join(", "),
                })
              : t("mail.quote_withheld")
          }
          on_action={include_quote}
        />
      )}

      {!is_minimized && quote_needs_confirmation && confirm_quote && (
        <QuoteCheckRow
          action={t("mail.confirm_quote_recipients")}
          message={t("mail.quote_check_recipients")}
          on_action={confirm_quote}
        />
      )}

      {!is_minimized && (
        <AttachmentListSimple
          add_files={handle_files_drop}
          add_label={t("mail.add_file")}
          attachments={attachments}
          attachments_scroll_ref={attachments_scroll_ref}
          is_loading={is_loading_attachments}
          listed={listed_attachments}
          message_html={message_content}
          remove_attachment={remove_attachment}
          trigger_file_select={trigger_file_select}
        />
      )}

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
            handle_send: handle_forward,
            is_mac: editor.is_mac,
            schedule_picker_element: (
              <SchedulePicker
                disabled={recipients_count === 0}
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
            handle_show_delete_confirm: on_discard ?? null,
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
    </>
  );
}
