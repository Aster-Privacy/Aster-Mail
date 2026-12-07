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
import { useEffect } from "react";

import { emit_refresh_requested } from "@/hooks/mail_events";

const RETRY_DELAYS_MS = [3000, 10000, 30000];

const waiting = new Set<string>();
const attempts = new Map<string, number>();

let timer: number | null = null;

function cancel_timer(): void {
  if (timer === null) return;

  window.clearTimeout(timer);
  timer = null;
}

function attempts_of(message_id: string): number {
  return attempts.get(message_id) ?? 0;
}

function retryable_ids(): string[] {
  return [...waiting].filter((id) => attempts_of(id) < RETRY_DELAYS_MS.length);
}

function schedule(): void {
  if (timer !== null) return;

  const pending = retryable_ids();

  if (pending.length === 0) return;

  timer = window.setTimeout(
    () => {
      timer = null;

      const due = retryable_ids();

      if (due.length === 0) return;

      due.forEach((id) => attempts.set(id, attempts_of(id) + 1));
      emit_refresh_requested();
      schedule();
    },
    RETRY_DELAYS_MS[Math.min(...pending.map(attempts_of))],
  );
}

export function reset_unavailable_retries(): void {
  cancel_timer();
  waiting.clear();
  attempts.clear();
}

export function use_unavailable_retry(
  message_id: string,
  is_unavailable: boolean,
): void {
  useEffect(() => {
    if (!is_unavailable) {
      attempts.delete(message_id);

      return;
    }

    waiting.add(message_id);
    schedule();

    return () => {
      waiting.delete(message_id);
      if (waiting.size === 0) cancel_timer();
    };
  }, [message_id, is_unavailable]);
}
