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
import type { ParsedEmail, ParseResult, ParseProgressCallback } from "./types";

import { MAX_FILE_SIZE, MAX_SINGLE_EMAIL_SIZE, size_limit_mb } from "./types";
import { parse_eml } from "./eml_parser";
import {
  split_header_body,
  parse_message_headers,
  generate_message_id,
  bytes_to_binary_string,
  trim_ascii_whitespace,
  has_calendar_part,
  may_carry_attachments,
} from "./mime_utils";

import { get_active_translations } from "@/lib/i18n/translations";
import { format_decimal } from "@/lib/utils";

const READ_CHUNK_BYTES = 8 * 1024 * 1024;
const MAX_SEPARATOR_TAIL = 64 * 1024;

const SUMMARY_HEADER_KEYS = [
  "in-reply-to",
  "references",
  "x-gmail-labels",
  "x-keywords",
];

function detach_string(value: string): string {
  return JSON.parse(JSON.stringify(value)) as string;
}

function clean_segment(segment: string): string {
  return trim_ascii_whitespace(segment).replace(/^>(>*From )/gm, "$1");
}

export interface MboxSeparator {
  index: number;
  end: number;
}

const SEPARATOR_PREFIX = "From ";

function is_line_terminator(code: number): boolean {
  return code === 0x0a || code === 0x0d || code === 0x2028 || code === 0x2029;
}

function is_header_name_char(code: number): boolean {
  return code >= 0x21 && code <= 0x7e && code !== 0x3a;
}

function first_break_from(text: string, start: number): number {
  for (let index = start; index < text.length; index += 1) {
    const code = text.charCodeAt(index);

    if (code === 0x0a || code === 0x0d) return index;
  }

  return text.length;
}

function starts_header_line(text: string, start: number): boolean {
  let index = start;

  while (index < text.length && is_header_name_char(text.charCodeAt(index))) {
    index += 1;
  }

  return index > start && text.charCodeAt(index) === 0x3a;
}

export function find_mbox_separator(
  text: string,
  from: number,
): MboxSeparator | null {
  let line_break = -1;
  let checked_end = -1;
  let header_follows = false;
  let candidate = text.indexOf(SEPARATOR_PREFIX, from);

  while (candidate >= 0) {
    const at_line_start =
      candidate === 0 || is_line_terminator(text.charCodeAt(candidate - 1));
    const content_start = candidate + SEPARATOR_PREFIX.length;

    if (at_line_start) {
      if (line_break < content_start) {
        line_break = first_break_from(text, content_start);
      }
      if (line_break === text.length) return null;

      let end = -1;

      if (line_break > content_start) {
        if (text.charCodeAt(line_break) === 0x0a) {
          end = line_break + 1;
        } else if (text.charCodeAt(line_break + 1) === 0x0a) {
          end = line_break + 2;
        }
      }

      if (end >= 0 && end !== checked_end) {
        checked_end = end;
        header_follows = starts_header_line(text, end);
      }
      if (end >= 0 && header_follows) {
        return { index: candidate, end };
      }
    }

    candidate = text.indexOf(SEPARATOR_PREFIX, candidate + 1);
  }

  return null;
}

function retained_tail(pending: string): string {
  const last_break = pending.lastIndexOf("\n");
  const tail_start =
    last_break < 0 ? 0 : pending.lastIndexOf("\n", last_break - 1) + 1;

  if (pending.length - tail_start > MAX_SEPARATOR_TAIL) return "x";

  return pending.slice(tail_start);
}

