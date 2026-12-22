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
import type {
  ParsedEmail,
  ParseResult,
  ParseProgressCallback,
  ParseSkip,
} from "./types";
import type { PstMessageNode } from "./pst_library";

import { MAX_FILE_SIZE } from "./types";
import { secure_hex } from "./mime_utils";
import { PstReader } from "./pst_library";
import {
  pst_attachment_metadata,
  remember_pst_descriptor,
} from "./pst_attachments";

import { get_active_translations } from "@/lib/i18n/translations";
import { format_decimal } from "@/lib/utils";

const MAX_WARNINGS = 20;
const NON_MAIL_CLASSES =
  /^IPM\.(Appointment|Contact|DistList|Task|StickyNote|Activity)(\.|$)/i;

function convert_pst_message(
  msg: PstMessageNode,
  index: number,
  source_folder: string,
): ParsedEmail {
  const message_id =
    msg.internetMessageId ||
    `pst-import-${index}-${Date.now().toString(36)}-${secure_hex(4)}@astermail.local`;

  const from = msg.senderEmailAddress
    ? msg.senderName
      ? `${msg.senderName} <${msg.senderEmailAddress}>`
      : msg.senderEmailAddress
    : "unknown@unknown.com";

  const to: string[] = [];
  const cc: string[] = [];
  const bcc: string[] = [];

  if (msg.displayTo) {
    to.push(
      ...msg.displayTo
        .split(";")
        .map((e: string) => e.trim())
        .filter(Boolean),
    );
  }
  if (msg.displayCC) {
    cc.push(
      ...msg.displayCC
        .split(";")
        .map((e: string) => e.trim())
        .filter(Boolean),
    );
  }
  if (msg.displayBCC) {
    bcc.push(
      ...msg.displayBCC
        .split(";")
        .map((e: string) => e.trim())
        .filter(Boolean),
    );
  }

  const subject = msg.subject || "(No Subject)";
  const raw_date = msg.clientSubmitTime || msg.messageDeliveryTime;
  const candidate_date = raw_date
    ? raw_date instanceof Date
      ? raw_date
      : new Date(raw_date)
    : null;
  const date_inferred = !candidate_date || isNaN(candidate_date.getTime());
  const date = candidate_date && !date_inferred ? candidate_date : new Date();

  const html_body = msg.bodyHTML || null;
  const text_body = msg.body || null;

  return {
    message_id: message_id.replace(/[<>]/g, ""),
    from,
    to,
    cc,
    bcc,
    subject,
    date,
    date_inferred,
    html_body,
    text_body,
    attachments: [],
    raw_headers: {},
    source_folder: source_folder || undefined,
  };
}

export async function parse_pst_file(
  file: File,
  on_progress?: ParseProgressCallback,
): Promise<ParseResult> {
  if (file.size > MAX_FILE_SIZE) {
    return {
      emails: [],
      errors: [
        get_active_translations()
          .errors.file_too_large.replace(
            "{{size}}",
            format_decimal(file.size / 1024 / 1024, 1),
          )
          .replace("{{limit}}", "500"),
      ],
      warnings: [],
    };
  }

  try {
    const reader = await PstReader.open(await file.arrayBuffer());
    const translations = get_active_translations();
    const emails: ParsedEmail[] = [];
    const errors: string[] = [];
    const warnings: string[] = [];
    const skipped: ParseSkip[] = [];
    let processed = 0;
    let total_estimate = 100;
    let current_folder: string | null = null;

    const record_damage = (error: unknown) => {
      const warning = translations.errors.failed_parse_pst.replace(
        "{{error}}",
        error instanceof Error
          ? error.message
          : translations.errors.unknown_error,
      );

      if (warnings.length < MAX_WARNINGS && !warnings.includes(warning)) {
        warnings.push(warning);
      }
      skipped.push({ message_number: processed + 1, reason: "parse_failed" });
    };

    for (const entry of reader.entries()) {
      if (entry.kind === "damaged") {
        record_damage(entry.error);
      } else {
        const { message, path, expected } = entry;

        if (path !== current_folder) {
          current_folder = path;
          total_estimate = Math.max(total_estimate, processed + expected * 2);
        }

        try {
          const is_mail = !NON_MAIL_CLASSES.test(
            reader.step(() => message.messageClass ?? ""),
          );

          if (is_mail) {
            const parsed = reader.step(() =>
              convert_pst_message(message, processed, path),
            );

            try {
              parsed.attachments = pst_attachment_metadata(reader, message);
            } catch {
              parsed.attachments = [];
            }
            remember_pst_descriptor(
              parsed,
              message.descriptorNodeId?.toNumber(),
            );
            emails.push(parsed);
          }
        } catch (error) {
          record_damage(error);
        }
      }

      processed++;
      if (on_progress && processed % 10 === 0) {
        on_progress({
          current: processed,
          total: total_estimate,
          percentage: Math.min(
            95,
            Math.round((processed / total_estimate) * 100),
          ),
        });
      }
    }

    if (on_progress) {
      on_progress({ current: processed, total: processed, percentage: 100 });
    }

    if (emails.length === 0) {
      errors.push(get_active_translations().errors.no_emails_in_pst);
    }

    return { emails, errors, warnings, skipped };
  } catch (err) {
    const error_message =
      err instanceof Error
        ? err.message
        : get_active_translations().errors.unknown_error;

    if (
      error_message.includes("Buffer") ||
      error_message.includes("not defined")
    ) {
      return {
        emails: [],
        errors: [get_active_translations().errors.pst_conversion_required],
        warnings: [],
      };
    }

    return {
      emails: [],
      errors: [
        get_active_translations().errors.failed_parse_pst_file.replace(
          "{{error}}",
          error_message,
        ),
      ],
      warnings: [],
    };
  }
}
