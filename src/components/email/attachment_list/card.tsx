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
import type {} from "@/lib/i18n/types";

import { LockClosedIcon, ArrowDownTrayIcon } from "@heroicons/react/24/solid";

import { DecryptedAttachmentInfo } from "./types";

import { TruncatedName } from "@/components/common/truncated_name";
import { FileKindIcon } from "@/components/common/file_kind_icon";
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { format_bytes } from "@/lib/utils";
import {
  get_type_label,
  is_previewable_image,
  is_previewable_pdf,
} from "@/lib/attachment_utils";

interface AttachmentCardProps {
  att: DecryptedAttachmentInfo;
  is_downloading: boolean;
  is_password_protected?: boolean;
  is_unverified?: boolean;
  on_click: () => void;
  on_download: (e: React.MouseEvent) => void;
}

function has_attachment_preview(att: DecryptedAttachmentInfo): boolean {
  return (
    !!att.preview_url &&
    (is_previewable_image(att.content_type) ||
      is_previewable_pdf(att.content_type, att.filename))
  );
}

function DownloadButton({
  filename,
  is_downloading,
  on_download,
}: {
  filename: string;
  is_downloading: boolean;
  on_download: (e: React.MouseEvent) => void;
}) {
  const { t } = use_i18n();
  const label = t("mail.download_file_named", { filename });

  return (
    <button
      aria-busy={is_downloading}
      aria-label={label}
      className="message_attachment_download flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-txt-secondary hover:text-txt-primary transition-colors"
      disabled={is_downloading}
      title={label}
      type="button"
      onClick={on_download}
    >
      {is_downloading ? (
        <Spinner className="w-4 h-4" />
      ) : (
        <ArrowDownTrayIcon aria-hidden="true" className="w-4 h-4" />
      )}
    </button>
  );
}

function FileMeta({ att }: { att: DecryptedAttachmentInfo }) {
  return (
    <div className="mt-0.5 min-w-0 truncate text-[11px] leading-4 text-txt-muted tabular-nums">
      {get_type_label(att.content_type, att.filename)}
      {", "}
      {format_bytes(att.size_bytes)}
    </div>
  );
}

export function AttachmentCard({
  att,
  is_downloading,
  is_password_protected = false,
  is_unverified = false,
  on_click,
  on_download,
}: AttachmentCardProps) {
  const { t } = use_i18n();
  const is_pdf = is_previewable_pdf(att.content_type, att.filename);
  const has_preview = has_attachment_preview(att);
  const open_file = () => {
    if (!is_downloading) on_click();
  };

  return (
    <div
      className="message_attachment_card relative w-full max-w-[260px] rounded-xl overflow-hidden cursor-pointer select-none"
      style={{ opacity: is_downloading ? 0.5 : 1 }}
      onClick={open_file}
    >
      <div className="message_attachment_well relative flex w-full h-[136px] items-center justify-center overflow-hidden">
        {has_preview ? (
          <img
            alt={att.filename}
            className={`w-full h-full object-cover ${is_pdf ? "object-top" : ""}`}
            draggable={false}
            src={att.preview_url}
          />
        ) : (
          <FileKindIcon
            className="h-12 w-12"
            content_type={att.content_type}
            filename={att.filename}
          />
        )}
      </div>
      <div className="flex items-center gap-2.5 ps-3 pe-2 py-2.5">
        <button
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-md text-start"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            open_file();
          }}
        >
          {has_preview && (
            <FileKindIcon
              className="h-5 w-5"
              content_type={att.content_type}
              filename={att.filename}
            />
          )}
          <div className="min-w-0 flex-1">
            <TruncatedName
              className="text-[13px] font-medium leading-[18px] text-txt-primary"
              name={att.filename}
            />
            <div className="flex min-w-0 items-center">
              {is_pdf && is_password_protected ? (
                <div
                  className="mt-0.5 flex min-w-0 items-center gap-1 text-[11px] leading-4 text-txt-muted"
                  data-testid="attachment-password-protected"
                >
                  <LockClosedIcon
                    aria-hidden="true"
                    className="h-3 w-3 flex-shrink-0"
                  />
                  <span className="truncate">
                    {t("mail.pdf_password_protected")}
                  </span>
                </div>
              ) : (
                <FileMeta att={att} />
              )}
              {is_unverified && (
                <span
                  className="mt-0.5 flex-shrink-0 whitespace-pre text-[11px] leading-4 text-txt-muted"
                  data-testid="attachment_unverified"
                  title={t("common.file_unverified_desc")}
                >
                  {`, ${t("mail.email_auth_unverified")}`}
                </span>
              )}
            </div>
          </div>
        </button>
        <DownloadButton
          filename={att.filename}
          is_downloading={is_downloading}
          on_download={on_download}
        />
      </div>
    </div>
  );
}

export function AttachmentGrid({
  attachments,
  render_card,
}: {
  attachments: DecryptedAttachmentInfo[];
  render_card: (att: DecryptedAttachmentInfo) => React.ReactNode;
}) {
  return (
    <div className="message_attachment_grid">
      {attachments.map(render_card)}
    </div>
  );
}
