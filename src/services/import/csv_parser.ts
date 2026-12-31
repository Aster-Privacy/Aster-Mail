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
  CsvRow,
} from "./types";

import { MAX_FILE_SIZE, size_limit_mb } from "./types";
import { secure_hex } from "./mime_utils";

import { get_active_translations } from "@/lib/i18n/translations";
import { format_decimal } from "@/lib/utils";

function detect_delimiter(content: string): string {
  const break_index = [content.indexOf("\r"), content.indexOf("\n")].filter(
    (value) => value !== -1,
  );
  const newline = break_index.length > 0 ? Math.min(...break_index) : -1;
  const header = newline === -1 ? content : content.slice(0, newline);
  let tabs = 0;
  let commas = 0;
  let in_quotes = false;

  for (let i = 0; i < header.length; i++) {
    const char = header[i];

    if (char === '"') {
      if (in_quotes && header[i + 1] === '"') {
        i++;

        continue;
      }
      in_quotes = !in_quotes;

      continue;
    }
    if (in_quotes) continue;
    if (char === "\t") tabs++;
    else if (char === ",") commas++;
  }

  return tabs > commas ? "\t" : ",";
}

function parse_csv_records(content: string, delimiter: string): string[][] {
  const records: string[][] = [];
  let record: string[] = [];
  let current = "";
  let in_quotes = false;
  let field_started = false;
  let field_quoted = false;

  const push_field = () => {
    record.push(field_quoted ? current : current.trim());
    current = "";
    field_started = false;
    field_quoted = false;
  };

  const push_record = () => {
    push_field();
    records.push(record);
    record = [];
  };

  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    const next_char = content[i + 1];

    if (in_quotes) {
      if (char === '"') {
        if (next_char === '"') {
          current += '"';
          i++;
        } else {
          in_quotes = false;
        }
      } else {
        current += char;
      }

      continue;
    }

    if (char === '"' && !field_started) {
      in_quotes = true;
      field_started = true;
      field_quoted = true;
    } else if (char === delimiter) {
      push_field();
    } else if (char === "\r") {
      if (next_char === "\n") i++;
      push_record();
    } else if (char === "\n") {
      push_record();
    } else {
      field_started = true;
      current += char;
    }
  }

  if (current.length > 0 || record.length > 0 || field_started) {
    push_record();
  }

  return records.filter((r) => r.some((field) => field.trim().length > 0));
}

function normalize_header(header: string): string {
  return header
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function parse_csv(raw_content: string): CsvRow[] {
  const content =
    raw_content.charCodeAt(0) === 0xfeff ? raw_content.slice(1) : raw_content;
  const records = parse_csv_records(content, detect_delimiter(content));

  if (records.length < 2) return [];

  const headers = records[0].map(normalize_header);
  const rows: CsvRow[] = [];

  for (let i = 1; i < records.length; i++) {
    const values = records[i];
    const row: CsvRow = {};

    headers.forEach((header, index) => {
      row[header] = values[index] || "";
    });
    rows.push(row);
  }

  return rows;
}

const UNRELATED_HEADER =
  /\b(id|type|size|format|name|reply|blind|b?cc recipients?)\b/;

function match_columns(keys: string[], candidates: string[]): string[] {
  const matches: string[] = [];

  for (const candidate of candidates) {
    const exact = keys.filter(
      (key) => key.replace(/ /g, "") === candidate.replace(/ /g, ""),
    );
    const partial = keys.filter(
      (key) =>
        ` ${key} `.includes(` ${candidate} `) && !UNRELATED_HEADER.test(key),
    );

    matches.push(...exact, ...(matches.length === 0 ? partial : []));
  }

  return matches;
}

type ColumnFinder = (row: CsvRow, ...candidates: string[]) => string;

function column_finder(keys: string[]): ColumnFinder {
  const matched = new Map<string, string[]>();

  return (row, ...candidates) => {
    const slot = candidates.join("|");
    let columns = matched.get(slot);

    if (!columns) {
      columns = match_columns(keys, candidates);
      matched.set(slot, columns);
    }

    return columns.map((key) => row[key]).find(Boolean) ?? "";
  };
}

function format_address(raw_name: string, address: string): string {
  const name = raw_name.replace(/[<>\s]+/g, " ").trim();

  if (!address.includes("@")) return name || address;
  if (!name || name.includes("@") || address.includes("<")) return address;

  return `${name} <${address}>`;
}

function format_address_list(names: string, addresses: string): string[] {
  const name_list = names.split(";").map((name) => name.trim());

  if (!addresses) return name_list.filter(Boolean);

  const address_list = addresses.split(/[,;]/).map((e) => e.trim());
  const aligned = name_list.length === address_list.length;

  return address_list
    .map((address, i) => format_address(aligned ? name_list[i] : "", address))
    .filter(Boolean);
}

function csv_row_to_email(
  row: CsvRow,
  index: number,
  find_column: ColumnFinder,
): ParsedEmail | null {
  const from = format_address(
    find_column(row, "from name", "sender name").trim(),
    find_column(
      row,
      "from address",
      "from email",
      "from email address",
      "email from",
      "from",
      "sender address",
      "sender email",
      "sender",
    ).trim(),
  );
  const to = format_address_list(
    find_column(row, "to name", "recipient name"),
    find_column(
      row,
      "to address",
      "to email",
      "to email address",
      "email to",
      "to",
      "recipient address",
      "recipient email",
      "recipient",
      "recipients",
    ),
  );
  const subject =
    find_column(row, "subject", "email subject", "subject line", "title") ||
    "(No Subject)";
  const body = find_column(
    row,
    "body",
    "email body",
    "message body",
    "content",
    "message",
    "text",
    "html body",
    "body html",
    "text body",
    "body text",
    "body plain",
    "plain text",
    "html",
  );
  const date_str = find_column(
    row,
    "date",
    "datetime",
    "date sent",
    "sent date",
    "sent",
    "sent at",
    "sent date time",
    "mail date",
    "date received",
    "received date",
    "received",
    "received at",
    "timestamp",
    "created at",
  );
  const cc = format_address_list(
    find_column(row, "cc name"),
    find_column(row, "cc address", "cc email", "cc", "carbon copy") ||
      find_column(row, "cc recipients"),
  );
  const bcc = format_address_list(
    find_column(row, "bcc name"),
    find_column(row, "bcc address", "bcc email", "bcc", "blind carbon copy") ||
      find_column(row, "bcc recipients"),
  );

  if (!from && to.length === 0 && !body) {
    return null;
  }

  let date: Date;
  let date_inferred = false;

  if (date_str) {
    const parsed = parse_csv_date(date_str);

    if (isNaN(parsed.getTime())) {
      date = new Date();
      date_inferred = true;
    } else {
      date = parsed;
    }
  } else {
    date = new Date();
    date_inferred = true;
  }

  const message_id = `csv-import-${index}-${Date.now().toString(36)}-${secure_hex(4)}@astermail.local`;

  const is_html = body.includes("<") && body.includes(">");

  return {
    message_id,
    from: from || "unknown@unknown.com",
    to,
    cc,
    bcc,
    subject,
    date,
    date_inferred,
    html_body: is_html ? body : null,
    text_body: is_html ? null : body,
    attachments: [],
    raw_headers: {},
  };
}

const SPACED_ISO_DATE_TIME =
  /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})?)$/;

