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
export const IMPORT_FAILURE_CAUSES = [
  "read_failed",
  "prepare_failed",
  "server_rejected",
  "upload_failed",
] as const;

export type ImportFailureCause = (typeof IMPORT_FAILURE_CAUSES)[number];

export interface ImportFailureReason {
  cause: ImportFailureCause;
  count: number;
}

export const IMPORT_FAILURE_LABEL_KEYS = {
  read_failed: "settings.import_failure_read_failed",
  prepare_failed: "settings.import_failure_prepare_failed",
  server_rejected: "settings.import_failure_server_rejected",
  upload_failed: "settings.import_failure_upload_failed",
} as const;

export function summarize_failures(
  failures: ImportFailureCause[],
): ImportFailureReason[] {
  const counts = new Map<ImportFailureCause, number>();

  for (const cause of failures) {
    counts.set(cause, (counts.get(cause) ?? 0) + 1);
  }

  return IMPORT_FAILURE_CAUSES.filter((cause) => counts.has(cause)).map(
    (cause) => ({ cause, count: counts.get(cause) ?? 0 }),
  );
}