export async function* iterate_mbox_segments(
  file: File,
  on_bytes_read?: (bytes_read: number) => void,
): AsyncGenerator<string> {
  let pending = "";
  let body_start = 0;
  let saw_separator = false;
  let saw_from_header = false;
  let oversized_prefix: string | null = null;

  for (let offset = 0; offset < file.size; offset += READ_CHUNK_BYTES) {
    const slice = file.slice(
      offset,
      Math.min(offset + READ_CHUNK_BYTES, file.size),
    );

    pending += bytes_to_binary_string(
      new Uint8Array(await slice.arrayBuffer()),
    );

    const segments: string[] = [];

    let match;

    while ((match = find_mbox_separator(pending, body_start)) !== null) {
      if (saw_separator) {
        segments.push(
          oversized_prefix ??
            clean_segment(pending.slice(body_start, match.index)),
        );
      }

      oversized_prefix = null;
      saw_separator = true;
      body_start = match.end;
    }

    if (body_start > 0) {
      pending = pending.slice(body_start);
      body_start = 0;
    }

    if (pending.length > MAX_SINGLE_EMAIL_SIZE + MAX_SEPARATOR_TAIL) {
      if (!saw_separator && /^From:/im.test(pending)) saw_from_header = true;
      oversized_prefix ??= pending.slice(0, MAX_SINGLE_EMAIL_SIZE + 1);
      pending = retained_tail(pending);
    }

    for (const segment of segments) {
      yield segment;
    }

    on_bytes_read?.(Math.min(offset + READ_CHUNK_BYTES, file.size));
  }

  if (saw_separator || saw_from_header || /^From:/im.test(pending)) {
    yield oversized_prefix ?? clean_segment(pending);
  }
}

export function parse_mbox_header_summary(raw_email: string): ParsedEmail {
  const { headers: header_block, body } = split_header_body(raw_email);
  const { headers, encoded_labels } = parse_message_headers(header_block);
  const content_type = headers["content-type"];
  const raw_headers: Record<string, string> = {};

  for (const key of SUMMARY_HEADER_KEYS) {
    if (headers[key]) raw_headers[key] = detach_string(headers[key]);
  }

  return {
    message_id: detach_string(
      headers["message-id"]?.replace(/[<>]/g, "") || generate_message_id(),
    ),
    from: detach_string(headers["from"] || ""),
    to: [],
    cc: [],
    bcc: [],
    subject: detach_string(headers["subject"] || ""),
    date: new Date(0),
    date_inferred: true,
    html_body: null,
    text_body: null,
    attachments: [],
    attachment_hint:
      may_carry_attachments(content_type) ||
      (/^\s*multipart\/alternative\b/i.test(content_type ?? "") &&
        has_calendar_part(body)),
    raw_headers,
    ...(encoded_labels
      ? { encoded_labels: detach_string(encoded_labels) }
      : {}),
  };
}

export async function parse_mbox_file(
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
          .replace("{{limit}}", size_limit_mb(MAX_FILE_SIZE)),
      ],
      warnings: [],
    };
  }

  const emails: ParsedEmail[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];

  let count = 0;
  let reported_count = 0;

  const report = (bytes_read: number): void => {
    if (!on_progress || count === reported_count) return;

    reported_count = count;

    const fraction = file.size > 0 ? bytes_read / file.size : 1;
    const estimated =
      fraction > 0 ? Math.max(count, Math.round(count / fraction)) : count;

    on_progress({
      current: count,
      total: estimated,
      percentage: Math.min(100, Math.round(fraction * 100)),
    });
  };

  for await (const raw_email of iterate_mbox_segments(file, report)) {
    count++;

    if (raw_email.length > MAX_SINGLE_EMAIL_SIZE) {
      warnings.push(
        get_active_translations()
          .errors.email_skipped_size.replace("{{number}}", String(count))
          .replace("{{limit}}", size_limit_mb(MAX_SINGLE_EMAIL_SIZE)),
      );
      continue;
    }

    if (raw_email.length === 0) continue;

    try {
      emails.push(parse_eml(raw_email));
    } catch (err) {
      const error_msg =
        err instanceof Error
          ? err.message
          : get_active_translations().errors.unknown_error;
      const number = count;

      errors.push(
        get_active_translations()
          .errors.failed_parse_email.replace("{{number}}", () => String(number))
          .replace("{{error}}", () => error_msg),
      );
    }
  }

  if (count === 0) {
    return {
      emails: [],
      errors: [get_active_translations().errors.no_emails_in_mbox],
      warnings: [],
    };
  }

  if (on_progress) {
    on_progress({ current: count, total: count, percentage: 100 });
  }

  return { emails, errors, warnings };
}
