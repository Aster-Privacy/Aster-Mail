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
export type {
  ParsedAttachment,
  ParsedEmail,
  ParseProgress,
  ParseProgressCallback,
  ParseResult,
} from "./types";

export { parse_eml, parse_eml_file } from "./eml_parser";
export {
  parse_mbox_file,
  iterate_mbox_segments,
  parse_mbox_header_summary,
} from "./mbox_parser";
export { parse_csv_file } from "./csv_parser";
export { parse_pst_file } from "./pst_parser";
export { extract_email_address } from "./mime_utils";

import type {
  ImportSkipReason,
  ParsedEmail,
  ParseResult,
  ParseProgressCallback,
  ParseSkip,
} from "./types";

import { parse_mbox_file } from "./mbox_parser";
import { decode_eml_bytes, parse_eml_file } from "./eml_parser";
import { parse_csv_file } from "./csv_parser";
import { parse_pst_file } from "./pst_parser";
import { compute_import_dedupe_hash } from "./dedupe_hash";

import { get_active_translations } from "@/lib/i18n/translations";

const REJECTED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".bmp",
  ".webp",
  ".svg",
  ".mp3",
  ".mp4",
  ".avi",
  ".mov",
  ".mkv",
  ".wav",
  ".flac",
  ".zip",
  ".tar",
  ".gz",
  ".rar",
  ".7z",
  ".exe",
  ".dll",
  ".bin",
  ".iso",
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
]);

async function read_file_start(file: File, bytes: number): Promise<string> {
  const slice = file.slice(0, bytes);

  try {
    return decode_eml_bytes(new Uint8Array(await slice.arrayBuffer()));
  } catch {
    return "";
  }
}

function file_extension(file: File): string {
  return file.name.toLowerCase().replace(/^.*(\.[^.]+)$/, "$1");
}

export async function is_eml_import_file(file: File): Promise<boolean> {
  if (REJECTED_EXTENSIONS.has(file_extension(file))) return false;

  return (await detect_file_format(file)) === "eml";
}

export async function is_mbox_import_file(file: File): Promise<boolean> {
  if (REJECTED_EXTENSIONS.has(file_extension(file))) return false;

  return (await detect_file_format(file)) === "mbox";
}

export async function is_pst_import_file(file: File): Promise<boolean> {
  if (REJECTED_EXTENSIONS.has(file_extension(file))) return false;

  return (await detect_file_format(file)) === "pst";
}

async function detect_file_format(
  file: File,
): Promise<"mbox" | "eml" | "csv" | "pst" | "unknown"> {
  const filename = file.name.toLowerCase();

  if (filename.endsWith(".mbox") || filename.endsWith(".mbx")) return "mbox";
  if (filename.endsWith(".eml") || filename.endsWith(".emlx")) return "eml";
  if (filename.endsWith(".csv") || filename.endsWith(".tsv")) return "csv";
  if (filename.endsWith(".pst") || filename.endsWith(".ost")) return "pst";

  let content_start = await read_file_start(file, 500);

  const looks_mbox = (text: string): boolean => {
    const lines = text.split(/\r?\n/);

    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed.length === 0) continue;
      if (trimmed.startsWith("#")) continue;
      if (line.startsWith("From ")) return true;

      return false;
    }

    return false;
  };

  if (looks_mbox(content_start) || /^From [^\r\n]+\r?\n/m.test(content_start)) {
    return "mbox";
  }

  if (
    content_start.includes("Message-ID:") ||
    content_start.includes("From:") ||
    content_start.includes("MIME-Version:")
  ) {
    return "eml";
  }

  content_start = await read_file_start(file, 4096);

  if (looks_mbox(content_start) || /^From [^\r\n]+\r?\n/m.test(content_start)) {
    return "mbox";
  }

  if (
    content_start.includes("Message-ID:") ||
    content_start.includes("From:") ||
    content_start.includes("MIME-Version:")
  ) {
    return "eml";
  }

  const first_line = content_start.split(/\r?\n/)[0] || "";
  const comma_count = (first_line.match(/,/g) || []).length;

  if (comma_count >= 2 && first_line.length < 500) {
    const lower = first_line.toLowerCase();

    if (
      lower.includes("from") ||
      lower.includes("to") ||
      lower.includes("subject") ||
      lower.includes("email")
    ) {
      return "csv";
    }
  }

  return "unknown";
}

