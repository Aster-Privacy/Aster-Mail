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
import { useMemo } from "react";
import { Button } from "@aster/ui";

import { copy_text_or_throw } from "@/utils/copy_text";
import {
  SandboxedEmailRenderer,
  dispatch_iframe_ready,
} from "@/components/email/sandboxed_email_renderer";
import { readable_fallback_text } from "@/components/email/message_body_fallback";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import {
  tokenize_html,
  TOKEN_COLORS,
} from "@/components/modals/view_source_modal";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";

interface ThreadMessageBodyProps {
  clean_body: string;
  viewing_source: boolean;
  wrap_source: boolean;
  set_wrap_source: (value: boolean) => void;
  is_plain_text: boolean;
  load_remote_content: boolean;
  sanitized_html: string;
  force_dark_mode?: boolean;
  disable_auto_dark_mode?: boolean;
  on_effective_dark_mode?: (dark: boolean) => void;
  body_background?: string;
  email_id?: string;
  preserve_formatting?: boolean;
  on_document_ready?: (
    body: HTMLElement,
    request_remeasure: () => void,
  ) => (() => void) | void;
}

interface ReadableBodyFallbackProps {
  clean_body: string;
  sanitized_html: string;
}

export function ReadableBodyFallback({
  clean_body,
  sanitized_html,
}: ReadableBodyFallbackProps): React.ReactElement {
  const text = useMemo(
    () =>
      readable_fallback_text(clean_body) ||
      readable_fallback_text(sanitized_html),
    [clean_body, sanitized_html],
  );

  return (
    <div
      data-selectable-region
      className="px-3 @md:px-4 py-4 text-sm leading-relaxed text-txt-primary whitespace-pre-wrap break-words"
      data-testid="readable-body-fallback"
      dir="auto"
    >
      {text}
    </div>
  );
}

export function ThreadMessageBody({
  clean_body,
  viewing_source,
  wrap_source,
  set_wrap_source,
  is_plain_text,
  load_remote_content,
  sanitized_html,
  force_dark_mode,
  disable_auto_dark_mode,
  on_effective_dark_mode,
  body_background,
  email_id,
  preserve_formatting,
  on_document_ready,
}: ThreadMessageBodyProps): React.ReactElement {
  const { t } = use_i18n();

  const source_lines = useMemo(() => clean_body.split("\n"), [clean_body]);
  const source_gutter_width = useMemo(
    () => source_lines.length.toString().length,
    [source_lines.length],
  );

  return (
    <div
      className={
        viewing_source
          ? "px-3 @md:px-4 pt-4 pb-2 bg-transparent"
          : "bg-transparent"
      }
    >
      {viewing_source ? (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-txt-muted">
              {t("mail.lines_count", { count: source_lines.length })}
            </span>
            <div className="flex-1" />
            <Button
              size="md"
              variant="depth"
              onClick={() => set_wrap_source(!wrap_source)}
            >
              {wrap_source ? t("common.unwrap") : t("common.wrap")}
            </Button>
            <Button
              size="md"
              variant="depth"
              onClick={() => {
                copy_text_or_throw(clean_body)
                  .then(() => {
                    show_toast(
                      t("common.source_copied_to_clipboard"),
                      "success",
                    );
                  })
                  .catch(() => show_toast(t("common.failed_to_copy"), "error"));
              }}
            >
              {t("common.copy_source")}
            </Button>
          </div>
          <div
            data-selectable-region
            className="rounded-lg overflow-auto max-h-[65vh] bg-surf-tertiary border border-edge-secondary"
            tabIndex={-1}
          >
            <table
              className="w-full border-collapse"
              style={{
                fontFamily:
                  "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
              }}
            >
              <tbody>
                {source_lines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-[var(--aster-hover)]">
                    <td
                      className="text-end select-none px-3 text-[12px] leading-relaxed align-top text-txt-muted opacity-50 border-e border-edge-secondary"
                      style={{
                        width: `${source_gutter_width + 2}ch`,
                        minWidth: `${source_gutter_width + 2}ch`,
                      }}
                    >
                      {idx + 1}
                    </td>
                    <td
                      className="text-[13px] leading-relaxed ps-4 pe-4 text-txt-secondary"
                      style={{
                        whiteSpace: wrap_source ? "pre-wrap" : "pre",
                        wordBreak: wrap_source ? "break-all" : "normal",
                      }}
                    >
                      {tokenize_html(line).map((token, tidx) => (
                        <span
                          key={tidx}
                          style={{ color: TOKEN_COLORS[token.type] }}
                        >
                          {token.value}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <ErrorBoundary
          key={email_id}
          fallback={
            <ReadableBodyFallback
              clean_body={clean_body}
              sanitized_html={sanitized_html}
            />
          }
          on_error={() => {
            if (email_id) dispatch_iframe_ready(email_id);
          }}
        >
          <SandboxedEmailRenderer
            body_background={body_background}
            disable_auto_dark_mode={disable_auto_dark_mode}
            on_effective_dark_mode={on_effective_dark_mode}
            email_id={email_id}
            force_dark_mode={force_dark_mode}
            is_plain_text={is_plain_text}
            load_remote_content={load_remote_content}
            on_document_ready={on_document_ready}
            preserve_formatting={preserve_formatting}
            sanitized_html={sanitized_html}
          />
        </ErrorBoundary>
      )}
    </div>
  );
}
