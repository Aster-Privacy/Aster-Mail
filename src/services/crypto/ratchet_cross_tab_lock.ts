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
const LOCK_PREFIX = "aster_ratchet_conversation:";

export const CROSS_TAB_LOCK_WAIT_MS = 10_000;

export class CrossTabLockTimeoutError extends Error {
  constructor() {
    super("ratchet conversation lock wait timed out");
    this.name = "CrossTabLockTimeoutError";
  }
}

interface LockManagerLike {
  request: (
    name: string,
    options: { signal?: AbortSignal },
    callback: () => Promise<unknown>,
  ) => Promise<unknown>;
}

function is_lock_manager(value: unknown): value is LockManagerLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { request?: unknown }).request === "function"
  );
}

function lock_manager(): LockManagerLike | null {
  if (typeof navigator === "undefined") return null;

  const locks = (navigator as { locks?: unknown }).locks;

  return is_lock_manager(locks) ? locks : null;
}

function is_lock_unusable(caught: unknown): boolean {
  const name = (caught as { name?: unknown } | null | undefined)?.name;

  return name === "NotSupportedError" || name === "SecurityError";
}

export async function with_cross_tab_lock<T>(
  conversation_id: string,
  task: () => Promise<T>,
  wait_ms: number = CROSS_TAB_LOCK_WAIT_MS,
): Promise<T> {
  const locks = lock_manager();

  if (!locks || typeof AbortController === "undefined") return task();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), wait_ms);
  let started = false;

  try {
    return (await locks.request(
      LOCK_PREFIX + conversation_id,
      { signal: controller.signal },
      () => {
        started = true;
        clearTimeout(timer);

        return task();
      },
    )) as T;
  } catch (caught) {
    if (started) throw caught;
    if (controller.signal.aborted || !is_lock_unusable(caught)) {
      throw new CrossTabLockTimeoutError();
    }

    return task();
  } finally {
    clearTimeout(timer);
  }
}