export function invalid_email_reason(
  email: ParsedEmail,
): ImportSkipReason | null {
  const has_from = email.from.trim().length > 0;
  const has_text = (email.text_body ?? "").trim().length > 0;
  const has_html = (email.html_body ?? "").trim().length > 0;
  const has_body = has_text || has_html;
  const has_subject = email.subject.trim().length > 0;
  const has_attachments = email.attachments.length > 0;

  if (!has_from) return "missing_sender";
  if (!has_body && !has_subject && !has_attachments) return "empty_message";

  return null;
}

export function is_valid_email(email: ParsedEmail): boolean {
  return invalid_email_reason(email) === null;
}

function filter_valid_emails(result: ParseResult): ParseResult {
  const valid: ParsedEmail[] = [];
  const skipped_entries: ParseSkip[] = [...(result.skipped ?? [])];
  const numbered = result.emails.length > 1;
  let skipped = 0;

  result.emails.forEach((email, index) => {
    const reason = invalid_email_reason(email);

    if (reason === null) {
      valid.push(email);

      return;
    }
    skipped++;
    skipped_entries.push(
      numbered ? { message_number: index + 1, reason } : { reason },
    );
  });

  const warnings = [...result.warnings];

  if (skipped > 0 && valid.length === 0 && result.emails.length > 0) {
    warnings.push(
      get_active_translations().errors.all_emails_rejected.replace(
        "{{count}}",
        String(skipped),
      ),
    );
  } else if (skipped > 0) {
    warnings.push(
      get_active_translations().errors.emails_skipped_invalid.replace(
        "{{count}}",
        String(skipped),
      ),
    );
  }

  return {
    emails: valid,
    errors: result.errors,
    warnings,
    skipped: skipped_entries,
  };
}

export async function parse_import_file(
  file: File,
  on_progress?: ParseProgressCallback,
): Promise<ParseResult> {
  if (REJECTED_EXTENSIONS.has(file_extension(file))) {
    return {
      emails: [],
      errors: [
        get_active_translations().errors.unrecognized_format.replace(
          "{{name}}",
          file.name,
        ),
      ],
      warnings: [],
      skipped: [{ reason: "unrecognized_format" }],
    };
  }

  const format = await detect_file_format(file);

  let result: ParseResult;

  switch (format) {
    case "mbox":
      result = await parse_mbox_file(file, on_progress);
      break;
    case "eml":
      result = await parse_eml_file(file);
      break;
    case "csv":
      result = await parse_csv_file(file, on_progress);
      break;
    case "pst":
      result = await parse_pst_file(file, on_progress);
      break;
    default:
      return {
        emails: [],
        errors: [
          get_active_translations().errors.unrecognized_format.replace(
            "{{name}}",
            file.name,
          ),
        ],
        warnings: [],
        skipped: [{ reason: "unrecognized_format" }],
      };
  }

  return filter_valid_emails(result);
}

export async function compute_message_id_hash(
  message_id: string,
  identity_key: string,
): Promise<string> {
  return compute_import_dedupe_hash(identity_key, "message_id", message_id);
}

export function extract_sender_name(from: string): string {
  if (!from) return "";
  const match = from.match(/^([^<]+)</);

  if (match) return match[1].trim().replace(/["']/g, "");
  const email_match = from.match(/[\w.+-]+@[\w.-]+\.\w+/);

  if (email_match) {
    const parts = email_match[0].split("@");

    return parts[0].replace(/[._]/g, " ");
  }

  return from;
}
