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
import type { ImportSkipReason } from "./types";
import type {
  StoreEmailResult,
  StoreEmailsResponse,
} from "@/services/api/email_import";

export interface ImportSourceRef {
  file_name: string;
  message_number?: number;
}

export interface ImportSkippedEntry extends ImportSourceRef {
  reason: ImportSkipReason;
}

export type ImportOutcome = ImportSkipReason | "imported";

export const IMPORT_SKIP_REASON_KEYS = {
  too_large: "settings.import_reason_too_large",
  unreadable_encoding: "settings.import_reason_unreadable_encoding",
  missing_sender: "settings.import_reason_missing_sender",
  empty_message: "settings.import_reason_empty_message",
  unsupported_file: "settings.import_reason_unsupported_file",
  unrecognized_format: "settings.import_reason_unrecognized_format",
  no_messages: "settings.import_reason_no_messages",
  parse_failed: "settings.import_reason_parse_failed",
  read_failed: "settings.import_reason_read_failed",
  duplicate: "settings.import_reason_duplicate",
  draft_skipped: "settings.import_reason_draft_skipped",
  trash_skipped: "settings.import_reason_trash_skipped",
  encryption_failed: "settings.import_reason_encryption_failed",
  upload_failed: "settings.import_reason_upload_failed",
  server_rejected: "settings.import_reason_server_rejected",
  unconfirmed: "settings.import_reason_unconfirmed",
  storage_full: "settings.import_reason_storage_full",
  cancelled: "settings.import_reason_cancelled",
} as const satisfies Record<ImportSkipReason, string>;

export interface ImportOutcomes {
  record(index: number, outcome: ImportOutcome): void;
  fill_missing(indices: Iterable<number>, reason: ImportSkipReason): void;
  outcome(index: number): ImportOutcome | undefined;
  skipped_entries(): ImportSkippedEntry[];
}

export function create_import_outcomes(
  sources: ImportSourceRef[],
): ImportOutcomes {
  const outcomes = new Map<number, ImportOutcome>();

  return {
    record(index, outcome) {
      outcomes.set(index, outcome);
    },
    fill_missing(indices, reason) {
      for (const index of indices) {
        if (!outcomes.has(index)) outcomes.set(index, reason);
      }
    },
    outcome(index) {
      return outcomes.get(index);
    },
    skipped_entries() {
      return [...outcomes.entries()]
        .filter(([, outcome]) => outcome !== "imported")
        .sort(([a], [b]) => a - b)
        .map(([index, outcome]) => ({
          ...(sources[index] ?? { file_name: "" }),
          reason: outcome as ImportSkipReason,
        }));
    },
  };
}

const STORE_RESULT_OUTCOMES: Record<StoreEmailResult, ImportOutcome> = {
  stored: "imported",
  duplicate: "duplicate",
  quota: "storage_full",
  too_large: "too_large",
  rejected: "server_rejected",
};

export function store_result_outcomes(
  batch_length: number,
  response: Pick<
    StoreEmailsResponse,
    | "stored_count"
    | "duplicate_count"
    | "skipped_quota_count"
    | "too_large_count"
    | "results"
  >,
): ImportOutcome[] {
  if (response.results && response.results.length === batch_length) {
    return response.results.map(
      (result) => STORE_RESULT_OUTCOMES[result] ?? "server_rejected",
    );
  }

  const uniform: [number, ImportOutcome][] = [
    [response.stored_count, "imported"],
    [response.duplicate_count, "duplicate"],
    [response.skipped_quota_count, "storage_full"],
    [response.too_large_count ?? 0, "too_large"],
  ];

  for (const [count, outcome] of uniform) {
    if (count === batch_length) {
      return new Array<ImportOutcome>(batch_length).fill(outcome);
    }
  }

  return new Array<ImportOutcome>(batch_length).fill("unconfirmed");
}

export interface ImportReportLabels {
  file: string;
  message: string;
  reason: string;
  reason_text: (reason: ImportSkipReason) => string;
}

function csv_cell(value: string): string {
  const guarded = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;

  return /[",\r\n]/.test(guarded)
    ? `"${guarded.replace(/"/g, '""')}"`
    : guarded;
}

export function build_import_report_csv(
  entries: ImportSkippedEntry[],
  labels: ImportReportLabels,
): string {
  const rows = [[labels.file, labels.message, labels.reason]];

  for (const entry of entries) {
    rows.push([
      entry.file_name,
      entry.message_number === undefined ? "" : String(entry.message_number),
      labels.reason_text(entry.reason),
    ]);
  }

  return rows.map((row) => row.map(csv_cell).join(",")).join("\r\n") + "\r\n";
}
