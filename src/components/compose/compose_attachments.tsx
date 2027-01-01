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
import { ComposeNotice } from "@/components/compose/compose_notice";
import type { UseComposeReturn } from "@/components/compose/use_compose";
import type { Attachment } from "@/components/compose/compose_shared";

import { useRef, useEffect, useMemo } from "react";
import { PlusIcon } from "@heroicons/react/16/solid";

import { TruncatedName } from "@/components/common/truncated_name";
import { FileKindIcon } from "@/components/common/file_kind_icon";
import { CloseIcon } from "@/components/common/icons";
import { sanitize_html } from "@/lib/html_sanitizer";
import {
  get_compose_sanitize_options,
  proxy_compose_image_sources,
} from "@/lib/compose_image_sources";
import { defer_compose_images } from "@/lib/compose_deferred_images";
import { use_compose_image_hydration } from "@/hooks/use_compose_image_hydration";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { plain_text_to_editor_html } from "@/hooks/editor_utils";
import { use_i18n } from "@/lib/i18n/context";
import { use_compose_spellcheck } from "@/hooks/use_compose_spellcheck";
import { format_bytes } from "@/lib/utils";
import { use_compose_readable_color } from "@/hooks/use_compose_readable_color";
import { inline_image_bytes } from "@/lib/inline_image_bytes";
import { should_place_caret_at_end } from "@/lib/editor_caret_click";
import { get_max_total_attachments_size } from "@/services/attachment_limits";
import { ImageResizeOverlay } from "@/components/compose/image_resize_overlay";
import { InlineImageDropZone } from "@/components/compose/inline_image_drop_zone";
import { Spinner } from "@/components/ui/spinner";
import { begin_image_drag, can_inline_type } from "@/lib/compose_image_drag";

