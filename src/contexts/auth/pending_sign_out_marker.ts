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
import {
  safe_local_get,
  safe_local_remove,
  safe_local_set,
} from "@/lib/safe_storage";

export const PENDING_SIGN_OUT_KEY = "aster_pending_sign_out";
export const PENDING_SIGN_OUT_ATTEMPTS = 3;

export type PendingSignOut = { attempts?: number } & (
  | { kind: "all"; erase_account_ids?: string[] }
  | {
      kind: "account";
      account_id: string;
      survivor_id: string | null;
      keep_contact_keys?: true;
    }
);

export function clear_pending_sign_out(): void {
  safe_local_remove(PENDING_SIGN_OUT_KEY);
}

function is_id(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export function read_pending_sign_out(): PendingSignOut | null {
  const raw = safe_local_get(PENDING_SIGN_OUT_KEY);

  if (raw === null) return null;

  try {
    const parsed: unknown = JSON.parse(raw);

    if (typeof parsed !== "object" || parsed === null) {
      return { kind: "all" };
    }
    const record = parsed as Record<string, unknown>;
    const attempts =
      typeof record.attempts === "number" && record.attempts > 0
        ? Math.floor(record.attempts)
        : undefined;

    if (
      record.kind === "account" &&
      is_id(record.account_id) &&
      (record.survivor_id === null || is_id(record.survivor_id))
    ) {
      return {
        kind: "account",
        account_id: record.account_id,
        survivor_id: record.survivor_id,
        ...(record.keep_contact_keys === true
          ? { keep_contact_keys: true as const }
          : {}),
        ...(attempts ? { attempts } : {}),
      };
    }

    return {
      kind: "all",
      ...(record.kind === "all" &&
      Array.isArray(record.erase_account_ids) &&
      record.erase_account_ids.every(is_id)
        ? { erase_account_ids: record.erase_account_ids }
        : {}),
      ...(attempts ? { attempts } : {}),
    };
  } catch {
    return { kind: "all" };
  }
}

export function note_sign_out_attempt(): void {
  const pending = read_pending_sign_out();

  if (!pending || pending.attempts) return;
  safe_local_set(
    PENDING_SIGN_OUT_KEY,
    JSON.stringify({ ...pending, attempts: 1 }),
  );
}

export function release_kept_sign_out(account_id: string): void {
  const pending = read_pending_sign_out();

  if (!pending?.attempts) return;
  if (pending.kind === "account" && pending.account_id !== account_id) return;
  clear_pending_sign_out();
}
