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
import { rekey_user_data } from "@/services/api/auth";

export type StepResult = "done" | "retry" | "refused";

type RekeyPayload = Parameters<typeof rekey_user_data>[0];

export type RekeyRow = {
  [List in keyof RekeyPayload]-?: {
    list: List;
    row: NonNullable<RekeyPayload[List]>[number];
  };
}[keyof RekeyPayload];

const MAX_REQUESTS = 40;
const SPLIT_STATUSES = new Set([400, 404, 409, 413, 422]);
const RETRY_STATUSES = new Set([401, 408, 425, 429]);

export function result_of_status(status: number | undefined): StepResult {
  if (status === undefined || status > 500 || RETRY_STATUSES.has(status)) {
    return "retry";
  }

  return "refused";
}

export function worst_result(results: StepResult[]): StepResult {
  if (results.includes("retry")) return "retry";

  return results.includes("refused") ? "refused" : "done";
}

function payload_of(rows: RekeyRow[]): RekeyPayload {
  const payload: Record<string, unknown[]> = {};

  for (const { list, row } of rows) (payload[list] ??= []).push(row);

  return payload as RekeyPayload;
}

export async function send_rekey_rows(
  rows: RekeyRow[],
  is_current: () => boolean,
): Promise<StepResult> {
  const waiting = rows.length > 0 ? [rows] : [];
  let result: StepResult = "done";

  for (let sent = 0; waiting.length > 0; sent += 1) {
    if (!is_current()) return "retry";
    if (sent >= MAX_REQUESTS) return "refused";

    const batch = waiting.shift() as RekeyRow[];
    const response = await rekey_user_data(payload_of(batch));

    if (!response.error) continue;
    if (result_of_status(response.status) === "retry") return "retry";

    if (batch.length > 1 && SPLIT_STATUSES.has(response.status as number)) {
      const middle = Math.ceil(batch.length / 2);

      waiting.push(batch.slice(0, middle), batch.slice(middle));
    } else {
      result = "refused";
    }
  }

  return result;
}