function AttachmentRow({
  attachment,
  on_remove,
}: {
  attachment: Attachment;
  on_remove: (id: string) => void;
}) {
  const { t } = use_i18n();

  const can_drag_inline =
    can_inline_type(attachment.mime_type) && !!attachment.data?.byteLength;

  const start_drag = (event: React.DragEvent) => {
    const root = event.currentTarget.closest("[data-compose-root]");

    if (!root) return;

    event.dataTransfer.effectAllowed = "move";
    begin_image_drag(event.dataTransfer, {
      kind: "attachment",
      root,
      file: new File([attachment.data], attachment.name, {
        type: attachment.mime_type,
      }),
      remove: () => on_remove(attachment.id),
    });
  };

  return (
    <div
      className="flex items-center gap-2 px-2 py-1 rounded group hover:bg-[var(--aster-hover)] transition-colors select-none"
      draggable={can_drag_inline}
      onDragStart={can_drag_inline ? start_drag : undefined}
    >
      <FileKindIcon
        content_type={attachment.mime_type}
        filename={attachment.name}
      />
      <TruncatedName
        className="min-w-0 flex-1 text-xs text-txt-primary"
        name={attachment.name}
      />
      <span className="text-[11px] text-txt-tertiary flex-shrink-0">
        {attachment.size}
      </span>
      <button
        aria-label={t("mail.remove_attachment")}
        className="text-txt-tertiary hover:text-txt-primary transition-colors duration-150 flex-shrink-0 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        type="button"
        onClick={() => on_remove(attachment.id)}
      >
        <CloseIcon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function AttachmentLoadingRow({ label }: { label: string }) {
  return (
    <div
      className="flex items-center gap-2 px-2 py-1 text-[11px] text-txt-tertiary"
      data-testid="attachments_loading"
    >
      <Spinner size="xs" />
      <span>{label}</span>
    </div>
  );
}

function compose_total_bytes(attachments: Attachment[], html?: string): number {
  return (
    attachments.reduce((total, att) => total + (att.size_bytes || 0), 0) +
    inline_image_bytes(html ?? "")
  );
}

function ComposeTotalSize({
  total_bytes,
  className = "pe-5",
}: {
  total_bytes: number;
  className?: string;
}) {
  const { t } = use_i18n();
  const max_bytes = get_max_total_attachments_size();
  const over_limit = max_bytes > 0 && total_bytes > max_bytes;

  return (
    <div
      className={`flex min-h-7 items-center justify-between gap-2 ps-2 text-xs leading-none text-txt-tertiary ${className}`}
      data-testid="compose_total_size"
    >
      <span>{t("mail.compose_total_size")}</span>
      <span
        className={`tabular-nums ${over_limit ? "text-red-700 dark:text-red-400" : ""}`}
      >
        {max_bytes > 0
          ? t("settings.usage_of", {
              current: format_bytes(total_bytes),
              limit: format_bytes(max_bytes),
            })
          : format_bytes(total_bytes)}
      </span>
    </div>
  );
}

interface ComposeAttachmentsProps {
  compose: UseComposeReturn;
  show_add_button?: boolean;
}

export function ComposeTotalSizeRow({
  attachments,
  message_html,
  className,
}: {
  attachments: Attachment[];
  message_html?: string;
  className?: string;
}) {
  const total_bytes = useMemo(
    () => compose_total_bytes(attachments, message_html),
    [attachments, message_html],
  );

  if (total_bytes === 0) return null;

  return (
    <div className={className}>
      <ComposeTotalSize className="pe-2" total_bytes={total_bytes} />
    </div>
  );
}

export function ComposeAttachments({
  compose,
  show_add_button = false,
}: ComposeAttachmentsProps) {
  const { t } = use_i18n();
  const show_reading_files = use_delayed_flag(compose.is_loading_attachments);
  const total_bytes = useMemo(
    () => compose_total_bytes(compose.attachments, compose.message),
    [compose.attachments, compose.message],
  );

  const drop_zone = (
    <InlineImageDropZone add_files={compose.handle_files_drop} />
  );

  if (
    compose.attachments.length === 0 &&
    !compose.is_loading_forward_attachments &&
    !show_reading_files &&
    total_bytes === 0
  ) {
    return drop_zone;
  }

  return (
    <>
      {drop_zone}
      <div
        ref={compose.attachments_scroll_ref}
        className="border-t flex-shrink-0 border-[var(--aster-floating-divider)] flex flex-col px-2 py-1.5 max-h-[140px] overflow-y-auto overscroll-contain"
      >
        {compose.attachments.map((attachment) => (
          <AttachmentRow
            key={attachment.id}
            attachment={attachment}
            on_remove={compose.remove_attachment}
          />
        ))}
        {(compose.is_loading_forward_attachments || show_reading_files) && (
          <AttachmentLoadingRow
            label={
              compose.is_loading_forward_attachments
                ? t("mail.attaching_original_files")
                : t("common.loading")
            }
          />
        )}
        {show_add_button && (
          <button
            className="flex items-center gap-2 px-2 py-1 text-[11px] text-txt-tertiary hover:text-txt-primary rounded-[var(--aster-radius-item)] bg-[var(--aster-field-bg)] hover:bg-[var(--aster-field-hover)] transition-colors mt-0.5"
            type="button"
            onClick={compose.trigger_file_select}
          >
            <PlusIcon aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{t("mail.add_file")}</span>
          </button>
        )}
        {total_bytes > 0 && <ComposeTotalSize total_bytes={total_bytes} />}
      </div>
    </>
  );
}

interface AttachmentListSimpleProps {
  attachments: Attachment[];
  attachments_scroll_ref: React.RefObject<HTMLDivElement>;
  remove_attachment: (id: string) => void;
  trigger_file_select: () => void;
  add_label: string;
  message_html?: string;
  listed?: Attachment[];
  add_files: (files: File[]) => Promise<number>;
  is_loading?: boolean;
}

export function AttachmentListSimple({
  attachments,
  listed = attachments,
  attachments_scroll_ref,
  remove_attachment,
  trigger_file_select,
  add_label,
  message_html,
  add_files,
  is_loading = false,
}: AttachmentListSimpleProps) {
  const { t } = use_i18n();
  const show_loading = use_delayed_flag(is_loading);
  const total_bytes = useMemo(
    () => compose_total_bytes(attachments, message_html),
    [attachments, message_html],
  );

  const drop_zone = <InlineImageDropZone add_files={add_files} />;

  if (attachments.length === 0 && total_bytes === 0 && !show_loading) {
    return drop_zone;
  }

  return (
    <>
      {drop_zone}
      <div
        ref={attachments_scroll_ref}
        className="border-t border-[var(--aster-floating-divider)] flex flex-col px-2 py-1.5 max-h-[140px] overflow-y-auto overscroll-contain"
      >
        {listed.map((attachment) => (
          <AttachmentRow
            key={attachment.id}
            attachment={attachment}
            on_remove={remove_attachment}
          />
        ))}
        {show_loading && (
          <AttachmentLoadingRow label={t("mail.attaching_original_files")} />
        )}
        <button
          className="flex items-center gap-2 px-2 py-1 text-[11px] text-txt-tertiary hover:text-txt-primary rounded-[var(--aster-radius-item)] bg-[var(--aster-field-bg)] hover:bg-[var(--aster-field-hover)] transition-colors mt-0.5"
          type="button"
          onClick={trigger_file_select}
        >
          <PlusIcon aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{add_label}</span>
        </button>
        {total_bytes > 0 && <ComposeTotalSize total_bytes={total_bytes} />}
      </div>
    </>
  );
}

interface ComposeErrorsProps {
  compose: UseComposeReturn;
}

export function ComposeErrors({ compose }: ComposeErrorsProps) {
  return (
    <>
      {compose.attachment_error && (
        <ComposeNotice
          message={compose.attachment_error}
          on_dismiss={() => compose.set_attachment_error(null)}
        />
      )}
    </>
  );
}

interface ComposeFileInputProps {
  compose: UseComposeReturn;
}

export function ComposeFileInput({ compose }: ComposeFileInputProps) {
  return (
    <input
      ref={compose.file_input_ref}
      multiple
      className="hidden"
      type="file"
      onChange={compose.handle_file_select}
    />
  );
}

interface ComposeFileInputSimpleProps {
  file_input_ref: React.RefObject<HTMLInputElement>;
  handle_file_select: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ComposeFileInputSimple({
  file_input_ref,
  handle_file_select,
}: ComposeFileInputSimpleProps) {
  return (
    <input
      ref={file_input_ref}
      multiple
      className="hidden"
      type="file"
      onChange={handle_file_select}
    />
  );
}

interface ComposeEditorProps {
  compose: UseComposeReturn;
  placeholder?: string;
}

export function ComposeEditor({ compose, placeholder }: ComposeEditorProps) {
  const { t } = use_i18n();
  const spellcheck = use_compose_spellcheck();
  const resolved_placeholder = placeholder || t("common.write_your_message");
  const scroll_container_ref = useRef<HTMLDivElement>(null);
  const flush_editor_input = compose.editor.flush_input;

  use_compose_readable_color(compose.message_textarea_ref);
  use_compose_image_hydration(compose.message_textarea_ref);

  useEffect(() => {
    return () => {
      flush_editor_input();
    };
  }, [flush_editor_input]);

  useEffect(() => {
    const el = compose.message_textarea_ref.current;

    if (el && compose.message && !el.innerHTML) {
      if (compose.editor.flush_input(el)) return;

      if (compose.is_plain_text_mode) {
        el.innerHTML = plain_text_to_editor_html(compose.message);

        return;
      }

      const safe = sanitize_html(
        compose.message,
        get_compose_sanitize_options(),
      );

      el.innerHTML = defer_compose_images(
        compose.contain_quoted_content(proxy_compose_image_sources(safe.html)),
      );
    }
  });

  const press_target_ref = useRef<EventTarget | null>(null);

  const remember_press_target = (e: React.PointerEvent<HTMLDivElement>) => {
    press_target_ref.current = e.target;
  };

  const focus_editor_at_click = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = compose.message_textarea_ref.current;
    const press_target = press_target_ref.current;

    press_target_ref.current = null;

    if (!el) return;

    const selection = window.getSelection();

    if (
      !should_place_caret_at_end({
        container: e.currentTarget,
        editor: el,
        press_target,
        click_target: e.target,
        selection,
      })
    ) {
      return;
    }

    el.focus();

    const range = document.createRange();

    range.selectNodeContents(el);
    range.collapse(false);
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  return (
    <div className="flex-1 overflow-hidden flex flex-col min-h-0">
      <div
        ref={scroll_container_ref}
        className="flex-1 overflow-auto px-4 pt-2 pb-2 cursor-text isolate [contain:paint]"
        style={{ position: "relative" }}
        onClick={focus_editor_at_click}
        onPointerDown={remember_press_target}
      >
        <div
          ref={compose.message_textarea_ref}
          contentEditable
          suppressContentEditableWarning
          aria-label={resolved_placeholder}
          aria-multiline="true"
          className="w-full h-full text-sm leading-relaxed border-none outline-none"
          spellCheck={spellcheck}
          data-compose-editor=""
          data-placeholder={resolved_placeholder}
          role="textbox"
          style={{
            minHeight: "100%",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
          onBlur={compose.editor.handle_input}
          onDragOver={compose.editor.handle_drag_over}
          onDrop={compose.editor.handle_drop}
          onInput={compose.handle_editor_input}
          onPaste={compose.handle_editor_paste}
        />
        <ImageResizeOverlay
          container_ref={scroll_container_ref}
          editor={compose.editor}
        />
      </div>
      <style>{`
        [contenteditable=true]:empty:before {
          content: attr(data-placeholder);
          color: var(--text-muted);
          pointer-events: none;
        }
        [contenteditable=true] img {
          cursor: pointer;
        }
        [contenteditable=true] img:hover {
          outline: 2px solid color-mix(in srgb, var(--accent-color, #3b82f6) 50%, transparent);
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}
