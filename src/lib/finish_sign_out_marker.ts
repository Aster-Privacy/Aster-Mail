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

export const FINISH_SIGN_OUT_KEY = "aster_finish_sign_out";
export const FINISH_SIGN_OUT_VALUE = "1";

const CONFIRMED_WINDOW_MS = 30_000;

let waiting_for_answer = false;
let confirmed_at: number | null = null;

export function is_finish_sign_out_entry(
  key: string,
  value: string | null,
): boolean {
  return key === FINISH_SIGN_OUT_KEY && value === FINISH_SIGN_OUT_VALUE;
}

export function sign_out_unfinished(): boolean {
  return is_finish_sign_out_entry(
    FINISH_SIGN_OUT_KEY,
    safe_local_get(FINISH_SIGN_OUT_KEY),
  );
}

export function begin_sign_out(): void {
  if (
    confirmed_at !== null &&
    Date.now() - confirmed_at < CONFIRMED_WINDOW_MS
  ) {
    return;
  }

  waiting_for_answer = true;
  safe_local_set(FINISH_SIGN_OUT_KEY, FINISH_SIGN_OUT_VALUE);
}

export function keep_unfinished_sign_out(): void {
  if (!waiting_for_answer) return;
  safe_local_set(FINISH_SIGN_OUT_KEY, FINISH_SIGN_OUT_VALUE);
}

export function confirm_sign_out(): void {
  if (!waiting_for_answer && !sign_out_unfinished()) return;

  waiting_for_answer = false;
  confirmed_at = Date.now();
  safe_local_remove(FINISH_SIGN_OUT_KEY);
}

export function note_sign_out_response(
  response: { error?: unknown } | null | undefined,
): void {
  if (!response || response.error) return;
  confirm_sign_out();
}

export function forget_unfinished_sign_out(): void {
  waiting_for_answer = false;
  confirmed_at = null;
  safe_local_remove(FINISH_SIGN_OUT_KEY);
}
