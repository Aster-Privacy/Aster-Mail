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
import type { ParsedEmail, ParseResult } from "./types";
import type { MultipartOptions } from "./mime_utils";

import { MAX_SINGLE_EMAIL_SIZE, size_limit_mb } from "./types";
import {
  split_header_body,
  parse_message_headers,
  parse_address_list,
  extract_boundary,
  decode_body,
  decode_text_part,
  parse_multipart,
  build_attachment,
  generate_message_id,
  bytes_to_binary_string,
} from "./mime_utils";

import { get_active_translations } from "@/lib/i18n/translations";
import { format_decimal } from "@/lib/utils";

export function strip_emlx_wrapper(raw: string): string {
  const match = raw.match(/^(\d{1,12})\r?\n/);

  if (!match) return raw;

  const declared_length = Number(match[1]);
  const body_start = match[0].length;

  if (!Number.isFinite(declared_length) || declared_length <= 0) return raw;

  return raw.slice(body_start, body_start + declared_length);
}

export function parse_eml(
  raw: string,
  options: MultipartOptions = {},
): ParsedEmail {
  const { headers: headers_raw, body } = split_header_body(raw);
  const { headers, encoded_labels } = parse_message_headers(headers_raw);

  const message_id =
    headers["message-id"]?.replace(/[<>]/g, "") || generate_message_id();

  const from = headers["from"] || "";
  const to = parse_address_list(headers["to"] || "");
  const cc = parse_address_list(headers["cc"] || "");
  const bcc = parse_address_list(headers["bcc"] || "");
  const subject = headers["subject"] || "";

  let date: Date;
  let date_inferred = false;
  const date_header = headers["date"];

  if (date_header) {
    const parsed_date = new Date(date_header);

    if (isNaN(parsed_date.getTime())) {
      date = new Date();
      date_inferred = true;
    } else {
      date = parsed_date;
    }
  } else {
    date = new Date();
    date_inferred = true;
  }

  const content_type = headers["content-type"] || "text/plain";
  const mime_type = content_type.split(";")[0].trim().toLowerCase();
  const encoding = headers["content-transfer-encoding"];

  let html_body: string | null = null;
  let text_body: string | null = null;
  let attachments: ParsedEmail["attachments"] = [];

  const charset_match = content_type.match(/charset=["']?([^"';\s]+)["']?/i);
  const charset = charset_match ? charset_match[1] : undefined;

  if (mime_type.startsWith("multipart/")) {
    const boundary = extract_boundary(content_type);

    if (boundary) {
      const parsed = parse_multipart(
        body,
        boundary,
        options,
        undefined,
        content_type,
      );

      html_body = parsed.html;
      text_body = parsed.text;
      attachments = parsed.attachments;
    }
  } else if (mime_type === "text/html") {
    html_body = decode_body(body, encoding, charset);
  } else if (
    mime_type.includes("/") &&
    !mime_type.startsWith("text/") &&
    body.trim()
  ) {
    attachments = [
      build_attachment(
        headers,
        content_type,
        headers["content-disposition"] || "",
        body,
        encoding,
        options,
      ),
    ];
  } else {
    text_body = decode_text_part(body, encoding, content_type);
  }

  return {
    message_id,
    from,
    to,
    cc,
    bcc,
    subject,
    date,
    date_inferred,
    html_body,
    text_body,
    attachments,
    raw_headers: headers,
    ...(encoded_labels ? { encoded_labels } : {}),
  };
}

function utf16_to_binary_string(
  bytes: Uint8Array,
  little_endian: boolean,
): string {
  const units = new Array<string>();
  const pieces: string[] = [];

  for (let i = 0; i + 1 < bytes.length; i += 2) {
    const unit = little_endian
      ? bytes[i] | (bytes[i + 1] << 8)
      : (bytes[i] << 8) | bytes[i + 1];

    units.push(String.fromCharCode(unit));
    if (units.length >= 0x8000) {
      pieces.push(units.join(""));
      units.length = 0;
    }
  }
  pieces.push(units.join(""));

  return bytes_to_binary_string(new TextEncoder().encode(pieces.join("")));
}

function looks_like_bomless_utf16(bytes: Uint8Array): "le" | "be" | null {
  if (bytes.length < 8) return null;

  let le_hits = 0;
  let be_hits = 0;
  const pairs = Math.min(64, Math.floor(bytes.length / 2));

  for (let i = 0; i < pairs * 2; i += 2) {
    if (bytes[i] !== 0 && bytes[i + 1] === 0) le_hits++;
    if (bytes[i] === 0 && bytes[i + 1] !== 0) be_hits++;
  }

  if (le_hits >= pairs * 0.9) return "le";
  if (be_hits >= pairs * 0.9) return "be";

  return null;
}

export function decode_eml_bytes(bytes: Uint8Array): string {
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return utf16_to_binary_string(bytes.subarray(2), true);
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return utf16_to_binary_string(bytes.subarray(2), false);
  }
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xef &&
    bytes[1] === 0xbb &&
    bytes[2] === 0xbf
  ) {
    return bytes_to_binary_string(bytes.subarray(3));
  }

  const bomless = looks_like_bomless_utf16(bytes);

  if (bomless) return utf16_to_binary_string(bytes, bomless === "le");

  return bytes_to_binary_string(bytes);
}

const UNREADABLE_HEADER_SAMPLE = 2048;

export function has_unreadable_headers(raw: string): boolean {
  return raw.slice(0, UNREADABLE_HEADER_SAMPLE).includes("\u0000");
}

export async function read_eml_text(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const decoded = decode_eml_bytes(new Uint8Array(buffer));

  return file.name.toLowerCase().endsWith(".emlx")
    ? strip_emlx_wrapper(decoded)
    : decoded;
}

export async function parse_eml_file(file: File): Promise<ParseResult> {
  if (file.size > MAX_SINGLE_EMAIL_SIZE) {
    return {
      emails: [],
      errors: [
        get_active_translations()
          .errors.file_too_large.replace(
            "{{size}}",
            format_decimal(file.size / 1024 / 1024, 1),
          )
          .replace("{{limit}}", size_limit_mb(MAX_SINGLE_EMAIL_SIZE)),
      ],
      warnings: [],
      skipped: [{ reason: "too_large" }],
    };
  }

  try {
    const raw = await read_eml_text(file);
    const email = parse_eml(raw);

    if (!email.from.trim() && has_unreadable_headers(raw)) {
      return {
        emails: [],
        errors: [],
        warnings: [],
        skipped: [{ reason: "unreadable_encoding" }],
      };
    }

    return { emails: [email], errors: [], warnings: [] };
  } catch (err) {
    return {
      emails: [],
      errors: [
        get_active_translations().errors.failed_parse_eml.replace(
          "{{error}}",
          err instanceof Error
            ? err.message
            : get_active_translations().errors.unknown_error,
        ),
      ],
      warnings: [],
      skipped: [{ reason: "parse_failed" }],
    };
  }
}