function parse_csv_date(value: string): Date {
  const trimmed = value.trim();

  return new Date(trimmed.replace(SPACED_ISO_DATE_TIME, "$1T$2"));
}

function has_prefix(bytes: Uint8Array, prefix: number[]): boolean {
  return prefix.every((byte, i) => bytes[i] === byte);
}

function decode_csv_bytes(bytes: Uint8Array): string {
  if (has_prefix(bytes, [0xef, 0xbb, 0xbf])) {
    return new TextDecoder("utf-8").decode(bytes.subarray(3));
  }
  if (has_prefix(bytes, [0xff, 0xfe])) {
    return new TextDecoder("utf-16le").decode(bytes.subarray(2));
  }
  if (has_prefix(bytes, [0xfe, 0xff])) {
    return new TextDecoder("utf-16be").decode(bytes.subarray(2));
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1252").decode(bytes);
  }
}

export async function parse_csv_file(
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

  try {
    const content = decode_csv_bytes(new Uint8Array(await file.arrayBuffer()));
    const rows = parse_csv(content);

    if (rows.length === 0) {
      return {
        emails: [],
        errors: [get_active_translations().errors.no_data_in_csv],
        warnings: [],
      };
    }

    const find_column = column_finder(Object.keys(rows[0]));
    const emails: ParsedEmail[] = [];
    const errors: string[] = [];
    const warnings: string[] = [];

    for (let i = 0; i < rows.length; i++) {
      const email = csv_row_to_email(rows[i], i, find_column);

      if (email) {
        emails.push(email);
      } else {
        warnings.push(
          get_active_translations().errors.row_skipped.replace(
            "{{number}}",
            String(i + 2),
          ),
        );
      }

      if (on_progress && i % 100 === 0) {
        on_progress({
          current: i + 1,
          total: rows.length,
          percentage: Math.round(((i + 1) / rows.length) * 100),
        });
      }
    }

    if (on_progress) {
      on_progress({
        current: rows.length,
        total: rows.length,
        percentage: 100,
      });
    }

    if (emails.length === 0) {
      errors.push(get_active_translations().errors.no_valid_emails_csv);
    }

    return { emails, errors, warnings };
  } catch (err) {
    const error_msg =
      err instanceof Error
        ? err.message
        : get_active_translations().errors.unknown_error;

    return {
      emails: [],
      errors: [
        get_active_translations().errors.failed_parse_csv.replace(
          "{{error}}",
          error_msg,
        ),
      ],
      warnings: [],
    };
  }
}
